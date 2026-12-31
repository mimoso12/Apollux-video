import type {CSSProperties, ReactNode} from 'react';
import {Img, staticFile} from 'remotion';

export const TELA_W = 390;
export const TELA_H = 844;

/** Moldura de smartphone. `children` usa as coordenadas CSS do site (390x844). */
export const Telefone = ({largura, children, style}: {largura: number; children: ReactNode; style?: CSSProperties}) => {
  const k = largura / TELA_W;
  const borda = 12;
  const raio = 54 * k;
  return (
    <div
      style={{
        position: 'absolute',
        width: largura + 2 * borda,
        height: TELA_H * k + 2 * borda,
        borderRadius: raio + borda,
        padding: borda,
        background: 'linear-gradient(145deg, #55555c, #1b1b1f 28%, #101013 65%, #3d3d44)',
        boxShadow: '0 60px 120px rgba(0,0,0,0.75), 0 0 90px rgba(212,255,0,0.1), inset 0 0 0 2px rgba(255,255,255,0.14)',
        ...style,
      }}
    >
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: raio, overflow: 'hidden', background: '#000'}}>
        <div style={{position: 'absolute', width: TELA_W, height: TELA_H, transform: `scale(${k})`, transformOrigin: '0 0'}}>
          {children}
        </div>
      </div>
    </div>
  );
};

export const Tela = ({arquivo, style}: {arquivo: string; style?: CSSProperties}) => (
  <Img src={staticFile(arquivo)} style={{position: 'absolute', width: TELA_W, height: TELA_H, ...style}} />
);
