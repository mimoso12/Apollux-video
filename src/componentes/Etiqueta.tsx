import {useCurrentFrame} from 'remotion';
import {useMola} from '../animacao';
import {COR, CORPO, SEGURA, TITULO} from '../tema';
import {Icone, type NomeIcone} from './Icones';


/** Pílula flutuante que surge num quadro e fica oscilando. */
export const Etiqueta = ({icone, texto, quadro, saida = Infinity, x, y, cheia}: {saida?: number; icone: NomeIcone; texto: string; quadro: number; x: number; y: number; cheia?: boolean}) => {
  const f = useCurrentFrame();
  const mola = useMola();
  const s = mola(quadro, 13, 190, 0.7);
  if (f < quadro || f > saida + 8) return null;
  const fora = Math.min(1, Math.max(0, (f - saida) / 7));
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        padding: '22px 36px 22px 28px',
        borderRadius: 999,
        fontFamily: CORPO,
        fontWeight: 700,
        fontSize: 42,
        whiteSpace: 'nowrap',
        color: cheia ? '#09090B' : COR.texto,
        background: cheia ? COR.lima : '#18181B',
        border: `2px solid ${cheia ? COR.lima : COR.borda}`,
        boxShadow: '0 24px 60px rgba(0,0,0,0.7)',
        opacity: Math.min(1, s * 2) * (1 - fora),
        transform: `translate(-50%, ${Math.sin(f / 17 + x) * 9}px) scale(${s})`,
      }}
    >
      <Icone nome={icone} t={48} cor={cheia ? '#09090B' : COR.lima} />
      {texto}
    </div>
  );
};

/** Título do recurso, no topo da área segura. */
export const TituloCena = ({icone, texto, quadro, saida}: {icone: NomeIcone; texto: string; quadro: number; saida: number}) => {
  const f = useCurrentFrame();
  const mola = useMola();
  const s = mola(quadro, 17, 190, 0.7);
  const fora = mola(saida, 20, 190, 0.7);
  if (f < quadro || f > saida + 12) return null;
  return (
    <div
      style={{
        position: 'absolute',
        top: SEGURA.topo + 20,
        left: SEGURA.lado,
        right: SEGURA.lado,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 26,
        fontFamily: TITULO,
        fontWeight: 700,
        fontSize: texto.length > 13 ? 82 : 96,
        letterSpacing: '-0.04em',
        whiteSpace: 'nowrap',
        color: COR.texto,
        opacity: Math.min(1, s * 1.5) * Math.max(0, 1 - fora * 1.6),
        transform: `translateY(${(1 - s) * 70 - fora * 50}px)`,
      }}
    >
      <Icone nome={icone} t={texto.length > 13 ? 76 : 88} cor={COR.lima} />
      {texto}
    </div>
  );
};
