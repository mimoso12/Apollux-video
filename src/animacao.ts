import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/** Devolve uma função de mola: mola(quadro) vai de 0 a 1 a partir daquele quadro. */
export const useMola = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (quadro: number, damping = 16, stiffness = 140, mass = 0.8) =>
    spring({frame: f - quadro, fps, config: {damping, stiffness, mass}});
};

/** Interpolação linear travada nas pontas. */
export const rampa = (f: number, de: number, ate: number, a = 0, b = 1) =>
  interpolate(f, [de, ate], [a, b], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
