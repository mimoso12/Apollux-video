import {Audio, Sequence, staticFile} from 'remotion';
import {inicioCena, quandoFala} from '../tempo';
import {MARCOS_POST as P} from './DemoPost';

export type Som = 'whoosh' | 'whoosh-longo' | 'clique' | 'pop' | 'impacto' | 'brilho';
export type Evento = [quadro: number, som: Som, volume: number];

const J = (p: string) => quandoFala('jogar', p);
const U = (p: string): Evento => [quandoFala('universos', p) - 6, 'whoosh', 0.11];

// Volumes baixos de propósito: a narração sempre fica na frente.
const EVENTOS: Evento[] = [
  [quandoFala('passado', 'pararam'), 'impacto', 0.2],
  ...[0, 1, 2, 3, 4, 5, 6].map((i): Evento => [quandoFala('ruido', 'muito') - 2 + i * 7, 'pop', 0.08]),
  [quandoFala('ruido', 'sozinho') - 3, 'impacto', 0.3],
  [inicioCena('marca') - 14, 'whoosh-longo', 0.2],
  [quandoFala('marca', 'apollux') - 3, 'brilho', 0.1],
  [quandoFala('marca', 'nova') - 3, 'impacto', 0.2],
  [inicioCena('vivo') - 5, 'whoosh', 0.17],
  U('música'), U('cinema'), U('games'), U('livros'), U('conversa'),
  [inicioCena('disco') - 5, 'whoosh', 0.15],
  [quandoFala('disco', 'play') + 3, 'clique', 0.25],
  [quandoFala('disco', 'galera') - 3, 'pop', 0.15],
  [inicioCena('jogar') - 5, 'whoosh', 0.15],
  [J('junto') + 9, 'clique', 0.25],
  [J('vivo') - 1, 'clique', 0.25],
  [J('voz') - 2, 'pop', 0.15],
  [J('vídeo') - 2, 'pop', 0.15],
  [inicioCena('resenha') - 5, 'whoosh', 0.15],
  [quandoFala('resenha', 'aplicativo') - 5, 'whoosh', 0.14],
  [quandoFala('resenha', 'aplicativo') + 5, 'impacto', 0.18],
  [inicioCena('saiu') - 5, 'whoosh', 0.15],
  [quandoFala('saiu', 'game') - 6, 'whoosh', 0.11],
  [quandoFala('saiu', 'livro') - 6, 'whoosh', 0.11],
  [quandoFala('comenta', 'hora') - 8, 'pop', 0.13],
  [quandoFala('comenta', 'agora'), 'clique', 0.25],
  [inicioCena('post') - 5, 'whoosh', 0.15],
  [P.abre, 'clique', 0.25],
  // Teclado: um clique bem baixo a cada 3 quadros enquanto o texto é digitado.
  ...Array.from({length: Math.floor((P.fimDigita - P.digita) / 3)}, (_, i): Evento => [P.digita + i * 3, 'clique', i % 2 ? 0.045 : 0.065]),
  [P.abreTema, 'clique', 0.18],
  [P.escolheTema, 'clique', 0.18],
  [P.publica, 'clique', 0.3],
  [P.publica + 8, 'whoosh', 0.17],
  [P.publica + 12, 'brilho', 0.1],
  ...P.respostas.map((q): Evento => [q, 'pop', 0.16]),
  [inicioCena('controle') - 5, 'whoosh', 0.15],
  [quandoFala('controle', 'experiência'), 'clique', 0.2],
  [quandoFala('controle', 'você') + 4, 'clique', 0.2],
  [inicioCena('vibe') - 5, 'whoosh-longo', 0.15],
  ...[0, 1, 2, 3, 4, 5].map((i): Evento => [quandoFala('vibe', 'quer') - 8 + i * 6, 'pop', 0.09]),
  [quandoFala('vibe', 'vibe') - 2, 'brilho', 0.11],
  [inicioCena('comeco') - 12, 'whoosh-longo', 0.18],
  [inicioCena('comeco') + 5, 'impacto', 0.22],
  [quandoFala('comeco', 'entra') - 4, 'whoosh', 0.13],
  [inicioCena('link') - 6, 'whoosh-longo', 0.16],
  [quandoFala('link', 'apollux.com.br') - 5, 'pop', 0.16],
  [quandoFala('link', 'link') - 8, 'clique', 0.25],
  [quandoFala('link', 'link') - 2, 'pop', 0.14],
  [quandoFala('link', 'bio') + 9, 'brilho', 0.12],
];

export const Efeitos = ({eventos}: {eventos: Evento[]}) => (
  <>
    {eventos.map(([quadro, som, volume], i) => (
      <Sequence key={i} from={quadro} durationInFrames={30} name={`sfx: ${som}`} layout="none">
        <Audio src={staticFile(`sfx/${som}.wav`)} volume={volume} />
      </Sequence>
    ))}
  </>
);

export const Sons = () => (
  <>
    <Audio src={staticFile('narracao.mp3')} />
    <Efeitos eventos={EVENTOS} />
  </>
);
