import {useCurrentFrame} from 'remotion';
import {rampa} from '../animacao';
import {COR} from '../tema';

/** Dedo na tela: aproxima, pressiona no quadro `q` e solta uma onda. Coordenadas do site (390x844). */
export const Toque = ({q, x, y}: {q: number; x: number; y: number}) => {
  const f = useCurrentFrame();
  if (f < q - 12 || f > q + 18) return null;
  const chega = rampa(f, q - 12, q - 2);
  const suave = 1 - (1 - chega) ** 3;
  const aperto = f < q ? rampa(f, q - 3, q) : 1 - rampa(f, q, q + 5);
  const onda = rampa(f, q, q + 16);
  const some = 1 - rampa(f, q + 7, q + 14);
  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 5}}>
      <div style={{position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: '50%', border: `3px solid ${COR.lima}`, opacity: f >= q ? 1 - onda : 0, transform: `scale(${0.3 + onda * 0.9})`}} />
      <div
        style={{
          position: 'absolute',
          left: -17,
          top: -17,
          width: 34,
          height: 34,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.55)',
          border: '2px solid rgba(255,255,255,0.95)',
          boxShadow: '0 6px 18px rgba(0,0,0,0.6)',
          opacity: suave * some,
          transform: `translate(${(1 - suave) * 60}px, ${(1 - suave) * 90}px) scale(${1.15 - 0.35 * aperto})`,
        }}
      />
    </div>
  );
};
