import narracao from '../data/narracao-youtube.json';
import {criarTempo} from '../tempo';

export type IdYT =
  | 'repara' | 'frio' | 'horas' | 'cansou'
  | 'nasceu' | 'lugar' | 'assunto' | 'dentro'
  | 'abas' | 'postar' | 'pronto' | 'catalogo' | 'opiniao'
  | 'conhece' | 'play' | 'fila' | 'trilha'
  | 'acontece' | 'criar' | 'palco' | 'jogar' | 'ideia'
  | 'regras' | 'menores' | 'marca' | 'acessa';

export const {duracao: DURACAO_YT, cenas: CENAS_YT, inicioCena: Q, quandoFala: F} = criarTempo<IdYT>(narracao);

/** Capítulos com o quadro em que cada um começa. */
export const CAPITULOS = narracao.capitulos.map((c) => ({
  titulo: c.titulo,
  q: Q(CENAS_YT.find((x) => x.bloco === c.id)!.id),
}));
