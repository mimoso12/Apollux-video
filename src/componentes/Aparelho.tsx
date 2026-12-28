import type {ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {LARGURA} from '../tema';
import {inicioCena, quandoFala} from '../tempo';
import {ALTURA_DISCO, CardComentar, CardDisco} from './Cards';
import {DemoPost, MARCOS_POST} from './DemoPost';
import {TELA_H, TELA_W, Tela, Telefone} from './Telefone';
import {Toque} from './Toque';

const W = 580;
const K = W / TELA_W;
const TOPO = 350;

type Tomada = {
  q: number; // quadro em que a câmera parte para este enquadramento
  tela: string;
  foco?: [x: number, y: number]; // ponto da tela (390x844) levado ao centro
  zoom?: number;
  giro?: number; // rotateY, em graus
  toques?: [q: number, x: number, y: number][];
};

const J = (p: string) => quandoFala('jogar', p);
const P = MARCOS_POST;

/** Roteiro de câmera: nenhum enquadramento dura mais que 4 a 5 segundos. */
const TOMADAS: Tomada[] = [
  {q: inicioCena('vivo'), tela: 'tela1.png', giro: -10},
  {q: quandoFala('vivo', 'tempo') - 4, tela: 'tela1.png', foco: [190, 170], zoom: 1.32, giro: 5},
  {q: quandoFala('universos', 'música') - 5, tela: 'tela2.png', giro: 8},
  {q: quandoFala('universos', 'cinema') - 5, tela: 'tela3.png', giro: -8, zoom: 1.04},
  {q: quandoFala('universos', 'games') - 5, tela: 'tela6.png', giro: 8, zoom: 1.06},
  {q: quandoFala('universos', 'livros') - 5, tela: 'tela7.png', giro: -8, zoom: 1.08},
  {q: quandoFala('universos', 'conversa') - 5, tela: 'sala-chat.png', giro: 6, zoom: 1.1},
  {q: inicioCena('disco'), tela: 'tela2.png', foco: [185, 190], zoom: 1.42, giro: -6, toques: [[quandoFala('disco', 'play') + 3, 302, 148]]},
  {q: quandoFala('disco', 'galera') - 3, tela: 'tela2.png', zoom: 0.96, giro: 4},
  {q: inicioCena('jogar'), tela: 'sala-lista.png', foco: [190, 230], zoom: 1.26, giro: 7, toques: [[J('junto') + 9, 77, 147]]},
  {q: J('abre') - 2, tela: 'tela8.png', zoom: 1.08, giro: -5, toques: [[J('vivo') - 1, 285, 681]]},
  {q: J('com') - 1, tela: 'sala-controles.png', foco: [195, 640], zoom: 1.3, giro: 6},
  {q: J('chama') - 4, tela: 'sala-palco.png', zoom: 1.02, giro: -6},
  {q: inicioCena('resenha'), tela: 'sala-chat.png', foco: [185, 330], zoom: 1.34, giro: 6},
  {q: inicioCena('saiu'), tela: 'tela3.png', foco: [195, 330], zoom: 1.22, giro: -7},
  {q: quandoFala('saiu', 'game') - 4, tela: 'tela6.png', foco: [195, 540], zoom: 1.22, giro: 7},
  {q: quandoFala('saiu', 'livro') - 4, tela: 'tela7.png', foco: [195, 400], zoom: 1.16, giro: -7},
  {q: inicioCena('comenta'), tela: 'tela3.png', zoom: 1, giro: 5},
  {q: inicioCena('post'), tela: 'demo', zoom: 1, giro: -7},
  {q: P.abre + 6, tela: 'demo', foco: [195, 290], zoom: 1.3, giro: 4},
  {q: P.publica + 8, tela: 'demo', foco: [195, 300], zoom: 1.18, giro: -5},
  {q: P.respostas[1], tela: 'demo', foco: [195, 330], zoom: 1.28, giro: 4},
  {q: inicioCena('controle'), tela: 'tela2.png', foco: [180, 230], zoom: 1.36, giro: -5, toques: [[quandoFala('controle', 'experiência'), 159, 42], [quandoFala('controle', 'você') + 4, 268, 42]]},
];
const SAI = inicioCena('vibe');

// Telas consecutivas iguais compartilham o mesmo slide.
const SLIDES = TOMADAS.reduce<{tela: string; q: number; toques: [number, number, number][]}[]>((l, t) => {
  if (l.at(-1)?.tela !== t.tela) l.push({tela: t.tela, q: t.q, toques: []});
  l.at(-1)!.toques.push(...(t.toques ?? []));
  return l;
}, []);

const alvo = (t: Tomada) => {
  const z = t.zoom ?? 1;
  const [fx, fy] = t.foco ?? [TELA_W / 2, TELA_H / 2];
  // Com foco, o ponto vai para (540, 860); sem foco, o aparelho fica na posição de repouso.
  return {
    z,
    x: t.foco ? -(fx - TELA_W / 2) * K * z * 0.8 : 0,
    y: t.foco ? 860 - (TOPO + (TELA_H * K) / 2) - (fy - TELA_H / 2) * K * z : 0,
    r: t.giro ?? 0,
  };
};

const useCamera = () => {
  const mola = useMola();
  let c = alvo(TOMADAS[0]);
  for (const t of TOMADAS.slice(1)) {
    const s = mola(t.q, 20, 120, 0.8);
    if (s === 0) break;
    const a = alvo(t);
    c = {z: c.z + (a.z - c.z) * s, x: c.x + (a.x - c.x) * s, y: c.y + (a.y - c.y) * s, r: c.r + (a.r - c.r) * s};
  }
  return c;
};

const CARDS: {entra: number; sai: number; y: number; h: number; no: ReactNode}[] = [
  {entra: quandoFala('disco', 'galera') - 2, sai: inicioCena('jogar'), y: 860, h: (ALTURA_DISCO * 780) / 358, no: <CardDisco largura={780} />},
  {entra: quandoFala('comenta', 'hora') - 8, sai: inicioCena('post'), y: 1130, h: (190 * 790) / 350, no: <CardComentar largura={790} toque={quandoFala('comenta', 'agora')} />},
];

/** Smartphone contínuo com câmera virtual, transições 3D, borrão de movimento e cards que saltam da tela. */
export const Aparelho = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const cam = useCamera();
  const entrada = mola(TOMADAS[0].q, 17, 90);
  const saida = mola(SAI, 22, 130);
  if (entrada === 0 || f > SAI + 28) return null;

  const pos = SLIDES.slice(1).map((s) => mola(s.q, 21, 150, 0.7));
  const antes = SLIDES.slice(1).filter((s) => f > s.q).length;
  const troca = pos.reduce((a, b) => a + b, 0);
  // Borrão horizontal proporcional à velocidade do slide atual.
  const p = antes ? pos[antes - 1] : 1;
  const borrao = p > 0.02 && p < 0.98 ? Math.sin(p * Math.PI) * 9 : 0;

  const cards = CARDS.map((c) => ({...c, s: mola(c.entra, 15, 130), fora: mola(c.sai, 22, 200)}));
  const destaque = Math.min(1, Math.max(...cards.map((c) => c.s * (1 - c.fora))));
  const apaga = Math.max(0.55 * destaque, 0.72 * mola(quandoFala('resenha', 'sem') - 6, 20) * (1 - mola(inicioCena('saiu'), 20)));

  return (
    <>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id="borrao" x="-10%" width="120%"><feGaussianBlur stdDeviation={`${borrao} 0`} /></filter>
      </svg>
      <AbsoluteFill style={{perspective: 1900, maskImage: 'linear-gradient(transparent 300px, #000 362px)'}}>
        <Telefone
          largura={W}
          style={{
            left: (LARGURA - W) / 2 - 12,
            top: TOPO,
            filter: `brightness(${1 - apaga})`,
            transform: `translate(${cam.x}px, ${cam.y + (1 - entrada) * 1500 + saida * 1700 + Math.sin(f / 22) * 7}px) rotateX(${(1 - entrada) * 30}deg) rotateY(${cam.r + Math.sin(f / 40) * 2}deg) scale(${cam.z * (1 + 0.012 * Math.sin(f / 50)) - 0.04 * destaque})`,
          }}
        >
          <div style={{position: 'absolute', width: TELA_W, height: TELA_H, filter: borrao > 0.3 ? 'url(#borrao)' : undefined}}>
            {SLIDES.map((s, i) => {
              const d = i - troca;
              if (d >= 1 || d <= -1) return null;
              return (
                <div key={i} style={{position: 'absolute', width: TELA_W, height: TELA_H, transform: `translateX(${(d < 0 ? d * 0.45 : d) * TELA_W}px)`, filter: d < 0 ? `brightness(${1 + d * 0.7})` : undefined}}>
                  {s.tela === 'demo' ? <DemoPost /> : <Tela arquivo={s.tela} />}
                  {s.toques.map(([q, x, y]) => <Toque key={q} q={q} x={x} y={y} />)}
                </div>
              );
            })}
          </div>
        </Telefone>
      </AbsoluteFill>
      {cards.map((c, i) =>
        c.s === 0 || f > c.sai + 14 ? null : (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: c.y - c.h / 2,
              display: 'flex',
              justifyContent: 'center',
              opacity: Math.min(1, c.s * 2.5) * (1 - rampa(c.fora, 0, 0.66)),
              transform: `perspective(1800px) translateY(${(1 - c.s) * 160 - c.fora * 120 + Math.sin(f / 19 + i) * 7}px) rotateX(${(1 - c.s) * -22}deg) rotateY(${Math.sin(f / 30 + i) * 3}deg) scale(${(0.66 + 0.34 * c.s) * (1 + Math.max(0, f - c.entra) * 0.0004)})`,
            }}
          >
            {c.no}
          </div>
        ),
      )}
    </>
  );
};
