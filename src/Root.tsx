import {Composition, Still} from 'remotion';
import {Capa} from './Capa';
import {Reels} from './Reels';
import {ALTURA, FPS, LARGURA} from './tema';
import {DURACAO} from './tempo';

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
  </>
);
