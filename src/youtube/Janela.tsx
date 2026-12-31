import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useMola} from '../animacao';
import {Toque} from '../componentes/Toque';
import {DemoPostDesk, POST_YT} from './DemoPostDesk';
import {BARRA, DESK_H, DESK_W, Moldura, Pagina} from './Moldura';
import {F, Q} from './tempo';

const W = 1180;
const K = W / DESK_W;
const H = DESK_H * K;

// cx, cy: centro da janela; e: escala; r: giro 3D.
const LUGAR = {
  dir: {cx: 1250, cy: 525, e: 1, r: -5},
  esq: {cx: 670, cy: 525, e: 1, r: 5},
  centro: {cx: 960, cy: 530, e: 1.1, r: 0},
  fora: {cx: 960, cy: 1750, e: 0.9, r: 0},
};

type Tomada = {
  q: number;
  tela?: string;
  lugar: keyof typeof LUGAR;
  foco?: [number, number]; // ponto da página (1440x900) levado ao centro
  zoom?: number;
  toques?: [number, number, number][];
};

const TOMADAS: Tomada[] = [
  {q: 0, lugar: 'fora'},
  {q: Q('lugar'), tela: 'desk-landing.jpg', lugar: 'dir'},
  {q: F('lugar', 'games') - 4, tela: 'desk-landing.jpg', lugar: 'dir', foco: [1010, 470], zoom: 1.45},
  {q: Q('assunto') - 4, lugar: 'fora'},
  {q: Q('dentro'), tela: 'desk-feed.jpg', lugar: 'centro'},

  {q: Q('abas') - 4, tela: 'desk-feed.jpg', lugar: 'dir', foco: [610, 200], zoom: 1.12},
  {q: F('abas', 'você') + 2, tela: 'desk-feed.jpg', lugar: 'dir', foco: [600, 230], zoom: 1.85, toques: [[F('abas', 'combina') + 4, 396, 46], [F('abas', 'segue'), 491, 46], [F('abas', 'acabou') + 2, 601, 46]]},
  {q: Q('postar'), tela: 'demo', lugar: 'dir'},
  {q: POST_YT.abre + 8, tela: 'demo', lugar: 'dir', foco: [720, 250], zoom: 1.7},
  {q: POST_YT.publica + 8, tela: 'demo', lugar: 'dir', foco: [676, 440], zoom: 1.4},
  {q: POST_YT.respostas[1], tela: 'demo', lugar: 'dir', foco: [676, 480], zoom: 1.62},
  {q: Q('catalogo'), tela: 'desk-catalogo.jpg', lugar: 'esq'},
  {q: F('catalogo', 'filme') - 3, tela: 'desk-catalogo.jpg', lugar: 'esq', foco: [675, 420], zoom: 1.45},
  {q: F('catalogo', 'game') - 5, tela: 'desk-games.jpg', lugar: 'esq', foco: [675, 560], zoom: 1.45},
  {q: F('catalogo', 'álbum') - 5, tela: 'desk-musica.jpg', lugar: 'esq', foco: [675, 560], zoom: 1.45},
  {q: F('catalogo', 'livro') - 5, tela: 'desk-livros.jpg', lugar: 'esq', foco: [675, 450], zoom: 1.45},
  {q: Q('opiniao'), tela: 'desk-catalogo.jpg', lugar: 'esq', foco: [675, 480], zoom: 1.2, toques: [[F('opiniao', 'algum') + 4, 675, 400]]},
  {q: F('opiniao', 'direto') - 4, tela: 'desk-feed.jpg', lugar: 'esq', foco: [675, 420], zoom: 1.25},

  {q: Q('conhece') - 6, lugar: 'fora'},
  {q: Q('play'), tela: 'desk-feed.jpg', lugar: 'dir', foco: [560, 180], zoom: 1.5},
  {q: F('play', 'faixa') - 4, tela: 'desk-feed.jpg', lugar: 'dir', foco: [510, 170], zoom: 2.15, toques: [[F('play', 'play') + 3, 637, 152]]},
  {q: F('play', 'todo') + 4, tela: 'desk-feed.jpg', lugar: 'dir', zoom: 1.05},
  {q: Q('fila'), tela: 'desk-musica.jpg', lugar: 'esq', foco: [675, 560], zoom: 1.7, toques: [[F('fila', 'fila') + 3, 757, 594]]},
  {q: F('fila', 'descobrir') - 3, tela: 'desk-musica.jpg', lugar: 'esq', foco: [675, 700], zoom: 1.35},
  {q: Q('trilha') - 4, lugar: 'fora'},

  {q: Q('acontece'), tela: 'desk-salas.jpg', lugar: 'centro'},
  {q: F('acontece', 'resenha') - 4, tela: 'desk-salas.jpg', lugar: 'centro', foco: [680, 300], zoom: 1.35},
  {q: Q('criar') - 2, tela: 'desk-criar.jpg', lugar: 'dir', foco: [720, 440], zoom: 1.5},
  {q: F('criar', 'tema') - 4, tela: 'desk-criar.jpg', lugar: 'dir', foco: [720, 470], zoom: 1.85, toques: [[F('criar', 'segundos') + 4, 873, 652]]},
  {q: F('criar', 'sala') - 2, tela: 'desk-sala.jpg', lugar: 'dir'},
  {q: F('palco', 'palco') - 4, tela: 'desk-sala.jpg', lugar: 'dir', foco: [668, 340], zoom: 1.6},
  {q: F('palco', 'plateia') - 5, tela: 'desk-sala.jpg', lugar: 'dir', foco: [668, 620], zoom: 1.75},
  {q: F('palco', 'chat') - 5, tela: 'desk-sala.jpg', lugar: 'dir', foco: [1155, 300], zoom: 1.75},
  {q: F('palco', 'reação') - 4, tela: 'desk-sala.jpg', lugar: 'dir', foco: [1155, 700], zoom: 1.75},
  {q: Q('jogar'), tela: 'desk-sala.jpg', lugar: 'esq', foco: [700, 450], zoom: 1.1},
  {q: F('jogar', 'chama') - 5, tela: 'desk-sala.jpg', lugar: 'esq', foco: [668, 700], zoom: 2.1, toques: [[F('jogar', 'mundo'), 702, 730]]},
  {q: Q('ideia'), tela: 'desk-sala.jpg', lugar: 'dir', foco: [900, 330], zoom: 1.35},
  {q: F('ideia', 'puxa') - 4, tela: 'desk-sala.jpg', lugar: 'dir', foco: [700, 420], zoom: 1.02},

  {q: Q('regras') - 6, tela: 'desk-termos.jpg', lugar: 'esq'},
  {q: F('regras', 'regras') - 6, tela: 'desk-termos.jpg', lugar: 'esq', foco: [840, 620], zoom: 1.45},
  {q: Q('menores') - 2, tela: 'desk-termos.jpg', lugar: 'esq', foco: [860, 500], zoom: 1.8},
  {q: F('menores', 'subir') - 6, tela: 'desk-termos.jpg', lugar: 'esq', foco: [860, 610], zoom: 1.8},
  {q: Q('marca') - 6, lugar: 'fora'},
];

