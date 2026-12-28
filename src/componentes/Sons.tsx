import {Audio, Sequence, staticFile} from 'remotion';
import {inicioCena, quandoFala} from '../tempo';

type Som = 'whoosh' | 'whoosh-longo' | 'clique' | 'pop' | 'impacto' | 'brilho';

// Volumes baixos de propósito: a narração sempre fica na frente.
const EVENTOS: [quadro: number, som: Som, volume: number][] = [
  ...(['cinema', 'música', 'games', 'livros'] as const).map(
    (p): [number, Som, number] => [quandoFala('gancho', p) - 2, 'pop', 0.16],
  ),
  [quandoFala('gancho', 'sozinho') - 1, 'impacto', 0.32],
  [inicioCena('apresentacao') - 12, 'whoosh-longo', 0.2],
  [inicioCena('apresentacao') + 4, 'brilho', 0.1],
  [quandoFala('apresentacao', 'rede') - 6, 'whoosh', 0.18],
  [inicioCena('disco') - 5, 'whoosh', 0.18],
  [inicioCena('disco') + 10, 'clique', 0.2],
  [quandoFala('disco', 'junto') - 2, 'pop', 0.15],
  [inicioCena('cinema') - 5, 'whoosh', 0.18],
  [quandoFala('cinema', 'quem') - 4, 'pop', 0.13],
  [quandoFala('cinema', 'agora') - 2, 'clique', 0.25],
  [inicioCena('salas') - 5, 'whoosh', 0.18],
  [quandoFala('salas', 'voz') - 2, 'pop', 0.15],
  [quandoFala('salas', 'vídeo') - 2, 'pop', 0.15],
  [inicioCena('cta') - 10, 'whoosh-longo', 0.2],
  [inicioCena('cta') + 6, 'impacto', 0.22],
  [quandoFala('cta', 'link') - 2, 'pop', 0.14],
  [quandoFala('cta', 'crie') - 2, 'clique', 0.25],
  [quandoFala('cta', 'agora') + 6, 'brilho', 0.13],
];

export const Sons = () => (
  <>
    <Audio src={staticFile('narracao.mp3')} />
    {EVENTOS.map(([quadro, som, volume], i) => (
      <Sequence key={i} from={quadro} durationInFrames={30} name={`sfx: ${som}`} layout="none">
        <Audio src={staticFile(`sfx/${som}.wav`)} volume={volume} />
      </Sequence>
    ))}
  </>
);
