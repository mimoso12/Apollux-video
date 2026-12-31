import {AbsoluteFill} from 'remotion';
import {Fundo} from './componentes/Fundo';
import {Simbolo} from './componentes/Icones';
import {Tela, Telefone} from './componentes/Telefone';
import {COR, CORPO, LARGURA, TITULO} from './tema';

const W = 560;

/** Capa do Reels. Texto dentro do recorte central (1080x1440 e 1080x1080) do grid do perfil. */
export const Capa = () => (
  <AbsoluteFill>
    <Fundo y={40} forca={1.3} />
    <div style={{position: 'absolute', inset: 0, perspective: 1800}}>
      <Telefone largura={W} style={{left: (LARGURA - W) / 2 - 12, top: 1130, transform: 'rotateX(8deg)'}}>
        <Tela arquivo="tela2.png" />
      </Telefone>
    </div>
    <AbsoluteFill style={{background: 'linear-gradient(transparent 62%, rgba(9,9,11,0.9) 92%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
      <div style={{filter: 'drop-shadow(0 0 60px rgba(212,255,0,0.45))'}}>
        <Simbolo altura={210} cor={COR.lima} />
      </div>
      <div style={{marginTop: 34, fontFamily: TITULO, fontWeight: 700, fontSize: 208, lineHeight: 1, letterSpacing: '-0.045em', color: COR.texto}}>
        APOLLUX
      </div>
      <div style={{marginTop: 30, fontFamily: CORPO, fontWeight: 600, fontSize: 62, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#E4E4E7'}}>
        Viva a cultura pop
        <br />
        <span style={{color: COR.lima}}>em tempo real</span>
      </div>
    </div>
  </AbsoluteFill>
);
