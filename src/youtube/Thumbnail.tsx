import {AbsoluteFill, Freeze} from 'remotion';
import {CardDisco} from '../componentes/Cards';
import {Fundo} from '../componentes/Fundo';
import {Simbolo} from '../componentes/Icones';
import {COR, CORPO, TITULO} from '../tema';
import {DemoPostDesk, POST_YT} from './DemoPostDesk';
import {DESK_W, Moldura} from './Moldura';

/** Quadros da demonstração do post que a capa congela. */
export const QUADROS_THUMB = POST_YT.respostas[2] + 90;

/** Capa do YouTube. O canto inferior direito fica sem texto por causa do selo de duração. */
export const Thumbnail = () => (
  <AbsoluteFill style={{fontFamily: TITULO, fontWeight: 700, color: '#fff'}}>
    <Fundo y={50} forca={1.7} />
    <AbsoluteFill style={{perspective: 1900}}>
      <Moldura largura={1240} style={{left: 1010, top: 80, transform: 'rotateY(-24deg) rotateX(4deg)', boxShadow: '0 60px 120px rgba(0,0,0,0.8), 0 0 160px rgba(212,255,0,0.3)', borderColor: 'rgba(212,255,0,0.6)'}}>
        <div style={{position: 'absolute', transformOrigin: '0 0', transform: `scale(${(1240 / DESK_W) * 1.45}) translate(-330px, -225px)`, filter: 'brightness(1.15)'}}>
          <Freeze frame={QUADROS_THUMB - 1}><DemoPostDesk /></Freeze>
        </div>
      </Moldura>
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 1500, top: 560, transform: 'perspective(1500px) rotateY(-14deg) rotateZ(-5deg)'}}><CardDisco largura={320} /></div>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, #09090B 34%, rgba(9,9,11,0.75) 50%, transparent 64%)'}} />
    <div style={{position: 'absolute', left: 90, top: 110}}><Simbolo altura={170} cor={COR.lima} /></div>
    <div style={{position: 'absolute', left: 80, top: 300, fontSize: 236, lineHeight: 1, letterSpacing: '-0.05em', textShadow: '0 10px 60px rgba(0,0,0,0.9)'}}>APOLLUX</div>
    <div style={{position: 'absolute', left: 90, top: 590, fontFamily: CORPO, fontWeight: 800, fontSize: 92, lineHeight: 1.12, wordSpacing: '0.1em', letterSpacing: '-0.035em'}}>
      <div style={{textShadow: '0 6px 40px rgba(0,0,0,0.9)'}}>A REDE SOCIAL</div>
      <div style={{display: 'inline-block', marginTop: 18, padding: '10px 32px 16px', borderRadius: 24, background: COR.lima, color: '#09090B', whiteSpace: 'nowrap'}}>DA NOVA GERAÇÃO</div>
    </div>
  </AbsoluteFill>
);
