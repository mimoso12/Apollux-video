import {random, useCurrentFrame} from 'remotion';
import {rampa} from '../animacao';

const EMOJIS = ['🔥', '⚡', '💚', '👏', '💀'];

/** As mesmas reações do chat da sala, subindo a partir da base da tela. */
export const Reacoes = ({de, ate, x: x0 = 230, y: y0 = 1330, largura = 560}: {de: number; ate: number; x?: number; y?: number; largura?: number}) => {
  const f = useCurrentFrame();
  if (f < de || f > ate + 10) return null;
  const n = Math.floor((ate - de - 20) / 4);
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const p = rampa(f, de + i * 4, de + i * 4 + 48);
        if (p <= 0 || p >= 1) return null;
        const x = x0 + random(`x${i}`) * largura + Math.sin(p * 7 + i) * 26;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y0 - p * 640, fontSize: 64 + random(`t${i}`) * 34, opacity: Math.min(1, p * 8) * (1 - rampa(p, 0.6, 1)) * (1 - rampa(f, ate, ate + 8)), transform: `scale(${Math.min(1, p * 7)}) rotate(${Math.sin(p * 6 + i) * 14}deg)`}}>
            {EMOJIS[i % EMOJIS.length]}
          </div>
        );
      })}
    </>
  );
};
