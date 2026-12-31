import {type LucideIcon, Bell, Heart, Megaphone, Repeat2, TrendingUp, User} from 'lucide-react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {CardComentar, CardDisco} from '../componentes/Cards';
import {Icone, type NomeIcone, Simbolo} from '../componentes/Icones';
import {COR, CORPO, TITULO} from '../tema';
import {DESK_W, Moldura, Pagina} from './Moldura';
import {F, Q} from './tempo';

const RUIDO: {I: LucideIcon; t: string; x: number; y: number; r: number}[] = [
  {I: Megaphone, t: 'Patrocinado', x: 420, y: 270, r: -7},
  {I: TrendingUp, t: 'Sugerido pra você', x: 1330, y: 230, r: 5},
  {I: Bell, t: '99+', x: 850, y: 380, r: 6},
  {I: Megaphone, t: 'Anúncio', x: 1550, y: 480, r: -6},
  {I: Repeat2, t: 'De novo isso', x: 330, y: 560, r: -4},
  {I: TrendingUp, t: 'Porque você viu', x: 1120, y: 620, r: 5},
  {I: Heart, t: '12 mil', x: 640, y: 760, r: 6},
  {I: Megaphone, t: 'Compre agora', x: 1480, y: 790, r: 4},
];

/** 01. Parede de feeds cinza em perspectiva, ruído e uma pessoa sozinha. */
export const Abertura = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const fim = Q('nasceu');
  if (f > fim + 4) return null;
  const so = mola(F('horas', 'sem') - 6, 20, 80);
  const cansou = Q('cansou');
  const sai = rampa(f, cansou - 4, cansou + 6);
  const some = 1 - rampa(f, fim - 6, fim + 3);
  return (
    <AbsoluteFill style={{opacity: some}}>
      <AbsoluteFill style={{perspective: 1300, filter: 'saturate(0)', opacity: rampa(f, 0, 8, 0.5, 1) * (1 - 0.82 * so) * (1 - 0.7 * sai), maskImage: 'radial-gradient(ellipse 80% 80% at 50% 48%, #000 40%, transparent 100%)'}}>
        <div style={{position: 'absolute', left: -260, top: -420, width: 2440, height: 1900, display: 'flex', gap: 36, transform: `rotateX(${24 - f * 0.012}deg) rotateZ(${-9 + f * 0.012}deg) scale(${1.02 + f * 0.0005})`}}>
          {Array.from({length: 6}, (_, c) => {
            const v = (c % 2 ? 1 : -1) * (f * (3.2 + (c % 3)) + Math.max(0, f - Q('horas')) * 4);
            return (
              <div key={c} style={{position: 'relative', width: 370, height: 1900}}>
                {Array.from({length: 6}, (_, i) => {
                  const y = ((((i * 400 + c * 130 + v) % 2400) + 2400) % 2400) - 400;
                  return (
                    <div key={i} style={{position: 'absolute', top: y, width: 370, height: 372, borderRadius: 22, background: '#2B2B30'}}>
                      <div style={{position: 'absolute', left: 18, top: 18, width: 44, height: 44, borderRadius: 22, background: '#66666E'}} />
                      <div style={{position: 'absolute', left: 76, top: 23, width: 130 + ((i + c) % 3) * 34, height: 12, borderRadius: 6, background: '#66666E'}} />
                      <div style={{position: 'absolute', left: 76, top: 45, width: 84, height: 10, borderRadius: 5, background: '#4A4A50'}} />
                      <div style={{position: 'absolute', left: 18, top: 80, width: 334, height: 228, borderRadius: 14, background: 'linear-gradient(135deg, #515158, #38383E)'}} />
                      <div style={{position: 'absolute', left: 18, top: 328, width: 220, height: 12, borderRadius: 6, background: '#515158'}} />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      {RUIDO.map(({I, t, x, y, r}, i) => {
        const s = mola(F('frio', 'algoritmo') - 4 + i * 10, 11, 200, 0.6);
        return (
          <div key={t} style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 14, padding: '18px 32px', borderRadius: 24, whiteSpace: 'nowrap', background: '#2C2C31', border: '2px solid #55555C', color: '#E4E4E7', fontFamily: CORPO, fontWeight: 700, fontSize: 34, boxShadow: '0 24px 60px rgba(0,0,0,0.7)', opacity: Math.min(1, s * 2) * (1 - rampa(so, 0, 0.6)), transform: `translate(-50%, ${so * 400 + Math.sin(f / 11 + i) * 7}px) rotate(${r * (1 + so * 5)}deg) scale(${s})`}}>
            <I size={38} />{t}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 850, top: 390, width: 220, height: 220, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#09090B', border: '5px solid #fff', color: '#fff', opacity: Math.min(1, so * 1.5) * (1 - sai), transform: `scale(${so * (1 - 0.4 * sai)})`}}>
        <User size={116} strokeWidth={1.7} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: TITULO, fontWeight: 700, fontSize: 150, letterSpacing: '-0.05em', whiteSpace: 'nowrap'}}>
        {[['A nova geração', 'nova', '#fff'], [' cansou.', 'cansou', COR.lima]].map(([t, p, cor]) => {
          const s = mola(F('cansou', p) - 5, 14, 170, 0.7);
          return <span key={t} style={{display: 'inline-block', whiteSpace: 'pre', color: cor, opacity: Math.min(1, s * 1.6), transform: `translateY(${(1 - s) * 80}px)`}}>{t}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/** 02. Revelação da marca. */
export const Revelacao = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const ini = Q('nasceu');
  const fim = Q('lugar') - 4;
  if (f < ini || f > fim + 10) return null;
  const nome = mola(F('nasceu', 'apollux') - 5, 16, 150, 0.7);
  const fora = rampa(f, fim, fim + 9);
  const frase = [mola(F('nasceu', 'rede') - 5, 16, 140), mola(F('nasceu', 'nova') - 5, 13, 160)];
  return (
    <AbsoluteFill style={{opacity: 1 - fora, transform: `scale(${1 + rampa(f, ini, fim) * 0.05 + fora * 0.25})`, fontFamily: TITULO, fontWeight: 700, color: '#fff'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50 * nome, fontSize: 240, lineHeight: 1, letterSpacing: '-0.055em', filter: 'drop-shadow(0 0 70px rgba(212,255,0,0.25))'}}>
        <Simbolo altura={250} cor={COR.lima} traco={rampa(f, ini + 4, F('nasceu', 'nasceu') + 6, 0.05, 1)} />
        <span style={{maxWidth: 1000 * nome, whiteSpace: 'nowrap', opacity: nome, paddingBottom: 18}}>apollux</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', fontSize: 66, letterSpacing: '-0.035em'}}>
        <div style={{opacity: frase[0], transform: `translateY(${(1 - frase[0]) * 40}px)`}}>A rede social em tempo real</div>
        <div style={{color: COR.lima, opacity: frase[1], transform: `translateY(${(1 - frase[1]) * 40}px)`}}>para a nova geração</div>
      </div>
    </AbsoluteFill>
  );
};

const USOS: {icone: NomeIcone; nome: string; fala: string}[] = [
  {icone: 'musica', nome: 'Ouvir', fala: 'ouve'},
  {icone: 'cinema', nome: 'Assistir', fala: 'assiste'},
  {icone: 'games', nome: 'Jogar', fala: 'joga'},
  {icone: 'livros', nome: 'Ler', fala: 'lê'},
];

/** 02. Vários aplicativos separados viram uma conversa só. */
export const Fusao = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const ini = Q('assunto');
  const fim = Q('dentro') - 4;
  if (f < ini || f > fim + 10) return null;
  const junta = mola(F('assunto', 'vira') - 2, 18, 120);
  const marca = mola(F('assunto', 'assunto') - 3, 11, 160);
  const fora = rampa(f, fim, fim + 9);
  const titulo = (t: string, s: number, some: number) => (
    <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', fontFamily: TITULO, fontWeight: 700, fontSize: 88, letterSpacing: '-0.045em', color: '#fff', opacity: Math.min(1, s * 1.5) * (1 - some), transform: `translateY(${(1 - s) * 50 - some * 40}px)`}}>{t}</div>
  );
  return (
    <AbsoluteFill style={{opacity: 1 - fora, transform: `scale(${1 + fora * 0.2})`}}>
      {titulo('Nada de um app pra cada coisa', mola(ini + 2, 16, 140), rampa(junta, 0, 0.5))}
      {titulo('Aqui, tudo vira assunto', marca, 0)}
      {USOS.map((u, i) => {
        const s = mola(ini + 8 + i * 6, 13, 170);
        const aceso = mola(F('assunto', u.fala) - 3, 15, 200);
        const x = (i - 1.5) * 350;
        return (
          <div key={u.nome} style={{position: 'absolute', left: 960 - 140 + x * (1 - junta), top: 430 + Math.sin(f / 16 + i * 1.5) * 8 * (1 - junta), width: 280, height: 280, borderRadius: 60, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center', justifyContent: 'center', background: COR.card, border: `3px solid ${aceso > 0.5 ? COR.lima : '#3F3F46'}`, color: aceso > 0.5 ? COR.lima : '#A1A1AA', boxShadow: `0 30px 70px rgba(0,0,0,0.6), 0 0 ${80 * aceso}px rgba(212,255,0,${0.3 * aceso})`, fontFamily: CORPO, fontWeight: 700, fontSize: 36, opacity: Math.min(1, s * 2) * (1 - rampa(marca, 0.1, 0.6)), transform: `scale(${s * (1 + 0.06 * aceso) * (1 - 0.3 * junta)})`}}>
            <Icone nome={u.icone} t={110} />{u.nome}
          </div>
        );
      })}
      {[0, 1].map((k) => {
        const p = rampa(f, F('assunto', 'assunto') + k * 9, F('assunto', 'assunto') + 34 + k * 9);
        return <div key={k} style={{position: 'absolute', left: 960 - 170 - p * 330, top: 570 - 170 - p * 330, width: 340 + p * 660, height: 340 + p * 660, boxSizing: 'border-box', borderRadius: '50%', border: `4px solid ${COR.lima}`, opacity: p > 0 ? 0.6 * (1 - p) : 0}} />;
      })}
      <div style={{position: 'absolute', left: 800, top: 410, width: 320, height: 320, borderRadius: 82, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#09090B', border: `5px solid ${COR.lima}`, boxShadow: '0 0 130px rgba(212,255,0,0.45)', opacity: Math.min(1, marca * 2), transform: `scale(${marca})`}}>
        <Simbolo altura={180} cor={COR.lima} />
      </div>
    </AbsoluteFill>
  );
};

export const Vinil = ({t, giro}: {t: number; giro: number}) => (
  <div style={{position: 'relative', width: t, height: t, borderRadius: '50%', background: 'repeating-radial-gradient(circle, #0E0E10 0 1.1%, #1B1B1F 1.1% 1.35%)', boxShadow: '0 40px 90px rgba(0,0,0,0.8), 0 0 90px rgba(212,255,0,0.16)', border: '2px solid #2A2A2E', boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: '50%', transform: `rotate(${giro}deg)`, background: 'conic-gradient(transparent 0 8%, rgba(255,255,255,0.16) 14%, transparent 21% 55%, rgba(255,255,255,0.12) 63%, transparent 71%)'}} />
    <div style={{position: 'absolute', inset: '33%', borderRadius: '50%', background: COR.lima, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${giro}deg)`}}>
      <Simbolo altura={t * 0.17} cor="#09090B" />
    </div>
  </div>
);

/** 04. Abertura do capítulo do Disco Voador. */
export const DiscoAbre = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const ini = Q('conhece') - 4;
  const fim = Q('play') - 2;
  if (f < ini || f > fim + 12) return null;
  const s = mola(ini, 18, 80);
  const fora = mola(fim, 22, 130);
  return (
    <AbsoluteFill style={{opacity: 1 - rampa(fora, 0.5, 1)}}>
      <div style={{position: 'absolute', left: -120, top: 60, transform: `translateX(${(1 - s) * -1000 - fora * 700}px)`}}><Vinil t={960} giro={f * 4 - (1 - s) * 300} /></div>
      <div style={{position: 'absolute', left: 950, top: 360, fontFamily: TITULO, fontWeight: 700, fontSize: 178, lineHeight: 0.98, letterSpacing: '-0.055em'}}>
        {['Disco', 'Voador'].map((t, i) => {
          const p = mola(F('conhece', t.toLowerCase()) - 6, 14, 160, 0.7);
          return <div key={t} style={{color: i ? COR.lima : '#fff', opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * 120 + fora * 300}px)`}}>{t}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Cards reais que saltam ao lado da janela. */
export const CardsLaterais = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  return (
    <>
      {[
        {de: F('play', 'todo') - 4, ate: Q('fila') - 6, x: 90, y: 360, no: <CardDisco largura={420} />},
        {de: F('opiniao', 'deixa') - 4, ate: Q('conhece') - 10, x: 1290, y: 420, no: <CardComentar largura={545} toque={F('opiniao', 'ela') - 6} />},
      ].map((c) => {
        const s = mola(c.de, 15, 130);
        if (s === 0 || f > c.ate + 9) return null;
        return (
          <div key={c.de} style={{position: 'absolute', left: c.x, top: c.y + Math.sin(f / 20) * 6, opacity: Math.min(1, s * 2) * (1 - rampa(f, c.ate, c.ate + 8)), transform: `perspective(1500px) translateY(${(1 - s) * 140}px) rotateX(${(1 - s) * -24}deg) rotateY(${Math.sin(f / 32) * 4}deg) scale(${0.75 + 0.25 * s})`}}>{c.no}</div>
        );
      })}
    </>
  );
};

/** 04. O disco viaja do feed para a sala sem parar de tocar. */
export const Trilha = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const ini = Q('trilha');
  const fim = Q('acontece') - 4;
  if (f < ini || f > fim + 10) return null;
  const viaja = mola(F('trilha', 'continua') + 4, 22, 45, 1);
  const fora = rampa(f, fim, fim + 9);
  const titulo = mola(ini + 3, 16, 140);
  const lados = [
    {tela: 'desk-feed.jpg', nome: 'Feed', x: 110, r: 9, s: mola(ini + 3, 17, 110), ativo: 1 - viaja},
    {tela: 'desk-sala.jpg', nome: 'Sala ao vivo', x: 1060, r: -9, s: mola(F('trilha', 'começa') - 4, 17, 110), ativo: viaja},
  ];
  const x = interpolate(viaja, [0, 1], [485, 1435]);
  const y = 590 - Math.sin(viaja * Math.PI) * 220;
  return (
    <AbsoluteFill style={{opacity: 1 - fora}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: TITULO, fontWeight: 700, fontSize: 88, letterSpacing: '-0.045em', color: '#fff', opacity: titulo, transform: `translateY(${(1 - titulo) * 40}px)`}}>
        A trilha <span style={{color: COR.lima}}>vai com você</span>
      </div>
      <AbsoluteFill style={{perspective: 2000}}>
        {lados.map((l) => (
          <div key={l.nome}>
            <Moldura largura={750} style={{left: l.x, top: 330, opacity: Math.min(1, l.s * 2), transform: `translateY(${(1 - l.s) * 300}px) rotateY(${l.r}deg)`, filter: `brightness(${0.45 + 0.4 * l.ativo})`, borderColor: l.ativo > 0.5 ? COR.lima : undefined}}>
              <div style={{position: 'absolute', transformOrigin: '0 0', transform: `scale(${750 / DESK_W})`}}><Pagina arquivo={l.tela} /></div>
            </Moldura>
            <div style={{position: 'absolute', left: l.x, width: 750, top: 870, textAlign: 'center', fontFamily: CORPO, fontWeight: 700, fontSize: 34, color: l.ativo > 0.5 ? COR.lima : '#A1A1AA', opacity: l.s}}>{l.nome}</div>
          </div>
        ))}
      </AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M485 590 Q960 150 1435 590" fill="none" stroke={COR.lima} strokeWidth={5} strokeLinecap="round" strokeDasharray="2 18" opacity={0.65 * rampa(f, F('trilha', 'começa'), F('trilha', 'feed') + 10)} />
      </svg>
      {[0, 1, 2].map((k) => {
        const p = ((f + k * 14) % 42) / 42;
        return <div key={k} style={{position: 'absolute', left: x - 120 - p * 90, top: y - 120 - p * 90, width: 240 + p * 180, height: 240 + p * 180, boxSizing: 'border-box', borderRadius: '50%', border: `3px solid ${COR.lima}`, opacity: 0.45 * (1 - p) * lados[0].s}} />;
      })}
      <div style={{position: 'absolute', left: x - 120, top: y - 120, transform: `scale(${lados[0].s})`}}><Vinil t={240} giro={f * 6} /></div>
    </AbsoluteFill>
  );
};

/** 06. Encerramento e chamada para ação. */
export const Encerramento = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const ini = Q('marca');
  if (f < ini - 2) return null;
  const nome = mola(F('marca', 'apollux') - 6, 16, 150, 0.7);
  const frase = mola(F('marca', 'rede') - 5, 16, 140);
  const sobe = mola(Q('acessa') - 2, 20, 100);
  const url = mola(F('acessa', 'apollux.com.br') - 5, 13, 150);
  const tag = mola(F('acessa', 'link') - 3, 13, 170);
  const gratis = mola(F('acessa', 'conta') - 3, 13, 170);
  const onda = rampa(f, F('acessa', 'cria'), F('acessa', 'cria') + 24);
  const deriva = rampa(f, ini, ini + 300);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{perspective: 1700, maskImage: 'linear-gradient(90deg, #000 12%, transparent 42% 58%, #000 88%)'}}>
        {[{tela: 'desk-catalogo.jpg', x: -330, r: 38}, {tela: 'desk-sala.jpg', x: 1150, r: -38}].map((l, i) => {
          const s = mola(ini + 4 + i * 5, 18, 80);
          return (
            <Moldura key={l.tela} largura={1100} style={{left: l.x + (i ? -1 : 1) * deriva * 40, top: 170, opacity: 0.6 * s, transform: `translateX(${(i ? 1 : -1) * (1 - s) * 500}px) rotateY(${l.r}deg)`}}>
              <div style={{position: 'absolute', transformOrigin: '0 0', transform: `scale(${1100 / DESK_W})`}}><Pagina arquivo={l.tela} /></div>
            </Moldura>
          );
        })}
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: interpolate(sobe, [0, 1], [340, 190]), display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 44, fontFamily: TITULO, fontWeight: 700, fontSize: 210, lineHeight: 1, letterSpacing: '-0.055em', color: '#fff', opacity: nome, transform: `scale(${(0.8 + 0.2 * nome) * (1 - 0.2 * sobe)})`}}>
        <Simbolo altura={218} cor={COR.lima} /><span style={{paddingBottom: 15}}>apollux</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: interpolate(sobe, [0, 1], [610, 420]), textAlign: 'center', fontFamily: TITULO, fontWeight: 700, fontSize: 60, letterSpacing: '-0.035em', color: '#fff', opacity: frase, transform: `translateY(${(1 - frase) * 40}px)`}}>
        A rede social da <span style={{color: COR.lima}}>nova geração</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 575, display: 'flex', justifyContent: 'center', opacity: Math.min(1, url * 2), transform: `translateY(${(1 - url) * 90}px) scale(${1 + 0.012 * Math.sin(f / 8)})`}}>
        <div style={{position: 'relative'}}>
          <div style={{position: 'absolute', inset: -50 * onda, borderRadius: 999, border: `5px solid ${COR.lima}`, opacity: onda > 0 ? 1 - onda : 0}} />
          <div style={{padding: '32px 76px 42px', borderRadius: 999, background: COR.lima, color: '#09090B', fontFamily: TITULO, fontWeight: 700, fontSize: 112, lineHeight: 1, letterSpacing: '-0.045em', whiteSpace: 'nowrap', boxShadow: '0 0 130px rgba(212,255,0,0.35)'}}>apollux.com.br</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 815, display: 'flex', justifyContent: 'center', gap: 28, fontFamily: CORPO, fontWeight: 700, fontSize: 36, color: '#fff'}}>
        {([['link', 'Link na descrição', tag], ['responsavel', 'Conta grátis', gratis]] as [NomeIcone, string, number][]).map(([ic, t, s]) => (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 34px', borderRadius: 999, background: '#18181B', border: `2px solid ${COR.borda}`, opacity: Math.min(1, s * 2), transform: `scale(${s})`}}>
            <Icone nome={ic} t={40} cor={COR.lima} />{t}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
