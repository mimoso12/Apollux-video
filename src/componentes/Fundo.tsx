import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COR} from '../tema';

/** Preto profundo + grade tecnológica sutil + brilho radial neon pulsante. */
export const Fundo = ({y = 46, forca = 1}: {y?: number; forca?: number}) => {
  const f = useCurrentFrame();
  const pulso = (0.75 + 0.25 * Math.sin(f / 14)) * forca;
  const passo = 90;
  const desl = (f * 0.5) % passo;
  const mascara = `radial-gradient(ellipse 75% 60% at 50% ${y}%, #000 10%, transparent 100%)`;
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.055) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.055) 2px, transparent 2px)`,
          backgroundSize: `${passo}px ${passo}px`,
          backgroundPosition: `0 ${desl}px`,
          maskImage: mascara,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: pulso,
          background: `radial-gradient(circle ${680 + 40 * Math.sin(f / 14)}px at 50% ${y}%, rgba(212,255,0,0.17), rgba(212,255,0,0.06) 45%, transparent 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
