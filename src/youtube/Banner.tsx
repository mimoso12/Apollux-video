import {AbsoluteFill, Freeze} from 'remotion';
import {Icone, type NomeIcone, Simbolo} from '../componentes/Icones';
import {COR, CORPO, TITULO} from '../tema';
import {Vinil} from './Cenas';
import {DemoPostDesk} from './DemoPostDesk';
import {QUADROS_THUMB} from './Thumbnail';

export const BANNER = {width: 2560, height: 1440};

const TEMAS: [NomeIcone, string][] = [['musica', 'Música'], ['cinema', 'Cinema'], ['games', 'Games'], ['livros', 'Livros'], ['aovivo', 'Salas ao vivo']];

// Só aparecem na TV, que mostra a arte inteira.
const SOLTOS: [NomeIcone, number, number, number][] = [
  ['games', 620, 250, -10], ['cinema', 1950, 215, 9], ['fone', 1270, 180, 5], ['voz', 700, 1140, 8], ['livros', 1300, 1215, -7], ['conversa', 1900, 1160, -9],
];

/**
 * Banner do canal do YouTube. Celular mostra só os 1546x423 centrais; computador, uma faixa
 * de 2560x423; TV, tudo. Marca, frase e temas ficam dentro da área central.
 */
export const Banner = () => (
  <AbsoluteFill style={{background: COR.fundo, color: '#fff', fontFamily: TITULO, fontWeight: 700}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)', backgroundSize: '80px 80px', maskImage: 'radial-gradient(ellipse 65% 75% at 50% 50%, #000, transparent)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 34% 36% at 50% 50%, rgba(212,255,0,0.2), transparent), radial-gradient(ellipse 26% 45% at 0% 50%, rgba(212,255,0,0.12), transparent), radial-gradient(ellipse 26% 45% at 100% 50%, rgba(212,255,0,0.12), transparent)'}} />
    {SOLTOS.map(([ic, x, y, r]) => (
      <div key={ic} style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#131316', border: '2px solid rgba(212,255,0,0.35)', color: COR.lima, transform: `rotate(${r}deg)`}}>
        <Icone nome={ic} t={68} />
      </div>
    ))}
    <div style={{position: 'absolute', left: -245, top: 345}}><Vinil t={750} giro={-14} /></div>
    <div style={{position: 'absolute', left: 2078, top: 564, width: 662, height: 312, borderRadius: 24, overflow: 'hidden', transformOrigin: '0 50%', transform: 'rotate(-3deg) scale(0.72)', boxShadow: '0 40px 90px rgba(0,0,0,0.8), 0 0 90px rgba(212,255,0,0.18)'}}>
      <div style={{position: 'absolute', left: -345, top: -354}}><Freeze frame={QUADROS_THUMB - 1}><DemoPostDesk /></Freeze></div>
    </div>
    <div style={{position: 'absolute', left: 507, top: 509, width: 1546, height: 423, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 34, fontSize: 176, lineHeight: 1, letterSpacing: '-0.055em'}}>
        <Simbolo altura={176} cor={COR.lima} /><span style={{paddingBottom: 14}}>apollux</span>
      </div>
      <div style={{marginTop: 20, fontSize: 68, lineHeight: 1.1, letterSpacing: '-0.035em', whiteSpace: 'nowrap'}}>
        A rede social da <span style={{color: COR.lima}}>nova geração</span>
      </div>
      <div style={{marginTop: 32, display: 'flex', gap: 34, fontFamily: CORPO, fontWeight: 600, fontSize: 32, color: '#E4E4E7', whiteSpace: 'nowrap'}}>
        {TEMAS.map(([ic, t]) => <span key={t} style={{display: 'flex', alignItems: 'center', gap: 12}}><Icone nome={ic} t={34} cor={COR.lima} />{t}</span>)}
      </div>
    </div>
  </AbsoluteFill>
);
