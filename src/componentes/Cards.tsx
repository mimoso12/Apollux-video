import {Img, random, staticFile, useCurrentFrame} from 'remotion';
import {COR} from '../tema';

const CARD_W = 358;

const Card = ({arquivo, altura, largura, children}: {arquivo: string; altura: number; largura: number; children?: React.ReactNode}) => {
  const k = largura / CARD_W;
  return (
    <div style={{width: largura, height: altura * k, borderRadius: 28 * k, overflow: 'hidden', background: COR.card, boxShadow: '0 50px 110px rgba(0,0,0,0.85), 0 0 80px rgba(212,255,0,0.14)'}}>
      <div style={{position: 'relative', width: CARD_W, height: altura, transform: `scale(${k})`, transformOrigin: '0 0'}}>
        <Img src={staticFile(arquivo)} style={{position: 'absolute', width: CARD_W, height: altura}} />
        {children}
      </div>
    </div>
  );
};

export const ALTURA_DISCO = 458;
export const ALTURA_SALAS = 261;

/** Captura real do Disco Voador com o vinil girando e o equalizador vivo por cima. */
export const CardDisco = ({largura}: {largura: number}) => {
  const f = useCurrentFrame();
  return (
    <Card arquivo="card-disco.png" altura={ALTURA_DISCO} largura={largura}>
      <div
        style={{
          position: 'absolute',
          left: 188 - 110,
          top: 174.5 - 110,
          width: 220,
          height: 220,
          borderRadius: '50%',
          transform: `rotate(${f * 5}deg)`,
          background:
            'conic-gradient(transparent 0 8%, rgba(255,255,255,0.13) 14%, transparent 21% 55%, rgba(255,255,255,0.1) 63%, transparent 71%)',
          maskImage: 'radial-gradient(circle, transparent 38px, #000 39px)',
        }}
      />
      <div style={{position: 'absolute', left: 14, top: 322, width: 330, height: 36, background: COR.card}} />
      {Array.from({length: 12}, (_, i) => {
        const v = Math.abs(Math.sin(f / (3.2 + random(`v${i}`) * 3) + random(`f${i}`) * 9));
        const h = 7 + v * (14 + random(`a${i}`) * 22);
        return (
          <div
            key={i}
            style={{position: 'absolute', left: 21 + i * 26.7, top: 353 - h, width: 22, height: h, borderRadius: Math.min(9, h / 2), background: i % 2 ? '#F5F5F0' : COR.lima}}
          />
        );
      })}
    </Card>
  );
};

export const CardSalas = ({largura}: {largura: number}) => {
  const f = useCurrentFrame();
  const p = (f % 24) / 24;
  return (
    <Card arquivo="card-salas.png" altura={ALTURA_SALAS} largura={largura}>
      <div
        style={{position: 'absolute', left: 257 - 5, top: 37.5 - 5, width: 10, height: 10, borderRadius: '50%', border: `1.500px solid ${COR.lima}`, opacity: 1 - p, transform: `scale(${0.8 + p * 1.6})`}}
      />
    </Card>
  );
};

/** Recorte da tela "Comentar no Feed" com o toque no botão. */
export const CardComentar = ({largura, toque}: {largura: number; toque: number}) => {
  const f = useCurrentFrame();
  const [x, y, w, h] = [20, 572, 350, 190];
  const k = largura / w;
  const p = Math.max(0, Math.min(1, (f - toque) / 14));
  const aperto = p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0;
  return (
    <div style={{width: largura, height: h * k, borderRadius: 26 * k, overflow: 'hidden', background: '#131316', border: `2px solid ${COR.borda}`, boxShadow: '0 50px 110px rgba(0,0,0,0.9), 0 0 80px rgba(212,255,0,0.16)'}}>
      <div style={{position: 'relative', width: w, height: h, transform: `scale(${k})`, transformOrigin: '0 0'}}>
        <Img src={staticFile('tela4.png')} style={{position: 'absolute', left: -x, top: -y, width: 390, height: 844}} />
        <div style={{position: 'absolute', left: 16, top: 137, width: 318, height: 44, borderRadius: 22, background: COR.lima, mixBlendMode: 'multiply', opacity: p}} />
        <div
          style={{position: 'absolute', left: 175 - 34, top: 159 - 34, width: 68, height: 68, borderRadius: '50%', background: 'rgba(9,9,11,0.35)', opacity: aperto, transform: `scale(${0.4 + p * 1.2})`}}
        />
      </div>
    </div>
  );
};
