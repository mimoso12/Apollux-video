import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {LARGURA} from '../tema';
import {DURACAO, inicioCena, quandoFala} from '../tempo';
import {ALTURA_DISCO, ALTURA_SALAS, CardComentar, CardDisco, CardSalas} from './Cards';
import {TELA_W, Tela, Telefone} from './Telefone';

const TELAS = ['tela1.png', 'tela2.png', 'tela3.png', 'tela5.png'];
const W = 580;

/** O smartphone contínuo das cenas 2 a 5 e os cards que saltam dele. */
export const Aparelho = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mola = (q: number, damping = 18, stiffness = 120) =>
    spring({frame: f - q, fps, config: {damping, stiffness, mass: 0.8}});

  const T = {disco: inicioCena('disco'), cinema: inicioCena('cinema'), salas: inicioCena('salas'), cta: inicioCena('cta')};
  const entrada = mola(quandoFala('apresentacao', 'rede') - 4, 17, 90);
  const saida = mola(T.cta, 22, 130);
  if (entrada === 0 || (f > T.cta + 30)) return null;

  const troca = mola(T.disco) + mola(T.cinema) + mola(T.salas);

  // Cada card surge de dentro da tela e volta quando a cena acaba.
  const cards = [
    {entra: T.disco + 9, sai: T.cinema, y: 860, no: <CardDisco largura={780} />, h: (ALTURA_DISCO * 780) / 358},
    {entra: quandoFala('cinema', 'quem') - 4, sai: T.salas, y: 1130, no: <CardComentar largura={800} toque={quandoFala('cinema', 'agora') - 2} />, h: (190 * 800) / 350},
    {entra: T.salas + 9, sai: T.cta, y: 840, no: <CardSalas largura={800} />, h: (ALTURA_SALAS * 800) / 358},
  ].map((c) => ({...c, s: mola(c.entra, 15, 130), fora: mola(c.sai, 22, 200)}));
  const destaque = Math.max(...cards.map((c) => c.s * (1 - c.fora)));

  const zoom = interpolate(f, [0, DURACAO], [0.95, 1.05]);
  const flutua = Math.sin(f / 22) * 9;

  return (
    <>
      <div style={{position: 'absolute', inset: 0, perspective: 1800}}>
        <Telefone
          largura={W}
          style={{
            left: (LARGURA - W) / 2 - 12,
            top: 350,
            filter: `brightness(${1 - 0.55 * Math.min(1, destaque)})`,
            transform: `translateY(${(1 - entrada) * 1500 + saida * 1700 + flutua}px) rotateX(${(1 - entrada) * 28}deg) rotateY(${Math.sin(f / 38) * 6}deg) scale(${zoom - 0.05 * destaque})`,
          }}
        >
          {TELAS.map((t, i) => {
            const d = i - troca;
            if (Math.abs(d) >= 1.05) return null;
            return <Tela key={t} arquivo={t} style={{transform: `translateX(${d * TELA_W}px)`}} />;
          })}
        </Telefone>
      </div>
      {cards.map((c, i) =>
        c.s === 0 || f > c.sai + 14 ? null : (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: c.y - c.h / 2,
              display: 'flex',
              justifyContent: 'center',
              opacity: Math.min(1, c.s * 2.5) * Math.max(0, 1 - c.fora * 1.5),
              transform: `perspective(1800px) translateY(${(1 - c.s) * 160 - c.fora * 120 + Math.sin(f / 19 + i) * 7}px) rotateX(${(1 - c.s) * -18}deg) rotateY(${Math.sin(f / 30 + i) * 3}deg) scale(${(0.66 + 0.34 * c.s) * (1 + Math.max(0, f - c.entra) * 0.0005)})`,
            }}
          >
            {c.no}
          </div>
        ),
      )}
    </>
  );
};
