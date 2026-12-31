"""Sintetiza os efeitos sonoros (somente biblioteca padrão) em public/sfx/."""
import math
import random
import struct
import wave
from pathlib import Path

SR = 48000
DEST = Path(__file__).resolve().parent.parent / "public" / "sfx"
DEST.mkdir(parents=True, exist_ok=True)
rnd = random.Random(11)


def salvar(nome: str, dur: float, fn, pico: float = 0.8) -> None:
    x = [fn(n / SR) for n in range(int(dur * SR))]
    g = pico / max(map(abs, x))
    fim = int(0.01 * SR)
    x = [v * g * min(1, (len(x) - i) / fim) for i, v in enumerate(x)]
    with wave.open(str(DEST / f"{nome}.wav"), "wb") as w:
        w.setparams((1, 2, SR, 0, "NONE", ""))
        w.writeframes(b"".join(struct.pack("<h", int(v * 32767)) for v in x))


def whoosh(dur: float, f0: float, f1: float, topo: float):
    """Ruído num passa-banda (filtro de estado variável) cuja frequência sobe e desce."""
    s = {"lo": 0.0, "ba": 0.0}

    def f(t: float) -> float:
        p = t / dur
        forma = math.sin(math.pi * min(1, p / (2 * topo) if p < topo else 0.5 + (p - topo) / (2 * (1 - topo))))
        c = 2 * math.sin(math.pi * (f0 + (f1 - f0) * forma) / SR)
        s["lo"] += c * s["ba"]
        hi = rnd.uniform(-1, 1) - s["lo"] - 0.7 * s["ba"]
        s["ba"] += c * hi
        return s["ba"] * forma ** 2

    return f


def clique(t: float) -> float:
    return math.sin(2 * math.pi * 1900 * t) * math.exp(-t * 170) + 0.35 * rnd.uniform(-1, 1) * math.exp(-t * 700)


def pop(t: float) -> float:
    fase = 2 * math.pi * (420 * t + 260 * (1 - math.exp(-t * 45)) / 45 * 2)
    return math.sin(fase) * math.exp(-t * 32) * min(1, t * 900)


def impacto(t: float) -> float:
    fase = 2 * math.pi * (46 * t + 70 * (1 - math.exp(-t * 16)) / 16)
    return math.sin(fase) * math.exp(-t * 4.5) * min(1, t * 400) + 0.08 * rnd.uniform(-1, 1) * math.exp(-t * 30)


def brilho(t: float) -> float:
    return sum(
        math.sin(2 * math.pi * f * (t - a)) * math.exp(-(t - a) * 6) * min(1, (t - a) * 300)
        for f, a in ((880, 0), (1318.5, 0.06), (1760, 0.12)) if t >= a
    )


salvar("whoosh", 0.55, whoosh(0.55, 250, 2600, 0.45))
salvar("whoosh-longo", 0.9, whoosh(0.9, 140, 3400, 0.7))
salvar("clique", 0.08, clique)
salvar("pop", 0.18, pop)
salvar("impacto", 0.9, impacto)
salvar("brilho", 0.9, brilho)


def trilha() -> None:
    """Base ambiente em loop perfeito de 16 s (Am9, F, C, G): as caudas dão a volta no fim do arquivo."""
    total, parte = 16 * SR, 4 * SR
    x = [0.0] * total
    acordes = [(110.0, 220.0, 261.63, 329.63, 493.88), (87.31, 174.61, 261.63, 349.23, 440.0),
               (130.81, 196.0, 261.63, 329.63, 392.0), (98.0, 196.0, 246.94, 293.66, 440.0)]
    dur = int(5.6 * SR)
    env = [min(1, n / (1.4 * SR)) * min(1, (dur - n) / (1.8 * SR)) for n in range(dur)]
    for i, notas in enumerate(acordes):
        for j, f in enumerate(notas):
            w1, w2, g = 2 * math.pi * f / SR, 2 * math.pi * f * 1.003 / SR, 0.5 if j == 0 else 0.22
            for n in range(dur):
                x[(i * parte + n) % total] += g * env[n] * (math.sin(w1 * n) + math.sin(w2 * n))
        for k in range(8):  # arpejo discreto
            f = notas[1 + k % 4] * 2
            for n in range(int(0.9 * SR)):
                t = n / SR
                x[(i * parte + k * parte // 8 + n) % total] += 0.16 * math.sin(2 * math.pi * f * t) * math.exp(-t * 5) * min(1, t * 200)
    g = 0.7 / max(map(abs, x))
    with wave.open(str(DEST / "trilha.wav"), "wb") as w:
        w.setparams((1, 2, SR, 0, "NONE", ""))
        w.writeframes(b"".join(struct.pack("<h", int(v * g * 32767)) for v in x))


trilha()
print("SFX prontos:", ", ".join(sorted(p.name for p in DEST.glob("*.wav"))))
