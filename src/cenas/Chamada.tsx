import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Etiqueta} from '../componentes/Etiqueta';
import {Icone, type NomeIcone, Simbolo} from '../componentes/Icones';
import {COR, LARGURA, TITULO} from '../tema';
import {inicioCena, quandoFala} from '../tempo';

const ORBITA: NomeIcone[] = ['cinema', 'musica', 'games', 'livros'];
const CY = 620;
const RAIO = 290;

/** Os quatro universos do gancho voltam, agora juntos, em órbita da Apollux. */
export const Chamada = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ini = inicioCena('link');
  if (f < ini) return null;
  const mola = (q: number, damping = 14, stiffness = 130) => spring({frame: f - q, fps, config: {damping, stiffness, mass: 0.8}});
  const s = mola(ini + 3);
  const url = mola(quandoFala('link', 'apollux.com.br') - 5);
  const clique = quandoFala('link', 'link') - 8;
  const aperto = interpolate(f, [clique - 3, clique, clique + 7], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const onda = interpolate(f, [clique, clique + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{transform: `scale(${interpolate(f, [ini, ini + 140], [0.96, 1.03])})`, transformOrigin: '50% 45%'}}>
      <svg width={LARGURA} height={1920} style={{position: 'absolute', opacity: s}}>
        <circle cx={LARGURA / 2} cy={CY} r={RAIO * s} fill="none" stroke="rgba(212,255,0,0.45)" strokeWidth={3} strokeDasharray="4 16" strokeLinecap="round" />
        <circle cx={LARGURA / 2} cy={CY} r={(RAIO - 90) * s} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: CY - 125, display: 'flex', justifyContent: 'center', transform: `scale(${s})`}}>
        <Simbolo altura={230} cor={COR.lima} traco={interpolate(f, [ini + 2, ini + 18], [0.05, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      </div>
      {ORBITA.map((icone, i) => {
        const e = mola(ini + 5 + i * 3, 13);
        const a = -Math.PI * 0.75 + (i * Math.PI) / 2 + (f - ini) * 0.006 - (1 - e) * 1.2;
        return (
          <div
            key={icone}
            style={{
              position: 'absolute',
              left: LARGURA / 2 + Math.cos(a) * RAIO * e - 72,
              top: CY + Math.sin(a) * RAIO * e - 72,
              width: 144,
              height: 144,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              background: '#18181B',
              border: `3px solid ${COR.lima}`,
              boxShadow: '0 0 50px rgba(212,255,0,0.25)',
              transform: `scale(${e})`,
            }}
          >
            <Icone nome={icone} t={74} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1050, display: 'flex', justifyContent: 'center', opacity: Math.min(1, url * 2), transform: `translateY(${(1 - url) * 90}px)`}}>
        <div style={{position: 'relative', transform: `scale(${1 - 0.06 * aperto + 0.012 * Math.sin(f / 7)})`}}>
          <div style={{position: 'absolute', inset: -46 * onda, borderRadius: 999, border: `5px solid ${COR.lima}`, opacity: onda > 0 ? 1 - onda : 0}} />
          <div style={{padding: '34px 62px 42px', borderRadius: 999, background: COR.lima, color: '#09090B', fontFamily: TITULO, fontWeight: 700, fontSize: 98, lineHeight: 1, letterSpacing: '-0.045em', whiteSpace: 'nowrap', boxShadow: '0 0 120px rgba(212,255,0,0.35)'}}>
            apollux.com.br
          </div>
        </div>
      </div>
      <Etiqueta icone="link" texto="Link na bio" x={LARGURA / 2} y={1280} quadro={quandoFala('link', 'link') - 2} />
    </AbsoluteFill>
  );
};
