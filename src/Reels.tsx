import {AbsoluteFill, Sequence} from 'remotion';
import {Chamada} from './cenas/Chamada';
import {Gancho} from './cenas/Gancho';
import {Marca} from './cenas/Marca';
import {Aparelho} from './componentes/Aparelho';
import {Etiqueta, TituloCena} from './componentes/Etiqueta';
import {Fundo} from './componentes/Fundo';
import {Legendas} from './componentes/Legendas';
import {Sons} from './componentes/Sons';
import {inicioCena, quandoFala} from './tempo';

const T = {disco: inicioCena('disco'), cinema: inicioCena('cinema'), salas: inicioCena('salas'), cta: inicioCena('cta')};

export const Reels = () => (
  <AbsoluteFill>
    <Fundo />
    <Gancho />
    <Marca />
    <Aparelho />
    {/* Escurece a base para a legenda ficar sempre legível sobre o telefone. */}
    <AbsoluteFill style={{background: 'linear-gradient(transparent 71%, rgba(9,9,11,0.94) 79%, #09090B 88%)'}} />

    <TituloCena icone="disco" texto="Disco Voador" quadro={T.disco + 3} saida={T.cinema} />
    <TituloCena icone="cinema" texto="Filmes e séries" quadro={T.cinema + 3} saida={T.salas} />
    <TituloCena icone="aovivo" texto="Salas ao vivo" quadro={T.salas + 3} saida={T.cta} />

    <Sequence durationInFrames={T.cinema} layout="none">
      <Etiqueta icone="fone" texto="Todo mundo junto" cheia x={700} y={1330} quadro={quandoFala('disco', 'junto') - 2} />
    </Sequence>
    <Sequence durationInFrames={T.cta} layout="none">
      <Etiqueta icone="voz" texto="Voz" cheia x={370} y={1220} quadro={quandoFala('salas', 'voz') - 2} />
      <Etiqueta icone="video" texto="Vídeo" cheia x={690} y={1220} quadro={quandoFala('salas', 'vídeo') - 2} />
    </Sequence>

    <Chamada />
    <Legendas />
    <Sons />
  </AbsoluteFill>
);
