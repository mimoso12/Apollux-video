import narracao from './data/narracao.json';
import {FPS} from './tema';

export type Palavra = {texto: string; inicio: number; fim: number};
export type IdCena =
  | 'passado' | 'ruido'
  | 'marca' | 'vivo' | 'universos'
  | 'disco' | 'jogar' | 'resenha' | 'saiu' | 'comenta' | 'post' | 'resposta'
  | 'controle' | 'vibe'
  | 'comeco' | 'link';

const cenas = narracao.cenas as {id: IdCena; palavras: Palavra[]}[];

export const DURACAO = Math.round(narracao.duracao * FPS);
export const CENAS = cenas;

const cena = (id: IdCena) => {
  const c = cenas.find((x) => x.id === id);
  if (!c) throw new Error(`A frase "${id}" não está no roteiro`);
  return c;
};
const quadro = (s: number) => Math.round(s * FPS);

/** Quadro em que a frase entra: um pouco antes da fala, para a imagem chegar junto com a voz. */
export const inicioCena = (id: IdCena) => Math.max(0, quadro(cena(id).palavras[0].inicio) - 7);

/** Quadro em que uma palavra da frase começa a ser falada. */
export const quandoFala = (id: IdCena, trecho: string) => {
  const p = cena(id).palavras.find((x) => x.texto.toLowerCase().replace(/[,.:?!]+$/, '') === trecho);
  if (!p) throw new Error(`"${trecho}" não está na frase "${id}" do roteiro`);
  return quadro(p.inicio);
};
