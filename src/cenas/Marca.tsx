import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Simbolo} from '../componentes/Icones';
import {COR, TITULO} from '../tema';
import {inicioCena, quandoFala} from '../tempo';

/** Revelação da logo: desenha no centro e sobe para abrir espaço ao telefone. */
export const Marca = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ini = inicioCena('apresentacao');
  const fim = inicioCena('disco');
  if (f < ini - 2 || f > fim + 12) return null;
  const traco = interpolate(f, [ini - 2, ini + 12], [0.05, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const nome = spring({frame: f - ini - 3, fps, config: {damping: 16, stiffness: 160, mass: 0.7}});
  const sobe = spring({frame: f - quandoFala('apresentacao', 'rede') + 4, fps, config: {damping: 19, stiffness: 100}});
  const fora = interpolate(f, [fim, fim + 9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: interpolate(sobe, [0, 1], [720, 170]),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 34,
        opacity: 1 - fora,
        transform: `translateY(${-50 * fora}px) scale(${interpolate(sobe, [0, 1], [1, 0.72])})`,
        fontFamily: TITULO,
        fontWeight: 700,
        fontSize: 168,
        lineHeight: 1,
        letterSpacing: '-0.05em',
        color: COR.texto,
      }}
    >
      <Simbolo altura={176} traco={traco} cor={COR.lima} />
      <span style={{opacity: nome, transform: `translateX(${(1 - nome) * -50}px)`, paddingBottom: 12}}>apollux</span>
    </div>
  );
};
