import narracao from './data/narracao.json';
import {FPS} from './tema';

export type Palavra = {texto: string; inicio: number; fim: number};
export type IdCena =
  | 'passado' | 'ruido'
  | 'marca' | 'vivo' | 'universos'
  | 'disco' | 'jogar' | 'resenha' | 'saiu' | 'comenta' | 'post' | 'resposta'
  | 'controle' | 'vibe'
  | 'comeco' | 'link';

type Frase<Id extends string> = {id: Id; bloco: string; palavras: Palavra[]};

/** Converte os tempos da narração em quadros. Cada vídeo tem o seu. */
export const criarTempo = <Id extends string>(dados: {duracao: number; cenas: unknown}) => {
  const cenas = dados.cenas as Frase<Id>[];
  const quadro = (s: number) => Math.round(s * FPS);
  const cena = (id: Id) => {
    const c = cenas.find((x) => x.id === id);
    if (!c) throw new Error(`A frase "${id}" não está no roteiro`);
    return c;
  };
  return {
    duracao: quadro(dados.duracao),
    cenas,
    /** Quadro em que a frase entra: um pouco antes da fala, para a imagem chegar junto com a voz. */
    inicioCena: (id: Id) => Math.max(0, quadro(cena(id).palavras[0].inicio) - 7),
    /** Quadro em que uma palavra da frase começa a ser falada. */
    quandoFala: (id: Id, trecho: string) => {
      const p = cena(id).palavras.find((x) => x.texto.toLowerCase().replace(/[,.:?!]+$/, '') === trecho);
      if (!p) throw new Error(`"${trecho}" não está na frase "${id}" do roteiro`);
      return quadro(p.inicio);
    },
  };
};

const reels = criarTempo<IdCena>(narracao);
export const DURACAO = reels.duracao;
export const CENAS = reels.cenas;
export const {inicioCena, quandoFala} = reels;
