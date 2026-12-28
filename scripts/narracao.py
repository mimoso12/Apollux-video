"""Gera public/narracao.mp3, public/narracao.srt e src/data/narracao.json a partir de roteiro.json.

Cada cena é sintetizada separadamente com timestamps por palavra (o equivalente,
pela API, ao --write-subtitles, que só entrega frases). As pausas entre cenas são exatas.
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
ANTES, DEPOIS = 0.04, 0.16  # respiro preservado antes/depois da fala de cada cena
MIN, MAX = 18.0, 22.0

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


async def sintetizar(texto: str, voz: str, rate: str, destino: Path) -> list[dict]:
    for tentativa in range(4):
        try:
            eventos, audio = [], b""
            com = edge_tts.Communicate(
                texto, voz, rate=rate, boundary="WordBoundary",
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
    rot = json.loads((RAIZ / "roteiro.json").read_text("utf-8"))
    cenas = rot["cenas"]
    with tempfile.TemporaryDirectory() as tmp:
        arqs = [Path(tmp) / f"{c['id']}.mp3" for c in cenas]
        toks = [tokens(c["texto"]) for c in cenas]
        eventos = await asyncio.gather(*(
            sintetizar(" ".join(f for _, f in t), rot["voz"], rot["rate"], a) for t, a in zip(toks, arqs)
        ))

        cursor, saida, filtros = 0.15, [], []
        for n, (cena, t, ev) in enumerate(zip(cenas, toks, eventos)):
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
                "palavras": [
                    {"texto": p["texto"], "inicio": round(p["i"] + desl, 3), "fim": round(p["f"] + desl, 3)}
                    for p in pal
                ],
            })
            cursor += fim - corte + rot["pausa"]
        total = max(MIN, cursor - rot["pausa"] + rot["final"])
        if total > MAX:
            sys.exit(f"Vídeo ficaria com {total:.1f}s (máximo {MAX:.0f}s). Encurte o roteiro.")

        grafo = ";".join(filtros) + ";" + "".join(f"[a{n}]" for n in range(len(cenas)))
        grafo += (f"amix=inputs={len(cenas)}:normalize=0:duration=longest,"
                  "loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000[o]")
        ent = [x for a in arqs for x in ("-i", str(a))]
        subprocess.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", grafo, "-map", "[o]",
                        "-ac", "1", "-b:a", "192k", str(RAIZ / "public/narracao.mp3")], check=True)

    (RAIZ / "src/data/narracao.json").write_text(
        json.dumps({"duracao": round(total, 3), "cenas": saida}, ensure_ascii=False, indent=2) + "\n", "utf-8")
    todas = [p for c in saida for p in c["palavras"]]
    (RAIZ / "public/narracao.srt").write_text("\n".join(
        f"{i}\n{srt_tempo(p['inicio'])} --> {srt_tempo(p['fim'])}\n{p['texto']}\n" for i, p in enumerate(todas, 1)
    ), "utf-8")
    print(f"Narração pronta: vídeo de {total:.2f}s")
    for c in saida:
        print(f"  {c['id']:<13}{c['palavras'][0]['inicio']:6.2f} - {c['palavras'][-1]['fim']:.2f}")


asyncio.run(main())
