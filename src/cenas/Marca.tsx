import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {Simbolo} from '../componentes/Icones';
import {COR, TITULO} from '../tema';
import {inicioCena, quandoFala} from '../tempo';

/** Revelação da logo, o posicionamento em destaque e a marca que sobe para dar lugar ao telefone. */
export const Marca = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const ini = inicioCena('marca');
  const fim = inicioCena('universos');
  if (f < ini - 2 || f > fim + 12) return null;
  const logo = quandoFala('marca', 'nasceu');
  const traco = rampa(f, ini, logo + 6, 0.05, 1);
  const nome = mola(quandoFala('marca', 'apollux') - 4, 16, 160, 0.7);
  const sobe = mola(inicioCena('vivo') - 2, 19, 110);
  const fora = rampa(f, fim, fim + 9);
  return (
    <AbsoluteFill style={{fontFamily: TITULO, fontWeight: 700, color: COR.texto, lineHeight: 1}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: interpolate(sobe, [0, 1], [560, 160]), display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34 * nome, opacity: 1 - fora, transform: `translateY(${-50 * fora}px) scale(${interpolate(sobe, [0, 1], [1, 0.7])})`, fontSize: 168, letterSpacing: '-0.05em'}}>
        <Simbolo altura={176} traco={traco} cor={COR.lima} />
        <span style={{maxWidth: 700 * nome, overflow: 'visible', whiteSpace: 'nowrap', opacity: nome, transform: `translateX(${(1 - nome) * -50}px)`, paddingBottom: 12}}>apollux</span>
      </div>
      {['nova', 'geração'].map((p, i) => {
        const s = mola(quandoFala('marca', p) - 4, 13, 190, 0.7);
        return (
          <div key={p} style={{position: 'absolute', left: 0, right: 0, top: 860 + i * 172, textAlign: 'center', fontSize: 186, letterSpacing: '-0.055em', color: i ? COR.lima : '#fff', opacity: Math.min(1, s * 1.8) * (1 - rampa(sobe, 0, 0.4)), transform: `perspective(900px) translateY(${(1 - s) * 90}px) rotateX(${(1 - s) * -60}deg) scale(${1 + rampa(f, ini, fim) * 0.05})`, textShadow: i ? '0 0 70px rgba(212,255,0,0.45)' : undefined}}>
            {p}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
