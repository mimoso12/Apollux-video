import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {Icone, type NomeIcone, Simbolo} from '../componentes/Icones';
import {COR, LARGURA} from '../tema';
import {inicioCena, quandoFala} from '../tempo';

const APPS: {icone: NomeIcone; x: number; y: number}[] = [
  {icone: 'voz', x: -210, y: -210},
  {icone: 'video', x: 210, y: -210},
  {icone: 'conversa', x: 210, y: 210},
  {icone: 'games', x: -210, y: 210},
];

/** Vários aplicativos separados se fundem em um só. */
export const UmSoApp = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const ini = quandoFala('resenha', 'sem') - 8;
  const fim = inicioCena('saiu');
  if (f < ini || f > fim + 8) return null;
  const junta = mola(quandoFala('resenha', 'aplicativo') - 3, 17, 150);
  const marca = mola(quandoFala('resenha', 'aplicativo') + 5, 11, 170);
  const fora = rampa(f, fim - 2, fim + 6);
  return (
    <AbsoluteFill style={{opacity: 1 - fora}}>
      {APPS.map((a, i) => {
        const s = mola(ini + i * 3, 13, 200);
        return (
          <div key={a.icone} style={{position: 'absolute', left: LARGURA / 2 + a.x * (1 - junta) - 105, top: 850 + a.y * (1 - junta) - 105, width: 210, height: 210, borderRadius: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#232327', border: '3px solid #4A4A50', color: '#D4D4D8', boxShadow: '0 30px 60px rgba(0,0,0,0.7)', opacity: Math.min(1, s * 2) * (1 - rampa(marca, 0.1, 0.6)), transform: `scale(${s * (1 - 0.3 * junta)}) rotate(${junta * 90}deg)`}}>
            <Icone nome={a.icone} t={100} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: LARGURA / 2 - 160, top: 690, width: 320, height: 320, borderRadius: 82, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#09090B', border: `5px solid ${COR.lima}`, boxShadow: '0 0 130px rgba(212,255,0,0.5)', opacity: Math.min(1, marca * 2), transform: `scale(${marca})`}}>
        <Simbolo altura={180} cor={COR.lima} />
      </div>
    </AbsoluteFill>
  );
};
