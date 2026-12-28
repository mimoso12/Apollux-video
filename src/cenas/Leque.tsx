import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {Simbolo} from '../componentes/Icones';
import {Tela, Telefone} from '../componentes/Telefone';
import {COR, LARGURA, TITULO} from '../tema';
import {inicioCena, quandoFala} from '../tempo';

const W = 430;
const APARELHOS = [
  {tela: 'tela3.png', x: -285, z: -260, r: 26, atraso: 5},
  {tela: 'sala-palco.png', x: 285, z: -260, r: -26, atraso: 9},
  {tela: 'tela2.png', x: 0, z: 0, r: 0, atraso: 0},
];

/** Leque 3D com três telas reais abrindo a chamada final. */
export const Leque = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const ini = inicioCena('comeco');
  const fim = inicioCena('link');
  if (f < ini || f > fim + 16) return null;
  const fora = mola(fim - 1, 22, 150);
  const abre = 1 + 0.12 * mola(quandoFala('comeco', 'entra') - 4, 16, 110);
  const marca = mola(ini + 3, 15, 160);
  return (
    <AbsoluteFill style={{opacity: 1 - rampa(fora, 0.35, 0.9)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, fontFamily: TITULO, fontWeight: 700, fontSize: 118, lineHeight: 1, letterSpacing: '-0.05em', color: '#fff', opacity: marca, transform: `translateY(${(1 - marca) * 50}px)`}}>
        <Simbolo altura={122} cor={COR.lima} />
        <span style={{paddingBottom: 8}}>apollux</span>
      </div>
      <AbsoluteFill style={{perspective: 1700, transformStyle: 'preserve-3d'}}>
        {APARELHOS.map((a) => {
          const s = mola(ini + a.atraso, 16, 100);
          return (
            <Telefone
              key={a.tela}
              largura={W}
              style={{
                left: (LARGURA - W) / 2 - 12,
                top: 410,
                filter: a.z ? 'brightness(0.7)' : undefined,
                transform: `translate3d(${a.x * s * abre * (1 - fora)}px, ${(1 - s) * 1300 + Math.sin(f / 18 + a.atraso) * 8 - fora * 160}px, ${a.z + (abre - 1) * 900 - fora * 700}px) rotateY(${a.r + Math.sin(f / 34) * 4}deg) rotateX(${(1 - s) * 35}deg)`,
              }}
            >
              <Tela arquivo={a.tela} />
            </Telefone>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
