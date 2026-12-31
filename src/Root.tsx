import {Composition, Still} from 'remotion';
import {Capa} from './Capa';
import {Reels} from './Reels';
import {ALTURA, FPS, LARGURA} from './tema';
import {DURACAO} from './tempo';
import {DURACAO_YT} from './youtube/tempo';
import {AnoDoCinema} from './posts/AnoDoCinema';
import {AnoNovo, FelizAnoNovo, TOTAL} from './posts/AnoNovo';
import {Banner, BANNER} from './youtube/Banner';
import {QUADROS_THUMB, Thumbnail} from './youtube/Thumbnail';
import {YouTube} from './youtube/YouTube';

export const Root = () => (
  <>
    <Composition
      id="ApolluxReels"
      component={Reels}
      durationInFrames={DURACAO}
      fps={FPS}
      width={LARGURA}
      height={ALTURA}
    />
    <Still id="Capa" component={Capa} width={LARGURA} height={ALTURA} />
    <Composition
      id="ApolluxYouTube"
      component={YouTube}
      durationInFrames={DURACAO_YT}
      fps={FPS}
      width={1920}
      height={1080}
    />
    {/* É uma imagem; tem duração só para poder congelar um quadro da demonstração do post. */}
    <Composition id="ThumbnailYouTube" component={Thumbnail} durationInFrames={QUADROS_THUMB} fps={FPS} width={1920} height={1080} />
    <Composition id="BannerYouTube" component={Banner} durationInFrames={QUADROS_THUMB} fps={FPS} {...BANNER} />
    {/* Carrossel do Instagram: um quadro por imagem. */}
    <Composition id="PostAnoNovo" component={AnoNovo} durationInFrames={TOTAL} fps={FPS} width={1080} height={1350} />
    <Still id="PostFelizAnoNovo" component={FelizAnoNovo} width={1080} height={1350} />
    <Still id="PostAnoDoCinema" component={AnoDoCinema} width={1080} height={1350} />
  </>
);
