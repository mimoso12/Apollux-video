import {Bell, Heart, type LucideIcon, Megaphone, Repeat2, TrendingUp, User} from 'lucide-react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {TELA_H, TELA_W, Telefone} from '../componentes/Telefone';
import {CORPO, LARGURA} from '../tema';
import {inicioCena, quandoFala} from '../tempo';

const RUIDO: {I: LucideIcon; t: string; x: number; y: number; r: number}[] = [
  {I: Megaphone, t: 'Patrocinado', x: 315, y: 470, r: -7},
  {I: TrendingUp, t: 'Sugerido pra você', x: 690, y: 610, r: 5},
  {I: Bell, t: '99+', x: 270, y: 760, r: 6},
  {I: Megaphone, t: 'Anúncio', x: 780, y: 860, r: -6},
  {I: Repeat2, t: 'De novo isso', x: 330, y: 1030, r: -4},
  {I: TrendingUp, t: 'Porque você viu', x: 690, y: 1160, r: 7},
  {I: Heart, t: '12 mil', x: 280, y: 1290, r: 5},
];

/** Um feed genérico e cinza que rola sem fim, o ruído toma conta e sobra uma pessoa só. */
export const Gancho = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  const fim = inicioCena('marca');
  const so = quandoFala('ruido', 'sozinho');
  const sozinho = mola(so - 4, 20, 110);
  const some = rampa(f, fim - 6, fim + 3);
  if (some >= 1) return null;
  // O feed trava ("pararam") e depois dispara com a palavra "rolando".
  const trava = quandoFala('passado', 'pararam');
  const rola = Math.min(f, trava) * 9 + Math.max(0, f - inicioCena('ruido')) * 11 + Math.max(0, f - quandoFala('ruido', 'rolando')) * 26;
  const parado = f > trava && f < inicioCena('ruido');
  const zoom = 1 + 0.16 * mola(trava, 18, 90) - 0.12 * mola(inicioCena('ruido'), 18, 90);

  return (
    <AbsoluteFill style={{opacity: 1 - some}}>
      <AbsoluteFill style={{perspective: 1800, opacity: 1 - 0.86 * sozinho, filter: 'saturate(0)'}}>
        <Telefone
          largura={580}
          style={{left: (LARGURA - 580) / 2 - 12, top: 210, transform: `rotateY(${-9 + f * 0.07}deg) rotateX(4deg) translateX(${parado ? Math.sin(f * 2.4) * 2.5 * (1 - rampa(f, trava, trava + 14)) : 0}px) scale(${zoom - 0.16 * sozinho})`}}
        >
          <div style={{position: 'absolute', width: TELA_W, height: TELA_H, background: '#1B1B1F'}}>
            {Array.from({length: 5}, (_, i) => {
              const y = ((((i * 330 - rola) % 1650) + 1650) % 1650) - 330;
              return (
                <div key={i} style={{position: 'absolute', left: 14, top: y, width: 362, height: 314, borderRadius: 16, background: '#313137'}}>
                  <div style={{position: 'absolute', left: 14, top: 14, width: 40, height: 40, borderRadius: 20, background: '#77777F'}} />
                  <div style={{position: 'absolute', left: 66, top: 19, width: 120 + (i % 3) * 30, height: 11, borderRadius: 6, background: '#77777F'}} />
                  <div style={{position: 'absolute', left: 66, top: 38, width: 76, height: 9, borderRadius: 5, background: '#55555C'}} />
                  <div style={{position: 'absolute', left: 14, top: 68, width: 334, height: 190, borderRadius: 12, background: `linear-gradient(135deg, #5C5C64, #3E3E45 ${40 + i * 10}%)`}} />
                  <div style={{position: 'absolute', left: 14, top: 274, width: 210, height: 11, borderRadius: 6, background: '#5C5C64'}} />
                </div>
              );
            })}
          </div>
        </Telefone>
      </AbsoluteFill>
      {RUIDO.map(({I, t, x, y, r}, i) => {
        const s = mola(quandoFala('ruido', 'muito') - 2 + i * 7, 11, 220, 0.6);
        return (
          <div key={t} style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 14, padding: '18px 30px', borderRadius: 24, whiteSpace: 'nowrap', background: '#2C2C31', border: '2px solid #4A4A50', color: '#D4D4D8', fontFamily: CORPO, fontWeight: 700, fontSize: 36, boxShadow: '0 20px 50px rgba(0,0,0,0.65)', opacity: Math.min(1, s * 2) * (1 - rampa(sozinho, 0, 0.6)), transform: `translate(-50%, ${sozinho * 500 + Math.sin(f / 9 + i) * 6}px) rotate(${r + sozinho * r * 5}deg) scale(${s})`}}>
            <I size={40} />
            {t}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: LARGURA / 2 - 115, top: 730, width: 230, height: 230, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#09090B', border: '5px solid #fff', color: '#fff', opacity: Math.min(1, sozinho * 1.5), transform: `scale(${mola(so - 2, 11, 200)})`}}>
        <User size={120} strokeWidth={1.7} />
      </div>
    </AbsoluteFill>
  );
};
