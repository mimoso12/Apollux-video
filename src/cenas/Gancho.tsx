import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Icone, type NomeIcone} from '../componentes/Icones';
import {COR, CORPO, LARGURA} from '../tema';
import {inicioCena, quandoFala} from '../tempo';

const ITENS: {icone: NomeIcone; nome: string; fala: string}[] = [
  {icone: 'cinema', nome: 'Cinema', fala: 'cinema'},
  {icone: 'musica', nome: 'Música', fala: 'música'},
  {icone: 'games', nome: 'Games', fala: 'games'},
  {icone: 'livros', nome: 'Livros', fala: 'livros'},
];
const LADO = 350;
const CENTRO = 800;

/** Os quatro universos acendem um a um; em "sozinho" tudo se apaga e se afasta. */
export const Gancho = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mola = (q: number, damping = 14, stiffness = 170) => spring({frame: f - q, fps, config: {damping, stiffness, mass: 0.7}});
  const so = quandoFala('gancho', 'sozinho');
  const sozinho = mola(so, 20, 90);
  const fim = inicioCena('apresentacao');
  const some = interpolate(f, [fim - 6, fim + 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (some >= 1) return null;

  return (
    <AbsoluteFill>
      {ITENS.map((it, i) => {
        const sx = i % 2 ? 1 : -1;
        const sy = i > 1 ? 1 : -1;
        const aceso = mola(quandoFala('gancho', it.fala) - 2) * (1 - sozinho);
        const dist = (LADO / 2 + 20 + sozinho * 26) * (1 - some);
        return (
          <div
            key={it.nome}
            style={{
              position: 'absolute',
              left: LARGURA / 2 + sx * dist - LADO / 2,
              top: CENTRO + sy * dist - LADO / 2 + Math.sin(f / 16 + i * 1.7) * 7,
              width: LADO,
              height: LADO,
              borderRadius: 64,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 26,
              background: COR.card,
              border: `3px solid ${aceso > 0.5 ? COR.lima : COR.borda}`,
              boxShadow: `0 30px 70px rgba(0,0,0,0.6), 0 0 ${90 * aceso}px rgba(212,255,0,${0.35 * aceso})`,
              color: aceso > 0.5 ? COR.lima : '#8B8B94',
              fontFamily: CORPO,
              fontWeight: 700,
              fontSize: 46,
              opacity: (1 - some) * (1 - 0.6 * sozinho),
              transform: `scale(${(1 + 0.07 * aceso) * (1 - 0.14 * sozinho) * (1 - 0.6 * some)})`,
            }}
          >
            <Icone nome={it.icone} t={138} />
            {it.nome}
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: LARGURA / 2 - 95,
          top: CENTRO - 95,
          width: 190,
          height: 190,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: COR.fundo,
          border: '4px solid #fff',
          boxShadow: '0 0 0 18px #09090B',
          opacity: sozinho * (1 - some),
          transform: `scale(${mola(so, 11, 200)})`,
        }}
      >
        <svg width={104} height={104} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round">
          <circle cx="12" cy="8" r="4.5" />
          <path d="M3.5 21a8.5 8.5 0 0 1 17 0" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
