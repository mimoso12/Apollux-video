import {Lock} from 'lucide-react';
import type {CSSProperties, ReactNode} from 'react';
import {Img, staticFile} from 'remotion';
import {CORPO} from '../tema';

export const DESK_W = 1440;
export const DESK_H = 900;
export const BARRA = 46;

/** Janela de navegador. `children` ocupa a área útil, em pixels do vídeo. */
export const Moldura = ({largura, children, style}: {largura: number; children: ReactNode; style?: CSSProperties}) => (
  <div style={{position: 'absolute', width: largura, height: (largura * DESK_H) / DESK_W + BARRA, borderRadius: 20, overflow: 'hidden', background: '#000', border: '1.5px solid rgba(255,255,255,0.16)', boxSizing: 'border-box', boxShadow: '0 50px 110px rgba(0,0,0,0.75), 0 0 100px rgba(212,255,0,0.09)', ...style}}>
    <div style={{position: 'relative', height: BARRA, background: 'linear-gradient(#232327, #1A1A1D)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 20, display: 'flex', gap: 10}}>
        {['#52525B', '#52525B', '#D4FF00'].map((c, i) => <div key={i} style={{width: 13, height: 13, borderRadius: 7, background: c}} />)}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '5px 60px', borderRadius: 10, background: '#0D0D0F', color: '#D4D4D8', fontFamily: CORPO, fontWeight: 500, fontSize: 16}}>
        <Lock size={13} color="#A1A1AA" /> apollux.com.br
      </div>
    </div>
    <div style={{position: 'relative', height: (largura * DESK_H) / DESK_W, overflow: 'hidden'}}>{children}</div>
  </div>
);

export const Pagina = ({arquivo, style}: {arquivo: string; style?: CSSProperties}) => (
  <Img src={staticFile(arquivo)} style={{position: 'absolute', width: DESK_W, height: DESK_H, ...style}} />
);
