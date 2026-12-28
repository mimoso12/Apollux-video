import {User} from 'lucide-react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {Icone, type NomeIcone} from '../componentes/Icones';
import {COR, LARGURA} from '../tema';
import {inicioCena, quandoFala} from '../tempo';

const CY = 830;
const GENTE: {x: number; y: number; icone: NomeIcone}[] = [
  {x: -235, y: -300, icone: 'musica'},
  {x: 235, y: -300, icone: 'games'},
  {x: 320, y: 10, icone: 'cinema'},
  {x: 215, y: 315, icone: 'livros'},
  {x: -215, y: 315, icone: 'conversa'},
  {x: -320, y: 10, icone: 'voz'},
];

/** Resposta ao gancho: a pessoa que estava sozinha acende e a galera se conecta a ela. */
export const Comunidade = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const ini = inicioCena('vibe');
  const fim = inicioCena('comeco');
  if (f < ini || f > fim + 8) return null;
  const centro = mola(ini + 2, 13, 160);
  const fora = rampa(f, fim - 3, fim + 6);
  const junta = mola(quandoFala('vibe', 'junto') - 2, 14, 120);
  const vibe = mola(quandoFala('vibe', 'vibe') - 3, 9, 160);
  const giro = (f - ini) * 0.0025;
  const pts = GENTE.map((g, i) => {
    const s = mola(quandoFala('vibe', 'quer') - 8 + i * 6, 14, 150);
    const k = (1.12 - 0.17 * junta) * (0.4 + 0.6 * s);
    const [c, n] = [Math.cos(giro), Math.sin(giro)];
    return {...g, s, x: LARGURA / 2 + (g.x * c - g.y * n) * k * 0.93, y: CY + (g.x * n + g.y * c) * k};
  });
  return (
    <AbsoluteFill style={{opacity: 1 - fora, transform: `scale(${1 + 0.05 * rampa(f, ini, fim) + fora * 0.3})`, transformOrigin: `50% ${CY}px`}}>
      <svg width={LARGURA} height={1920} style={{position: 'absolute'}}>
        {pts.map((p, i) => {
          const q = pts[(i + 1) % pts.length];
          return (
            <g key={i} stroke={COR.lima} strokeLinecap="round">
              <line x1={LARGURA / 2} y1={CY} x2={LARGURA / 2 + (p.x - LARGURA / 2) * p.s} y2={CY + (p.y - CY) * p.s} strokeWidth={4} opacity={0.6 * p.s} />
              <line x1={p.x} y1={p.y} x2={p.x + (q.x - p.x) * junta} y2={p.y + (q.y - p.y) * junta} strokeWidth={3} opacity={0.4 * junta} />
            </g>
          );
        })}
        <circle cx={LARGURA / 2} cy={CY} r={130 + rampa(f, quandoFala('vibe', 'vibe'), quandoFala('vibe', 'vibe') + 22) * 320} fill="none" stroke={COR.lima} strokeWidth={5} opacity={vibe > 0 ? 0.8 * (1 - rampa(f, quandoFala('vibe', 'vibe'), quandoFala('vibe', 'vibe') + 22)) : 0} />
      </svg>
      {pts.map((p, i) => (
        <div key={i} style={{position: 'absolute', left: p.x - 82, top: p.y - 82, width: 164, height: 164, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#18181B', border: `4px solid ${COR.lima}`, color: '#fff', boxShadow: `0 0 ${40 + 40 * vibe}px rgba(212,255,0,0.3)`, transform: `scale(${p.s * (1 + 0.06 * Math.sin(f / 8 + i) * vibe)})`}}>
          <User size={84} strokeWidth={1.7} />
          <div style={{position: 'absolute', right: -14, bottom: -8, width: 66, height: 66, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: COR.lima, color: '#09090B', border: '5px solid #09090B'}}>
            <Icone nome={p.icone} t={32} />
          </div>
        </div>
      ))}
      <div style={{position: 'absolute', left: LARGURA / 2 - 115, top: CY - 115, width: 230, height: 230, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: COR.lima, color: '#09090B', boxShadow: '0 0 110px rgba(212,255,0,0.45)', transform: `scale(${centro * (1 + 0.08 * vibe)})`}}>
        <User size={124} strokeWidth={1.8} />
      </div>
    </AbsoluteFill>
  );
};
