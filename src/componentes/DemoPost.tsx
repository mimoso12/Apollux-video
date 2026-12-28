import {Heart, Image as IconeImagem, Repeat2, Send, Smile, User, Video, X} from 'lucide-react';
import {useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {COR, CORPO, TITULO} from '../tema';
import {quandoFala} from '../tempo';
import {Tela, TELA_H, TELA_W} from './Telefone';
import {Toque} from './Toque';

export const TEXTO = 'Alguém on pra jogar ou fazer resenha hoje? 🎮🔥';
export const LETRAS = [...new Intl.Segmenter('pt-BR', {granularity: 'grapheme'}).segment(TEXTO)].map((s) => s.segment);
export const TEMAS = ['Geral', '🎬 Cinema & Séries', '🎵 Música', '🎮 Games', '📚 Livros'];
export const RESPOSTAS = [
  {nome: 'Bia', texto: 'Tô on! Bora 🔥', cor: '#7C5CFF'},
  {nome: 'Léo', texto: 'Abre a sala que eu entro 🎮', cor: '#1D9BF0'},
  {nome: 'Duda', texto: 'Partiu resenha 😂', cor: '#FF5C8A'},
];

// Marcos da ação, todos amarrados às palavras da narração.
const abre = quandoFala('post', 'quer') + 12;
const digita = abre + 10;
const fimDigita = quandoFala('post', 'escolhe');
const abreTema = quandoFala('post', 'escolhe') + 5;
const escolheTema = quandoFala('post', 'tema') + 6;
const publica = quandoFala('post', 'publica') + 8;

export const MARCOS_POST = {abre, digita, fimDigita, abreTema, escolheTema, publica, respostas: RESPOSTAS.map((_, i) => publica + 24 + i * 15)};

export const Avatar = ({t, cor = COR.lima, letra}: {t: number; cor?: string; letra?: string}) => (
  <div style={{width: t, height: t, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: letra ? cor : '#1C1C20', border: letra ? 'none' : `2px solid ${cor}`, color: letra ? '#fff' : cor, fontWeight: 700, fontSize: t * 0.45, boxSizing: 'border-box'}}>
    {letra ?? <User size={t * 0.55} />}
  </div>
);

const Compositor = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const s = mola(abre + 3, 18, 170);
  const vai = rampa(f, publica + 3, publica + 11);
  const n = Math.floor(rampa(f, digita, fimDigita, 0, LETRAS.length));
  const menu = mola(abreTema, 18, 240) * (1 - rampa(f, escolheTema + 2, escolheTema + 6));
  const tema = f >= escolheTema ? 3 : 0;
  const aperto = f >= publica - 2 && f <= publica + 4 ? 0.93 : 1;
  if (s === 0 || vai >= 1) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.78)', opacity: Math.min(1, s) * (1 - vai)}} />
      <div style={{position: 'absolute', left: 8, top: 100, width: 374, height: 324, borderRadius: 24, boxSizing: 'border-box', background: '#131316', border: '1px solid rgba(255,255,255,0.14)', opacity: Math.min(1, s * 2) * (1 - vai), transform: `translateY(${(1 - s) * 260 - vai * 60}px) scale(${1 - 0.12 * vai})`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: 15, top: 20, fontFamily: TITULO, fontWeight: 700, fontSize: 15}}>Criar publicação</div>
        <X size={19} style={{position: 'absolute', right: 20, top: 20}} />
        <div style={{position: 'absolute', left: 15, top: 48, width: 344, height: 262, background: '#000', borderRadius: 6}}>
          <div style={{position: 'absolute', left: 2, top: 14}}><Avatar t={40} /></div>
          <div style={{position: 'absolute', left: 52, top: 19, width: 280, fontSize: 17, lineHeight: '26px', color: n ? '#fff' : '#71717A'}}>
            {n ? LETRAS.slice(0, n).join('') : 'O que está acontecendo no mundo pop, cinema ou debate?'}
            {n > 0 && f < publica && <span style={{display: 'inline-block', width: 2, height: 19, marginLeft: 2, verticalAlign: '-3px', background: COR.lima, opacity: n < LETRAS.length || f % 20 < 11 ? 1 : 0}} />}
          </div>
          <div style={{position: 'absolute', left: 48, top: 166, width: 152, height: 32, boxSizing: 'border-box', borderRadius: 16, border: `1px solid ${tema ? COR.lima : 'rgba(255,255,255,0.3)'}`, color: tema ? COR.lima : '#fff', padding: '0 14px', lineHeight: '30px', fontSize: 13, fontWeight: tema ? 700 : 400}}>
            {TEMAS[tema]}
            <span style={{position: 'absolute', right: 12}}>⌄</span>
          </div>
          <div style={{position: 'absolute', left: 48, right: 0, top: 210, height: 1, background: 'rgba(255,255,255,0.2)'}} />
          <div style={{position: 'absolute', left: 48, top: 229, display: 'flex', gap: 12}}><Smile size={17} /><IconeImagem size={17} /><Video size={17} /></div>
          <div style={{position: 'absolute', right: 86, top: 230, fontSize: 12, color: '#71717A'}}>{500 - n}</div>
          <div style={{position: 'absolute', right: 0, top: 220, width: 76, height: 36, borderRadius: 18, background: n ? '#fff' : '#71717A', color: '#000', fontWeight: 700, fontSize: 13, lineHeight: '36px', textAlign: 'center', transform: `scale(${aperto})`}}>Publicar</div>
          {menu > 0.01 && (
            <div style={{position: 'absolute', left: 48, top: 203, width: 182, padding: 6, boxSizing: 'border-box', borderRadius: 16, background: '#1C1C20', border: '1px solid rgba(255,255,255,0.18)', boxShadow: '0 20px 40px rgba(0,0,0,0.8)', opacity: Math.min(1, menu * 1.5), transform: `scaleY(${0.7 + 0.3 * menu})`, transformOrigin: '0 0'}}>
              {TEMAS.map((t, i) => {
                const marcado = i === 3 && f >= escolheTema - 3;
                return <div key={t} style={{height: 30, lineHeight: '30px', padding: '0 10px', borderRadius: 10, fontSize: 13, fontWeight: 600, background: marcado ? COR.lima : 'transparent', color: marcado ? '#09090B' : '#fff'}}>{t}</div>;
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

/** Simulação do fluxo real de publicação: tocar em criar, digitar, escolher tema, publicar, receber respostas. */
export const DemoPost = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const entra = mola(publica + 9, 15, 150);
  const curtidas = Math.round(rampa(f, publica + 20, publica + 95, 0, 48));
  const pulso = 1 + 0.35 * Math.max(0, Math.sin(rampa(f, publica + 20, publica + 34) * Math.PI));
  const visiveis = MARCOS_POST.respostas.filter((q) => f >= q).length;
  const alturaPost = 158 + RESPOSTAS.reduce((h, _, i) => h + 50 * mola(MARCOS_POST.respostas[i], 18, 200), 0);
  const TOPO = 340;
  // Depois de publicar, o feed rola para o post novo ficar no centro.
  const rola = 235 * mola(publica + 9, 20, 110);
  return (
    <div style={{position: 'absolute', width: TELA_W, height: TELA_H, overflow: 'hidden', background: '#000', color: '#fff', fontFamily: CORPO}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-rola}px)`}}>
        <div style={{position: 'absolute', width: TELA_W, height: TOPO, overflow: 'hidden'}}><Tela arquivo="tela2.png" /></div>
        <div style={{position: 'absolute', top: TOPO + (alturaPost + 14) * entra, width: TELA_W, height: 425, overflow: 'hidden'}}><Tela arquivo="tela2.png" style={{top: -TOPO}} /></div>
        {entra > 0 && (
          <div style={{position: 'absolute', left: 12, top: TOPO + 4, width: 366, height: alturaPost, boxSizing: 'border-box', padding: 14, borderRadius: 24, overflow: 'hidden', background: '#0D0D10', border: `1.5px solid rgba(212,255,0,${rampa(f, publica + 40, publica + 80, 0.9, 0.35)})`, boxShadow: `0 0 40px rgba(212,255,0,${rampa(f, publica + 12, publica + 60, 0.35, 0.08)})`, opacity: Math.min(1, entra * 1.6), transform: `scale(${0.86 + 0.14 * entra})`}}>
            <div style={{display: 'flex', gap: 10}}>
              <Avatar t={40} />
              <div style={{flex: 1}}>
                <div style={{fontSize: 14, fontWeight: 700}}>Você <span style={{color: '#8B8B94', fontWeight: 400}}>· agora</span>
                  <span style={{float: 'right', fontSize: 11, padding: '3px 10px', borderRadius: 99, color: COR.lima, border: '1px solid rgba(212,255,0,0.5)'}}>Games</span>
                </div>
                <div style={{fontSize: 16, lineHeight: '24px', marginTop: 5}}>{TEXTO}</div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 13, paddingRight: 8, fontSize: 13, color: '#A1A1AA'}}>
                  <span style={{display: 'flex', gap: 5, width: 40, color: visiveis ? '#fff' : undefined}}><span style={{fontSize: 14}}>💬</span>{visiveis || ''}</span>
                  <Repeat2 size={18} />
                  <span style={{display: 'flex', alignItems: 'center', gap: 5, width: 46, color: '#FF2D87', fontWeight: 700}}>
                    <Heart size={18} fill={curtidas ? '#FF2D87' : 'none'} style={{transform: `scale(${pulso})`}} />{curtidas || ''}
                  </span>
                  <Send size={17} />
                </div>
              </div>
            </div>
            {RESPOSTAS.map((r, i) => {
              const s = mola(MARCOS_POST.respostas[i], 15, 200);
              return (
                <div key={r.nome} style={{position: 'absolute', left: 14, right: 14, top: 152 + i * 50, display: 'flex', alignItems: 'center', gap: 10, opacity: Math.min(1, s * 1.5), transform: `translateX(${(1 - s) * 50}px)`}}>
                  <Avatar t={32} cor={r.cor} letra={r.nome[0]} />
                  <div style={{fontSize: 13.5, padding: '7px 13px', borderRadius: 15, background: '#1C1C20'}}><b>{r.nome}</b>&nbsp; {r.texto}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* Barra de navegação fixa, recortada da captura real. */}
      <div style={{position: 'absolute', left: 14, top: 770, width: 362, height: 60, borderRadius: 30, overflow: 'hidden', boxShadow: '0 -20px 40px 20px rgba(0,0,0,0.7)'}}>
        <Tela arquivo="tela2.png" style={{left: -14, top: -770}} />
      </div>
      <Compositor />
      <Toque q={abre} x={280} y={800} />
      <Toque q={abreTema} x={160} y={332} />
      <Toque q={escolheTema} x={150} y={463} />
      <Toque q={publica} x={330} y={387} />
    </div>
  );
};
