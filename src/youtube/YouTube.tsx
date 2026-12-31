import {AbsoluteFill, Audio, interpolate, staticFile, useVideoConfig} from 'remotion';
import {Fundo} from '../componentes/Fundo';
import {Reacoes} from '../componentes/Reacoes';
import {Efeitos, type Evento} from '../componentes/Sons';
import {Abertura, CardsLaterais, DiscoAbre, Encerramento, Fusao, Revelacao, Trilha} from './Cenas';
import {POST_YT as P} from './DemoPostDesk';
import {Janela} from './Janela';
import {CAPITULOS, F, Q} from './tempo';
import {Capitulo, LegendaYT, TextosLaterais, TODOS_ITENS} from './Textos';

const EVENTOS: Evento[] = [
  ...Array.from({length: 8}, (_, i): Evento => [F('frio', 'algoritmo') - 4 + i * 10, 'pop', 0.07]),
  [F('horas', 'sem') - 4, 'impacto', 0.22],
  [F('cansou', 'cansou') - 4, 'impacto', 0.2],
  ...CAPITULOS.slice(1).map((c): Evento => [c.q - 14, 'whoosh-longo', 0.15]),
  [F('nasceu', 'apollux') - 4, 'brilho', 0.1],
  [Q('lugar') - 5, 'whoosh', 0.13],
  [Q('assunto') - 5, 'whoosh', 0.13],
  [F('assunto', 'vira') - 4, 'whoosh', 0.13],
  [F('assunto', 'assunto') - 3, 'impacto', 0.17],
  [Q('dentro') - 5, 'whoosh', 0.13],
  [F('abas', 'combina') + 4, 'clique', 0.2],
  [F('abas', 'segue'), 'clique', 0.2],
  [F('abas', 'acabou') + 2, 'clique', 0.2],
  [P.abre, 'clique', 0.24],
  ...Array.from({length: Math.floor((P.fimDigita - P.digita) / 3)}, (_, i): Evento => [P.digita + i * 3, 'clique', i % 2 ? 0.04 : 0.06]),
  [P.abreTema, 'clique', 0.17],
  [P.escolheTema, 'clique', 0.17],
  [P.publica, 'clique', 0.28],
  [P.publica + 10, 'brilho', 0.09],
  ...P.respostas.map((q): Evento => [q, 'pop', 0.13]),
  [Q('catalogo') - 5, 'whoosh', 0.13],
  ...['game', 'álbum', 'livro'].map((p): Evento => [F('catalogo', p) - 7, 'whoosh', 0.09]),
  [F('opiniao', 'algum') + 4, 'clique', 0.2],
  [F('opiniao', 'ela') - 6, 'clique', 0.22],
  [F('opiniao', 'direto') - 6, 'whoosh', 0.12],
  [Q('play') - 5, 'whoosh', 0.12],
  [F('play', 'play') + 3, 'clique', 0.24],
  [F('play', 'todo') - 4, 'pop', 0.13],
  [Q('fila') - 5, 'whoosh', 0.12],
  [F('fila', 'fila') + 3, 'clique', 0.2],
  [Q('trilha') - 5, 'whoosh', 0.12],
  [F('trilha', 'continua') + 2, 'whoosh-longo', 0.13],
  [Q('criar') - 5, 'whoosh', 0.12],
  [F('criar', 'segundos') + 4, 'clique', 0.24],
  [F('criar', 'sala') - 2, 'brilho', 0.08],
  [Q('jogar') - 5, 'whoosh', 0.12],
  [F('jogar', 'mundo'), 'clique', 0.2],
  [Q('ideia') - 5, 'whoosh', 0.12],
  [Q('marca') - 12, 'whoosh-longo', 0.16],
  [F('marca', 'apollux') - 4, 'impacto', 0.2],
  [F('acessa', 'apollux.com.br') - 5, 'pop', 0.14],
  [F('acessa', 'link') - 3, 'pop', 0.11],
  [F('acessa', 'cria'), 'clique', 0.22],
  [F('acessa', 'graça'), 'brilho', 0.12],
  ...TODOS_ITENS.map((q): Evento => [q, 'pop', 0.06]),
];

export const YouTube = () => {
  const {durationInFrames: fim} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Fundo y={50} />
      <Abertura />
      <Revelacao />
      <Fusao />
      <DiscoAbre />
      <Trilha />
      <Janela />
      <TextosLaterais />
      <CardsLaterais />
      <Reacoes de={F('palco', 'reação') - 6} ate={Q('jogar') - 4} x={1080} y={880} largura={420} />
      <Encerramento />
      <Capitulo fim={fim} />
      <LegendaYT />
      <Audio src={staticFile('narracao-youtube.mp3')} />
      <Audio
        src={staticFile('sfx/trilha.wav')}
        loop
        volume={(f) => interpolate(f, [0, 45, fim - 75, fim - 5], [0, 0.07, 0.07, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
      />
      <Efeitos eventos={EVENTOS} />
    </AbsoluteFill>
  );
};
