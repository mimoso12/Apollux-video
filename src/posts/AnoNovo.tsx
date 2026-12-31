import type {ReactNode} from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {CardDisco} from '../componentes/Cards';
import {Avatar} from '../componentes/DemoPost';
import {Icone, type NomeIcone, Simbolo} from '../componentes/Icones';
import {COR, CORPO, TITULO} from '../tema';
import {Vinil} from '../youtube/Cenas';

/** Carrossel do Instagram: cada quadro da composição é uma imagem 1080x1350. */
export const TOTAL = 5;
const ROSA = '#FF2D87';
const ROXO = '#7C5CFF';

const Fogo = ({x, y, r, cor, id}: {x: number; y: number; r: number; cor: string; id: string}) => (
  <g transform={`translate(${x} ${y})`} stroke={cor} strokeLinecap="round">
    {Array.from({length: 26}, (_, i) => {
      const a = (i / 26) * Math.PI * 2;
      const fim = r * (0.72 + random(`${id}${i}`) * 0.28);
      const ini = fim * (0.3 + random(`${id}i${i}`) * 0.25);
      return (
        <g key={i}>
          <line x1={Math.cos(a) * ini} y1={Math.sin(a) * ini} x2={Math.cos(a) * fim} y2={Math.sin(a) * fim} strokeWidth={r / 55} opacity={0.75} />
          <circle cx={Math.cos(a) * fim * 1.09} cy={Math.sin(a) * fim * 1.09} r={r / 52} fill={cor} stroke="none" />
        </g>
      );
    })}
  </g>
);

const Fogos = ({lista, opacidade = 1}: {lista: [number, number, number, string][]; opacidade?: number}) => (
  <svg width={1080} height={1350} style={{position: 'absolute', opacity: opacidade, filter: 'drop-shadow(0 0 14px rgba(212,255,0,0.35))'}}>
    {lista.map(([x, y, r, cor], i) => <Fogo key={i} x={x} y={y} r={r} cor={cor} id={`f${i}`} />)}
  </svg>
);

