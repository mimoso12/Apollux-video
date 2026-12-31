import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

export const LARGURA = 1080;
export const ALTURA = 1920;
export const FPS = 30;

// Safe zones do Instagram Reels (mínimos: topo 150, base 260, direita 120).
// A margem esquerda repete a direita para o conteúdo ficar centralizado.
export const SEGURA = {topo: 170, base: 280, lado: 120};

export const COR = {
  fundo: '#09090B',
  card: '#0B0B0D',
  borda: 'rgba(255,255,255,0.12)',
  lima: '#D4FF00',
  texto: '#FFFFFF',
  suave: '#A1A1AA',
};

export const TITULO = 'Space Grotesk';
export const CORPO = 'Plus Jakarta Sans';

loadFont({family: TITULO, url: staticFile('fonts/SpaceGrotesk.woff2'), weight: '300 700'});
loadFont({family: CORPO, url: staticFile('fonts/PlusJakartaSans.woff2'), weight: '200 800'});
