import {Heart, Image as IconeImagem, MessageCircle, Repeat2, Send, Smile, Video, X} from 'lucide-react';
import {useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {Avatar, LETRAS, RESPOSTAS, TEMAS, TEXTO} from '../componentes/DemoPost';
import {Toque} from '../componentes/Toque';
import {COR, CORPO, TITULO} from '../tema';
import {DESK_H, DESK_W, Pagina} from './Moldura';
import {F} from './tempo';

const abre = F('postar', 'clica') + 12;
const digita = F('postar', 'escreve') - 4;
const fimDigita = F('postar', 'escolhe') - 2;
const abreTema = F('postar', 'escolhe') + 6;
const escolheTema = F('postar', 'tema') + 7;
const publica = F('postar', 'publica') + 9;
export const POST_YT = {abre, digita, fimDigita, abreTema, escolheTema, publica, respostas: RESPOSTAS.map((_, i) => publica + 30 + i * 18)};

const Compositor = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const s = mola(abre + 3, 18, 170);
  const vai = rampa(f, publica + 3, publica + 11);
  if (s === 0 || vai >= 1) return null;
  const n = Math.floor(rampa(f, digita, fimDigita, 0, LETRAS.length));
  const menu = mola(abreTema, 18, 240) * (1 - rampa(f, escolheTema + 2, escolheTema + 6));
  const tema = f >= escolheTema ? 3 : 0;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.76)', opacity: Math.min(1, s) * (1 - vai)}} />
      <div style={{position: 'absolute', left: 432, top: 54, width: 576, height: 331, boxSizing: 'border-box', borderRadius: 24, background: '#131316', border: '1px solid rgba(255,255,255,0.16)', boxShadow: '0 30px 70px rgba(0,0,0,0.7)', opacity: Math.min(1, s * 2) * (1 - vai), transform: `translateY(${(1 - s) * 180 - vai * 40}px) scale(${1 - 0.1 * vai})`}}>
        <div style={{position: 'absolute', left: 17, top: 22, fontFamily: TITULO, fontWeight: 700, fontSize: 16}}>Criar publicação</div>
        <X size={20} style={{position: 'absolute', right: 24, top: 22}} />
        <div style={{position: 'absolute', left: 17, top: 49, width: 542, height: 265, background: '#000'}}>
          <div style={{position: 'absolute', left: 0, top: 16}}><Avatar t={44} /></div>
          <div style={{position: 'absolute', left: 56, top: 24, width: 460, fontSize: 19, lineHeight: '29px', color: n ? '#fff' : '#71717A'}}>
            {n ? LETRAS.slice(0, n).join('') : 'O que está acontecendo no mundo pop, cinema ou debate?'}
            {n > 0 && f < publica && <span style={{display: 'inline-block', width: 2, height: 21, marginLeft: 2, verticalAlign: '-3px', background: COR.lima, opacity: n < LETRAS.length || f % 20 < 11 ? 1 : 0}} />}
          </div>
          <div style={{position: 'absolute', left: 52, top: 170, width: 160, height: 32, boxSizing: 'border-box', borderRadius: 16, border: `1px solid ${tema ? COR.lima : 'rgba(255,255,255,0.3)'}`, color: tema ? COR.lima : '#fff', padding: '0 14px', lineHeight: '30px', fontSize: 14, fontWeight: tema ? 700 : 400}}>
            {TEMAS[tema]}<span style={{position: 'absolute', right: 12}}>⌄</span>
          </div>
          <div style={{position: 'absolute', left: 52, right: 0, top: 213, height: 1, background: 'rgba(255,255,255,0.2)'}} />
          <div style={{position: 'absolute', left: 54, top: 233, display: 'flex', gap: 16}}><Smile size={19} /><IconeImagem size={19} /><Video size={19} /></div>
          <div style={{position: 'absolute', right: 210, top: 233, fontSize: 13, color: '#8B8B94'}}>{500 - n}</div>
          <div style={{position: 'absolute', right: 0, top: 224, width: 90, height: 37, borderRadius: 19, background: n ? '#fff' : '#71717A', color: '#000', fontWeight: 700, fontSize: 14, lineHeight: '37px', textAlign: 'center', transform: `scale(${f >= publica - 2 && f <= publica + 4 ? 0.93 : 1})`}}>Publicar</div>
          {menu > 0.01 && (
            <div style={{position: 'absolute', left: 52, top: 206, width: 196, padding: 6, boxSizing: 'border-box', borderRadius: 16, background: '#1C1C20', border: '1px solid rgba(255,255,255,0.18)', boxShadow: '0 20px 40px rgba(0,0,0,0.8)', opacity: Math.min(1, menu * 1.5), transform: `scaleY(${0.7 + 0.3 * menu})`, transformOrigin: '0 0'}}>
              {TEMAS.map((t, i) => {
                const m = i === 3 && f >= escolheTema - 3;
                return <div key={t} style={{height: 30, lineHeight: '30px', padding: '0 10px', borderRadius: 10, fontSize: 14, fontWeight: 600, background: m ? COR.lima : 'transparent', color: m ? '#09090B' : '#fff'}}>{t}</div>;
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

/** Simulação do post no layout desktop. Coordenadas da página real (1440x900). */
export const DemoPostDesk = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const entra = mola(publica + 9, 15, 150);
  const curtidas = Math.round(rampa(f, publica + 24, publica + 120, 0, 48));
  const pulso = 1 + 0.35 * Math.max(0, Math.sin(rampa(f, publica + 24, publica + 38) * Math.PI));
  const visiveis = POST_YT.respostas.filter((q) => f >= q).length;
  const altura = 150 + RESPOSTAS.reduce((h, _, i) => h + 54 * mola(POST_YT.respostas[i], 18, 200), 0);
  return (
    <div style={{position: 'absolute', width: DESK_W, height: DESK_H, overflow: 'hidden', background: '#000', color: '#fff', fontFamily: CORPO}}>
      <Pagina arquivo="desk-feed.jpg" />
      <div style={{position: 'absolute', left: 340, top: 350, width: 672, height: 550, overflow: 'hidden', background: '#030304'}}>
        <div style={{position: 'absolute', top: (altura + 14) * entra, width: 672, height: 550, overflow: 'hidden'}}>
          <Pagina arquivo="desk-feed.jpg" style={{left: -340, top: -350}} />
        </div>
        {entra > 0 && (
          <div style={{position: 'absolute', left: 5, top: 4, width: 662, height: altura, boxSizing: 'border-box', padding: '16px 18px', borderRadius: 24, overflow: 'hidden', background: '#0D0D10', border: `1.5px solid rgba(212,255,0,${rampa(f, publica + 40, publica + 90, 0.95, 0.4)})`, opacity: Math.min(1, entra * 1.6), transform: `scale(${0.88 + 0.12 * entra})`}}>
            <div style={{display: 'flex', gap: 12}}>
              <Avatar t={44} />
              <div style={{flex: 1}}>
                <div style={{fontSize: 16, fontWeight: 700}}>Você <span style={{color: '#8B8B94', fontWeight: 400}}>· agora</span>
                  <span style={{float: 'right', fontSize: 13, padding: '3px 12px', borderRadius: 99, color: COR.lima, border: '1px solid rgba(212,255,0,0.5)'}}>Games</span>
                </div>
                <div style={{fontSize: 19, lineHeight: '28px', marginTop: 5}}>{TEXTO}</div>
                <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 17, paddingRight: 60, fontSize: 15, color: '#A1A1AA'}}>
                  <span style={{display: 'flex', gap: 6, width: 46, color: visiveis ? '#fff' : undefined}}><MessageCircle size={19} />{visiveis || ''}</span>
                  <Repeat2 size={20} />
                  <span style={{display: 'flex', gap: 6, width: 50, color: '#FF2D87', fontWeight: 700}}><Heart size={19} fill={curtidas ? '#FF2D87' : 'none'} style={{transform: `scale(${pulso})`}} />{curtidas || ''}</span>
                  <Send size={18} />
                </div>
              </div>
            </div>
            {RESPOSTAS.map((r, i) => {
              const s = mola(POST_YT.respostas[i], 15, 200);
              return (
                <div key={r.nome} style={{position: 'absolute', left: 72, top: 146 + i * 54, display: 'flex', alignItems: 'center', gap: 12, opacity: Math.min(1, s * 1.5), transform: `translateX(${(1 - s) * 60}px)`}}>
                  <Avatar t={36} cor={r.cor} letra={r.nome[0]} />
                  <div style={{fontSize: 16, padding: '8px 16px', borderRadius: 16, background: '#1C1C20'}}><b>{r.nome}</b>&nbsp; {r.texto}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <Compositor />
      <Toque q={abre} x={213} y={781} />
      <Toque q={abreTema} x={600} y={289} />
      <Toque q={escolheTema} x={590} y={420} />
      <Toque q={publica} x={946} y={346} />
    </div>
  );
};