const SLIDES = TOMADAS.reduce<{tela: string; q: number; toques: [number, number, number][]}[]>((l, t) => {
  if (!t.tela) return l;
  if (l.at(-1)?.tela !== t.tela) l.push({tela: t.tela, q: t.q, toques: []});
  l.at(-1)!.toques.push(...(t.toques ?? []));
  return l;
}, []);

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const alvo = (t: Tomada, anterior?: ReturnType<typeof base>) => (t.tela || !anterior ? base(t) : {...anterior, ...LUGAR[t.lugar]});
const base = (t: Tomada) => {
  const z = t.zoom ?? 1;
  const [fx, fy] = t.foco ?? [DESK_W / 2, DESK_H / 2];
  // O enquadramento nunca passa da borda da página.
  return {...LUGAR[t.lugar], z, x: limitar(W / 2 - fx * K * z, W * (1 - z), 0), y: limitar(H / 2 - fy * K * z, H * (1 - z), 0)};
};

/** Navegador com câmera virtual: a janela muda de lado e o conteúdo recebe zoom e pan. */
export const Janela = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  let c = base(TOMADAS[0]);
  for (const t of TOMADAS.slice(1)) {
    const s = mola(t.q, 22, 100, 0.9);
    if (s === 0) break;
    const a = alvo(t, c);
    const m = (k: keyof typeof c) => c[k] + (a[k] - c[k]) * s;
    c = {cx: m('cx'), cy: m('cy'), e: m('e'), r: m('r'), z: m('z'), x: m('x'), y: m('y')};
  }
  if (c.cy > 1640) return null;
  const pos = SLIDES.slice(1).map((s) => mola(s.q, 22, 140, 0.7));
  const antes = SLIDES.slice(1).filter((s) => f > s.q).length;
  const troca = pos.reduce((a, b) => a + b, 0);
  const p = antes ? pos[antes - 1] : 1;
  const borrao = p > 0.02 && p < 0.98 ? Math.sin(p * Math.PI) * 12 : 0;
  return (
    <AbsoluteFill style={{perspective: 2400}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id="borrao-yt" x="-5%" width="110%"><feGaussianBlur stdDeviation={`${borrao} 0`} /></filter>
      </svg>
      <Moldura largura={W} style={{left: c.cx - W / 2, top: c.cy - (H + BARRA) / 2 + Math.sin(f / 30) * 5, transform: `rotateY(${c.r + Math.sin(f / 55) * 1.2}deg) scale(${c.e})`}}>
        <div style={{position: 'absolute', inset: 0, filter: borrao > 0.3 ? 'url(#borrao-yt)' : undefined}}>
          {SLIDES.map((s, i) => {
            const d = i - troca;
            if (d >= 1 || d <= -1) return null;
            return (
              <div key={i} style={{position: 'absolute', inset: 0, overflow: 'hidden', transform: `translateX(${(d < 0 ? d * 0.4 : d) * W}px)`, filter: d < 0 ? `brightness(${1 + d * 0.7})` : undefined}}>
                <div style={{position: 'absolute', width: DESK_W, height: DESK_H, transformOrigin: '0 0', transform: `translate(${c.x}px, ${c.y}px) scale(${K * c.z})`}}>
                  {s.tela === 'demo' ? <DemoPostDesk /> : <Pagina arquivo={s.tela} />}
                  {s.toques.map(([q, x, y]) => <Toque key={q} q={q} x={x} y={y} />)}
                </div>
              </div>
            );
          })}
        </div>
      </Moldura>
    </AbsoluteFill>
  );
};