const Base = ({n, luz = 50, children}: {n: number; luz?: number; children: ReactNode}) => (
  <AbsoluteFill style={{background: COR.fundo, color: '#fff', fontFamily: TITULO, fontWeight: 700}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)', backgroundSize: '72px 72px', maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, #000, transparent)'}} />
    <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 45% at 50% ${luz}%, rgba(212,255,0,0.17), transparent)`}} />
    {children}
    <div style={{position: 'absolute', left: 80, right: 80, top: 76, display: 'flex', alignItems: 'center', gap: 14, fontSize: 42, letterSpacing: '-0.04em'}}>
      <Simbolo altura={44} cor={COR.lima} /><span style={{paddingBottom: 4}}>apollux</span>
    </div>
    <div style={{position: 'absolute', left: 80, right: 80, bottom: 76, display: 'flex', alignItems: 'center', gap: 10}}>
      {Array.from({length: TOTAL}, (_, i) => <div key={i} style={{width: i === n ? 52 : 12, height: 12, borderRadius: 6, background: i === n ? COR.lima : 'rgba(255,255,255,0.25)'}} />)}
      {n < TOTAL - 1 && <span style={{marginLeft: 'auto', fontFamily: CORPO, fontSize: 32, color: '#D4D4D8'}}>{n ? 'continua →' : 'arrasta pro lado →'}</span>}
    </div>
  </AbsoluteFill>
);

const Titulo = ({a, b, top = 190}: {a: string; b: string; top?: number}) => (
  <div style={{position: 'absolute', left: 80, right: 60, top, fontSize: 112, lineHeight: 1.02, letterSpacing: '-0.05em', whiteSpace: 'nowrap'}}>
    {a}<br /><span style={{color: COR.lima}}>{b}</span>
  </div>
);

const Capa = () => (
  <Base n={0} luz={48}>
    <Fogos lista={[[850, 250, 185, COR.lima], [205, 330, 115, ROSA], [900, 1130, 90, ROXO], [180, 1130, 80, COR.lima]]} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 405, display: 'flex', justifyContent: 'center'}}>
      <div style={{padding: '16px 34px', borderRadius: 99, background: '#1C1C20', border: '2px solid #3F3F46', color: '#A1A1AA', fontFamily: CORPO, fontWeight: 600, fontSize: 38}}>2026 saiu do chat</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 500, height: 370, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 420, lineHeight: 1, letterSpacing: '-0.05em', textShadow: '0 0 90px rgba(212,255,0,0.35)'}}>
      <span>2</span><Vinil t={296} giro={-14} /><span style={{marginLeft: -16}}>27</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 885, textAlign: 'center', fontSize: 112, letterSpacing: '-0.05em', color: COR.lima}}>entrou no chat</div>
  </Base>
);

const FICA = ['3h de feed e zero conversa', '“Bora marcar” que nunca rola', 'Achar um hit e ouvir sozinho', 'Algoritmo mandando em você'];

const Fica = () => (
  <Base n={1} luz={15}>
    <Titulo a="Fica em 2026" b="(e nem volta)" />
    <div style={{position: 'absolute', left: 80, right: 80, top: 500, display: 'flex', flexDirection: 'column', gap: 26}}>
      {FICA.map((t) => (
        <div key={t} style={{display: 'flex', alignItems: 'center', gap: 28, padding: '34px 36px', borderRadius: 32, background: '#141417', border: '2px solid #2E2E33', fontFamily: CORPO, fontWeight: 700, fontSize: 45, letterSpacing: '-0.02em', color: '#E4E4E7', whiteSpace: 'nowrap'}}>
          <svg width={48} height={48} viewBox="0 0 24 24" stroke={ROSA} strokeWidth={3.4} strokeLinecap="round"><path d="M5 5L19 19M19 5L5 19" /></svg>
          <span style={{textDecoration: 'line-through', textDecorationColor: 'rgba(255,45,135,0.75)', textDecorationThickness: 3}}>{t}</span>
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', right: 56, top: 425, padding: '14px 34px 18px', borderRadius: 22, background: ROSA, fontSize: 58, letterSpacing: '-0.03em', transform: 'rotate(-7deg)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>flopou 💀</div>
  </Base>
);

const Hit = () => (
  <Base n={2} luz={62}>
    <Titulo a="Em 2027 o hit" b="é ouvir junto" />
    <div style={{position: 'absolute', left: 80, right: 80, top: 445, fontFamily: CORPO, fontWeight: 600, fontSize: 42, lineHeight: 1.35, color: '#D4D4D8'}}>
      Solta o som no Disco Voador e a galera toda escuta na mesma hora.
    </div>
    <div style={{position: 'absolute', left: 315, top: 615, transform: 'rotate(-3deg)'}}><CardDisco largura={450} /></div>
    {([['🔥', 175, 720, -14, 110], ['💚', 890, 690, 12, 100], ['👏', 180, 1010, 10, 96], ['⚡', 905, 1000, -10, 104]] as [string, number, number, number, number][]).map(([e, x, y, r, t]) => (
      <div key={e} style={{position: 'absolute', left: x - t / 2, top: y - t / 2, fontSize: t, lineHeight: 1, transform: `rotate(${r}deg)`}}>{e}</div>
    ))}
  </Base>
);

const CHAT: [string, string, string][] = [
  ['Bia', ROXO, 'feliz ano novo, seus lindos 🎆'],
  ['Léo', '#1D9BF0', 'quem tá acordado?? 👀'],
  ['Duda', '#FF5C7A', 'abri sala, bora jogar 🎮'],
];

const Resenha = () => (
  <Base n={3} luz={60}>
    <Titulo a="Sua lore de 2027" b="começa na sala" />
    <div style={{position: 'absolute', left: 80, right: 80, top: 470, padding: '34px 38px 40px', borderRadius: 40, background: '#0F0F12', border: '2px solid rgba(212,255,0,0.45)', boxShadow: '0 40px 90px rgba(0,0,0,0.6), 0 0 80px rgba(212,255,0,0.12)', fontFamily: CORPO}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 26, borderBottom: '2px solid rgba(255,255,255,0.1)', fontSize: 38}}>
        <Icone nome="aovivo" t={42} cor={COR.lima} />Resenha da virada
        <span style={{marginLeft: 'auto', padding: '6px 20px', borderRadius: 99, background: COR.lima, color: '#09090B', fontSize: 27}}>ao vivo</span>
      </div>
      {CHAT.map(([nome, cor, t]) => (
        <div key={nome} style={{display: 'flex', alignItems: 'flex-end', gap: 18, marginTop: 28}}>
          <Avatar t={66} cor={cor} letra={nome[0]} />
          <div style={{padding: '15px 28px 18px', borderRadius: '28px 28px 28px 8px', background: '#1F1F24', fontWeight: 600, fontSize: 39}}>
            <div style={{fontSize: 26, color: '#A1A1AA'}}>{nome}</div>{t}
          </div>
        </div>
      ))}
      <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 28}}>
        <div style={{padding: '20px 32px 23px', borderRadius: '28px 28px 8px 28px', background: COR.lima, color: '#09090B', fontSize: 41}}>tô entrando 🏃💨</div>
      </div>
    </div>
  </Base>
);

const USOS: [NomeIcone, string][] = [['musica', 'ouvir'], ['games', 'jogar'], ['cinema', 'comentar'], ['conversa', 'resenhar']];

const Final = () => (
  <Base n={4} luz={45}>
    <Fogos lista={[[860, 250, 190, COR.lima], [930, 600, 95, ROSA], [600, 250, 85, ROXO]]} opacidade={0.9} />
    <div style={{position: 'absolute', left: 80, top: 400, fontSize: 178, lineHeight: 0.98, letterSpacing: '-0.055em'}}>Feliz<br /><span style={{color: COR.lima}}>2027!</span></div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 785, fontFamily: CORPO, fontWeight: 600, fontSize: 45, lineHeight: 1.35}}>
      Marca quem vai começar o ano na<br />resenha contigo 👇
    </div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 945, display: 'flex', justifyContent: 'space-between', fontFamily: CORPO, fontSize: 33, color: '#E4E4E7'}}>
      {USOS.map(([ic, t]) => <span key={t} style={{display: 'flex', alignItems: 'center', gap: 12}}><Icone nome={ic} t={38} cor={COR.lima} />{t}</span>)}
    </div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 1040, padding: '28px 0 38px', borderRadius: 99, textAlign: 'center', background: COR.lima, color: '#09090B', fontSize: 92, lineHeight: 1, letterSpacing: '-0.045em', boxShadow: '0 0 100px rgba(212,255,0,0.35)'}}>apollux.com.br</div>
    <div style={{position: 'absolute', right: 80, bottom: 64, fontFamily: CORPO, fontSize: 32, color: '#D4D4D8'}}>link na bio</div>
  </Base>
);

const SLIDES = [Capa, Fica, Hit, Resenha, Final];

export const AnoNovo = () => {
  const Slide = SLIDES[useCurrentFrame()];
  return <Slide />;
};

/** Post único, institucional. */
export const FelizAnoNovo = () => (
  <AbsoluteFill style={{background: COR.fundo, color: '#fff', fontFamily: TITULO, fontWeight: 700, textAlign: 'center'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 42% at 50% 45%, rgba(212,255,0,0.2), transparent)'}} />
    <Fogos lista={[[170, 215, 130, COR.lima], [905, 200, 150, COR.lima], [110, 930, 70, ROXO], [975, 925, 75, ROSA]]} opacidade={0.85} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, fontSize: 68, lineHeight: 1, letterSpacing: '-0.045em'}}>
      <Simbolo altura={70} cor={COR.lima} /><span style={{paddingBottom: 6}}>apollux</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 345, fontSize: 112, lineHeight: 1, letterSpacing: '-0.05em', color: COR.lima}}>Feliz ano novo</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 465, height: 370, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 410, lineHeight: 1, letterSpacing: '-0.05em', textShadow: '0 0 90px rgba(212,255,0,0.35)'}}>
      <span>2</span><Vinil t={288} giro={-14} /><span style={{marginLeft: -16}}>27</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 880, fontSize: 70, lineHeight: 1.12, letterSpacing: '-0.04em'}}>
      Menos scroll.<br />Mais <span style={{color: COR.lima}}>resenha.</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1075, fontFamily: CORPO, fontWeight: 500, fontSize: 39, lineHeight: 1.4, color: '#D4D4D8'}}>
      Que não falte som, play e gente boa<br />do teu lado esse ano. Tamo junto 💚
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 66, fontFamily: CORPO, fontWeight: 600, fontSize: 32, color: '#A1A1AA'}}>apollux.com.br</div>
  </AbsoluteFill>
);
