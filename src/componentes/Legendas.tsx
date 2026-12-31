import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COR, LARGURA, SEGURA, TITULO} from '../tema';
import {CENAS, type Palavra} from '../tempo';

const MAX_LETRAS = 17;
const MAX_PALAVRAS = 4;
const CONECTIVO = /^(e|a|o|em|no|na|ao|pra|com|sua|quem|pelo)$/i;

/** Blocos curtos: quebra na pontuação ou no limite, sem terminar em conectivo. */
const agrupar = (palavras: Palavra[]) => {
  const blocos: Palavra[][] = [];
  let atual: Palavra[] = [];
  for (const p of palavras) {
    const letras = [...atual, p].map((x) => x.texto).join(' ').length;
    if (atual.length && (letras > MAX_LETRAS || atual.length >= MAX_PALAVRAS)) {
      const sobra: Palavra[] = [];
      while (atual.length > 1 && CONECTIVO.test(atual[atual.length - 1].texto)) sobra.unshift(atual.pop()!);
      blocos.push(atual);
      atual = sobra;
    }
    atual.push(p);
    if (/[,.:?!]$/.test(p.texto)) {
      blocos.push(atual);
      atual = [];
    }
  }
  if (atual.length) blocos.push(atual);
  return blocos;
};

const BLOCOS = CENAS.flatMap((c) => agrupar(c.palavras));

export const Legendas = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  // Cada bloco fica na tela até o próximo começar.
  let i = -1;
  while (i + 1 < BLOCOS.length && BLOCOS[i + 1][0].inicio - 0.05 <= t) i++;
  const bloco = BLOCOS[Math.max(i, 0)];
  const entrada = i <= 0 ? 1 : spring({frame: f - Math.round((bloco[0].inicio - 0.05) * fps), fps, config: {damping: 16, stiffness: 260, mass: 0.6}});

  return (
    <div
      style={{
        position: 'absolute',
        left: SEGURA.lado,
        width: LARGURA - 2 * SEGURA.lado,
        top: 1500,
        height: 120,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '0.26em',
        whiteSpace: 'nowrap',
        fontFamily: TITULO,
        fontWeight: 700,
        fontSize: 88,
        letterSpacing: '-0.03em',
        color: COR.texto,
        textShadow: '0 4px 24px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.9)',
        transform: `translateY(${(1 - entrada) * 24}px) scale(${interpolate(entrada, [0, 1], [0.9, 1])})`,
      }}
    >
      {bloco.map((p, n) => {
        const ativa = t >= p.inicio - 0.03 && t < (bloco[n + 1]?.inicio ?? p.fim + 0.12) - 0.03;
        return (
          <span key={p.inicio} style={{color: ativa ? COR.lima : COR.texto}}>
            {p.texto.replace(/[,.:]$/, '')}
          </span>
        );
      })}
    </div>
  );
};
