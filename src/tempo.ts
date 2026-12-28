import narracao from './data/narracao.json';
import {FPS} from './tema';

export type Palavra = {texto: string; inicio: number; fim: number};
export type IdCena = 'gancho' | 'apresentacao' | 'disco' | 'cinema' | 'salas' | 'cta';

const cenas = narracao.cenas as {id: IdCena; palavras: Palavra[]}[];

export const DURACAO = Math.round(narracao.duracao * FPS);
export const CENAS = cenas;

const cena = (id: IdCena) => cenas.find((c) => c.id === id)!;
const quadro = (s: number) => Math.round(s * FPS);

/** Quadro em que a cena entra: um pouco antes da fala, para a imagem chegar junto com a voz. */
export const inicioCena = (id: IdCena) =>
  id === 'gancho' ? 0 : quadro(cena(id).palavras[0].inicio) - 7;

/** Quadro em que uma palavra da cena começa a ser falada. */
export const quandoFala = (id: IdCena, trecho: string) => {
  const p = cena(id).palavras.find((x) => x.texto.toLowerCase().replace(/[,.:?!]+$/, '') === trecho);
  if (!p) throw new Error(`"${trecho}" não está na cena "${id}" do roteiro`);
  return quadro(p.inicio);
};
