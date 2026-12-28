"""Gera a narração, as legendas .srt e os tempos por palavra a partir de um roteiro.

Uso: python3 scripts/narracao.py [roteiro.json | roteiro-youtube.json]

O edge-tts não aceita SSML próprio (uma tag <break> seria lida em voz alta). Por isso cada
frase é sintetizada separadamente, com seu próprio pitch, e as pausas entre frases e entre
blocos são silêncios exatos inseridos na montagem. Os timestamps são por palavra.
No roteiro, {legenda|fala} mostra um texto na legenda e fala outro.
"""
import asyncio
import json
import os
import re
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path

import edge_tts
from edge_tts.communicate import SSL_CTX

RAIZ = Path(__file__).resolve().parent.parent
ANTES, DEPOIS = 0.04, 0.16  # respiro preservado antes/depois da fala de cada frase; já conta como parte da pausa

# O edge-tts só confia no certifi; aqui somamos a CA corporativa/proxy, se houver.
if os.environ.get("SSL_CERT_FILE"):
    SSL_CTX.load_verify_locations(os.environ["SSL_CERT_FILE"])


def normalizar(t: str) -> str:
    t = unicodedata.normalize("NFKD", t.lower())
    return "".join(c for c in t if c.isalnum())


def tokens(texto: str) -> list[tuple[str, str]]:
    saida = []
    for m in re.finditer(r"\{([^|}]+)\|([^}]+)\}(\S*)|(\S+)", texto):
        saida.append((m[1] + m[3], m[2] + m[3]) if m[1] else (m[4], m[4]))
    return saida


async def sintetizar(texto: str, voz: str, rate: str, pitch: str, destino: Path) -> list[dict]:
    for tentativa in range(4):
        try:
            eventos, audio = [], b""
            com = edge_tts.Communicate(
                texto, voz, rate=rate, pitch=pitch, boundary="WordBoundary",
                proxy=os.environ.get("HTTPS_PROXY"),
            )
            async for parte in com.stream():
                if parte["type"] == "audio":
                    audio += parte["data"]
                else:
                    ini = parte["offset"] / 1e7
                    eventos.append({"t": parte["text"], "i": ini, "f": ini + parte["duration"] / 1e7})
            destino.write_bytes(audio)
            return eventos
        except Exception:
            if tentativa == 3:
                raise
            await asyncio.sleep(2 * (tentativa + 1))
    raise AssertionError


def alinhar(toks: list[tuple[str, str]], eventos: list[dict]) -> list[dict]:
    """Agrupa os eventos do TTS em cada palavra da legenda, comparando as letras."""
    fila, palavras = list(eventos), []
    for legenda, fala in toks:
        alvo, lido, grupo = normalizar(fala), "", []
        while len(lido) < len(alvo) and fila:
            grupo.append(fila.pop(0))
            lido += normalizar(grupo[-1]["t"])
        if lido != alvo:
            sys.exit(f"Timestamps desalinhados em {fala!r}: veio {lido!r}")
        palavras.append({"texto": legenda, "i": grupo[0]["i"], "f": grupo[-1]["f"]})
    return palavras


def srt_tempo(s: float) -> str:
    ms = round(s * 1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"


async def main() -> None:
    arquivo = sys.argv[1] if len(sys.argv) > 1 else "roteiro.json"
    rot = json.loads((RAIZ / arquivo).read_text("utf-8"))
    nome, minimo, maximo = rot["saida"], rot["duracaoMin"], rot["duracaoMax"]
    frases = [
        {**f, "bloco": b["id"], "ultima": f is b["frases"][-1]} for b in rot["blocos"] for f in b["frases"]
    ]
    with tempfile.TemporaryDirectory() as tmp:
        arqs = [Path(tmp) / f"{f['id']}.mp3" for f in frases]
        toks = [tokens(f["texto"]) for f in frases]
        fila = asyncio.Semaphore(5)

        async def uma(frase, tk, arq):
            async with fila:
                fala = " ".join(x for _, x in tk)
                return await sintetizar(fala, rot["voz"], rot["rate"], frase["pitch"], arq)

        eventos = await asyncio.gather(*(uma(f, t, a) for f, t, a in zip(frases, toks, arqs)))

        cursor, saida, filtros = 0.15, [], []
        for n, (cena, t, ev) in enumerate(zip(frases, toks, eventos)):
            pal = alinhar(t, ev)
            corte = max(0.0, pal[0]["i"] - ANTES)
            fim = pal[-1]["f"] + DEPOIS
            desl = cursor - corte
            filtros.append(
                f"[{n}]atrim={corte:.4f}:{fim:.4f},asetpts=PTS-STARTPTS,"
                f"afade=t=out:st={fim-corte-0.06:.4f}:d=0.06,aresample=48000,"
                f"adelay={round(cursor*1000)}:all=1[a{n}]"
            )
            saida.append({
                "id": cena["id"],
                "bloco": cena["bloco"],
                "palavras": [
                    {"texto": p["texto"], "inicio": round(p["i"] + desl, 3), "fim": round(p["f"] + desl, 3)}
                    for p in pal
                ],
            })
            pausa = rot["pausaBloco"] if cena["ultima"] else rot["pausaFrase"]
            fim_fala = cursor + fim - corte
            cursor = fim_fala + pausa - ANTES - DEPOIS
        total = fim_fala + rot["final"]
        if not minimo <= total <= maximo:
            sys.exit(f"Vídeo ficaria com {total:.1f}s (o alvo é {minimo} a {maximo}s). Ajuste o roteiro.")

        capitulos = {"capitulos": [{"id": b["id"], "titulo": b["titulo"]} for b in rot["blocos"]]} if "titulo" in rot["blocos"][0] else {}
        grafo = ";".join(filtros) + ";" + "".join(f"[a{n}]" for n in range(len(frases)))
        grafo += (f"amix=inputs={len(frases)}:normalize=0:duration=longest,"
                  "loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000[o]")
        ent = [x for a in arqs for x in ("-i", str(a))]
        subprocess.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", grafo, "-map", "[o]",
                        "-ac", "1", "-b:a", "192k", str(RAIZ / f"public/{nome}.mp3")], check=True)

    (RAIZ / f"src/data/{nome}.json").write_text(
        json.dumps({"duracao": round(total, 3), **capitulos, "cenas": saida}, ensure_ascii=False, indent=2) + "\n", "utf-8")
    todas = [p for c in saida for p in c["palavras"]]
    (RAIZ / f"public/{nome}.srt").write_text("\n".join(
        f"{i}\n{srt_tempo(p['inicio'])} --> {srt_tempo(p['fim'])}\n{p['texto']}\n" for i, p in enumerate(todas, 1)
    ), "utf-8")
    print(f"Narração pronta: vídeo de {total:.2f}s")
    for c in saida:
        print(f"  {c['id']:<13}{c['palavras'][0]['inicio']:6.2f} - {c['palavras'][-1]['fim']:.2f}")


asyncio.run(main())
