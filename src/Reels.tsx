import {AbsoluteFill} from 'remotion';
import {Chamada} from './cenas/Chamada';
import {Comunidade} from './cenas/Comunidade';
import {Gancho} from './cenas/Gancho';
import {Marca} from './cenas/Marca';
import {Leque} from './cenas/Leque';
import {UmSoApp} from './cenas/UmSoApp';
import {Aparelho} from './componentes/Aparelho';
import {Etiqueta, TituloCena} from './componentes/Etiqueta';
import {Fundo} from './componentes/Fundo';
import type {NomeIcone} from './componentes/Icones';
import {Legendas} from './componentes/Legendas';
import {Reacoes} from './componentes/Reacoes';
import {Sons} from './componentes/Sons';
import {type IdCena, inicioCena, quandoFala} from './tempo';

const U = (p: string) => quandoFala('universos', p) - 4;
const TITULOS: {icone: NomeIcone; texto: string; de: number; ate: number}[] = [
  {icone: 'musica', texto: 'Música', de: U('música'), ate: U('cinema') - 5},
  {icone: 'cinema', texto: 'Cinema', de: U('cinema'), ate: U('games') - 5},
  {icone: 'games', texto: 'Games', de: U('games'), ate: U('livros') - 5},
  {icone: 'livros', texto: 'Livros', de: U('livros'), ate: U('conversa') - 5},
  {icone: 'conversa', texto: 'Conversa', de: U('conversa'), ate: inicioCena('disco') - 2},
  ...(
    [
      ['disco', 'Disco Voador', 'disco', 'jogar'],
      ['aovivo', 'Salas ao vivo', 'jogar', 'saiu'],
      ['conversa', 'Comente na hora', 'saiu', 'post'],
      ['galera', 'Chame a galera', 'post', 'controle'],
      ['controle', 'Você no controle', 'controle', 'vibe'],
    ] as [NomeIcone, string, IdCena, IdCena][]
  ).map(([icone, texto, a, b]) => ({icone, texto, de: inicioCena(a) + 3, ate: inicioCena(b)})),
];

export const Reels = () => (
  <AbsoluteFill>
    <Fundo />
    <Gancho />
    <Aparelho />
    <Marca />
    <UmSoApp />
    <Comunidade />
    <Leque />
    <Chamada />
    {/* Escurece a base para a legenda ficar sempre legível sobre o telefone. */}
    <AbsoluteFill style={{background: 'linear-gradient(transparent 71%, rgba(9,9,11,0.94) 79%, #09090B 88%)'}} />

    {TITULOS.map((t) => (
      <TituloCena key={t.texto} icone={t.icone} texto={t.texto} quadro={t.de} saida={t.ate} />
    ))}

    <Etiqueta icone="fone" texto="Todo mundo junto" cheia x={690} y={1330} quadro={quandoFala('disco', 'junto') - 2} saida={inicioCena('jogar')} />
    <Etiqueta icone="games" texto="Jogar junto" cheia x={540} y={1290} quadro={quandoFala('jogar', 'jogar') - 2} saida={quandoFala('jogar', 'abre') - 6} />
    <Etiqueta icone="voz" texto="Voz" cheia x={370} y={1240} quadro={quandoFala('jogar', 'voz') - 2} saida={inicioCena('resenha') - 4} />
    <Etiqueta icone="video" texto="Vídeo" cheia x={690} y={1240} quadro={quandoFala('jogar', 'vídeo') - 2} saida={inicioCena('resenha') - 4} />
    <Etiqueta icone="conversa" texto="Fazer resenha" cheia x={540} y={1290} quadro={quandoFala('resenha', 'resenha') - 2} saida={quandoFala('resenha', 'sem') - 10} />

    <Reacoes de={inicioCena('resenha') + 8} ate={quandoFala('resenha', 'sem') - 10} />
    <Etiqueta icone="relogio" texto="Paradas no tempo" x={540} y={1290} quadro={quandoFala('passado', 'pararam')} saida={inicioCena('ruido')} />

    <Legendas />
    <Sons />
  </AbsoluteFill>
);
