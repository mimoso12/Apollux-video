import type {ReactNode} from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Simbolo} from '../componentes/Icones';
import {CORPO, TITULO} from '../tema';

/** Pôster "O ano do cinema": personagens desenhados em vetor, sem foto nem rosto de atores. */

const AREIA = '#FFD9A0';
type P = [number, number];

/** Membro: linha grossa de pontas redondas. */
const M = ({p, w, c}: {p: P[]; w: number; c: string}) => (
  <polyline points={p.map((q) => q.join(',')).join(' ')} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);
const F = ({d, c, o}: {d: string; c: string; o?: number}) => <path d={d} fill={c} opacity={o} />;

/** Coloca a figura com os pés em (x, y), com contraluz do sol e sombra na areia. */
const Fig = ({x, y, e, children}: {x: number; y: number; e: number; children: ReactNode}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={82 * e} ry={11 * e} fill="#2A0F0A" opacity={0.6} filter="url(#macio)" />
    <g transform={`scale(${e})`} filter="url(#contraluz)">{children}</g>
  </g>
);

const Paul = () => (
  <>
    <F c="#5A3B26" d="M-30 -292C-78 -210 -86 -90 -104 -4C-50 6 20 4 66 -2C120 -34 190 -70 268 -62C196 -116 96 -190 34 -292Z" />
    <F c="#432A1B" d="M34 -292C70 -200 86 -110 66 -2C100 -30 130 -50 170 -60C116 -130 70 -200 34 -292Z" />
    <M p={[[-15, -150], [-22, -78], [-26, -8]]} w={27} c="#1E1B1F" />
    <M p={[[15, -150], [24, -78], [30, -8]]} w={27} c="#1E1B1F" />
    <M p={[[-26, -6], [-36, -6]]} w={18} c="#0F0D10" />
    <M p={[[30, -6], [42, -6]]} w={18} c="#0F0D10" />
    <F c="#29252B" d="M-42 -284Q0 -300 42 -284L30 -146Q0 -136 -30 -146Z" />
    {[-262, -238, -214, -190].map((v, i) => <path key={v} d={`M${-30 + i * 2} ${v}Q0 ${v + 16} ${30 - i * 2} ${v}`} fill="none" stroke="#6B6470" strokeWidth={4} />)}
    <rect x={-32} y={-168} width={64} height={12} rx={4} fill="#8A5A2E" />
    <M p={[[-38, -272], [-62, -216], [-40, -166]]} w={22} c="#29252B" />
    <M p={[[38, -272], [84, -262], [94, -326]]} w={22} c="#29252B" />
    <circle cx={95} cy={-336} r={12} fill="#6B452C" />
    <F c="#FFF6DF" d="M88 -344C92 -392 104 -424 128 -446C122 -410 116 -376 104 -342Z" />
    <F c="#6E4A30" d="M-40 -278C-50 -336 -34 -384 2 -388C38 -384 50 -334 40 -278C20 -264 -20 -264 -40 -278Z" />
    <F c="#0B0708" d="M-23 -298C-28 -342 -16 -362 0 -362C16 -362 28 -342 23 -298C10 -288 -10 -288 -23 -298Z" />
    <g fill="#4DB8FF" filter="url(#brilho)"><ellipse cx={-9} cy={-328} rx={5.5} ry={3.6} /><ellipse cx={9} cy={-328} rx={5.5} ry={3.6} /></g>
  </>
);

const Grego = () => (
  <>
    <F c="#8E1F1B" d="M-26 -262C-70 -190 -76 -90 -92 -14C-50 -4 10 -8 44 -14L30 -262Z" />
    <M p={[[72, 0], [72, -440]]} w={7} c="#5B3A22" />
    <F c="#E9D3A2" d="M72 -492L86 -450L72 -434L58 -450Z" />
    <M p={[[-16, -130], [-22, -70], [-24, -8]]} w={25} c="#8A5638" />
    <M p={[[16, -130], [24, -70], [28, -8]]} w={25} c="#8A5638" />
    <M p={[[-22, -62], [-24, -14]]} w={27} c="#B07A34" />
    <M p={[[25, -62], [28, -14]]} w={27} c="#B07A34" />
    {[-32, -16, 0, 16, 32].map((v) => <F key={v} c={v % 32 ? '#5E3722' : '#754629'} d={`M${v - 9} -168L${v + 9} -168L${v * 1.18 + 9} -104L${v * 1.18 - 9} -104Z`} />)}
    <F c="#B8823A" d="M-42 -258Q0 -276 42 -258L33 -160Q0 -150 -33 -160Z" />
    <path d="M-26 -226Q0 -204 26 -226M0 -212V-166M-18 -190H18" fill="none" stroke="#74491C" strokeWidth={4} />
    <M p={[[40, -246], [74, -222], [72, -196]]} w={21} c="#8A5638" />
    <circle cx={-52} cy={-178} r={62} fill="#7A4E1F" />
    <circle cx={-52} cy={-178} r={54} fill="#C08A3C" />
    <circle cx={-52} cy={-178} r={40} fill="none" stroke="#74491C" strokeWidth={5} strokeDasharray="13 8" />
    <F c="#74491C" d="M-52 -208L-44 -186L-22 -178L-44 -170L-52 -148L-60 -170L-82 -178L-60 -186Z" />
    <F c="#B3241F" d="M-34 -300C-60 -380 6 -404 44 -352C52 -338 52 -316 46 -296C40 -330 16 -350 -8 -342Z" />
    <F c="#C08A3C" d="M-27 -262L-30 -312C-28 -346 28 -346 30 -312L27 -262L9 -274L9 -300L-9 -300L-9 -274Z" />
    <F c="#160B08" d="M-24 -312L-5 -307L-5 -298L-22 -300ZM24 -312L5 -307L5 -298L22 -300ZM-8 -298H8V-268H-8Z" />
  </>
);

const Metal = () => (
  <>
    <F c="#1F4A2F" d="M-46 -286C-88 -190 -96 -80 -112 -6C-60 6 60 6 112 -6C96 -80 88 -190 46 -286Z" />
    <F c="#16361F" d="M-30 -270C-46 -170 -46 -70 -52 0L52 0C46 -70 46 -170 30 -270Z" />
    <M p={[[-17, -140], [-22, -74], [-24, -8]]} w={29} c="#6D747C" />
    <M p={[[17, -140], [22, -74], [24, -8]]} w={29} c="#6D747C" />
    <path d="M-37 -78H-8M8 -78H37M-38 -40H-10M10 -40H38" stroke="#3C4147" strokeWidth={4} />
    <F c="#2B6A40" d="M-44 -276Q0 -292 44 -276L38 -96Q0 -78 -38 -96Z" />
    <rect x={-40} y={-172} width={80} height={14} rx={4} fill="#7B5524" />
    <circle cx={0} cy={-165} r={10} fill="#D9A441" />
    <M p={[[-46, -266], [-82, -214], [-104, -262]]} w={27} c="#7C848D" />
    <M p={[[46, -266], [70, -206], [44, -164]]} w={27} c="#7C848D" />
    <circle cx={-108} cy={-276} r={15} fill="#9AA2AB" />
    <g filter="url(#brilho)"><circle cx={-112} cy={-312} r={18} fill="#7DFFA0" /><circle cx={-112} cy={-312} r={9} fill="#F0FFF3" /></g>
    <circle cx={-34} cy={-276} r={9} fill="#D9A441" /><circle cx={34} cy={-276} r={9} fill="#D9A441" />
    <F c="#245936" d="M-42 -272C-54 -330 -36 -386 0 -392C36 -386 54 -330 42 -272C20 -258 -20 -258 -42 -272Z" />
    <F c="#0B140E" d="M-29 -284C-34 -340 -18 -366 0 -366C18 -366 34 -340 29 -284Z" />
    <F c="#A5ADB5" d="M-23 -290C-28 -336 -16 -356 0 -356C16 -356 28 -336 23 -290L12 -276H-12Z" />
    <F c="#23282C" d="M-18 -326L-4 -321L-5 -313L-17 -316ZM18 -326L4 -321L5 -313L17 -316Z" />
    <path d="M-11 -293H11M-11 -286H11M0 -314V-302" stroke="#4C535A" strokeWidth={3.5} />
  </>
);

/** Agachado, de frente. */
const Aranha = () => (
  <>
    <M p={[[-14, -44], [-74, -92], [-60, -6]]} w={27} c="#1F3F96" />
    <M p={[[14, -44], [74, -92], [60, -6]]} w={27} c="#1F3F96" />
    <M p={[[-66, -46], [-60, -8], [-74, -5]]} w={27} c="#C4201F" />
    <M p={[[66, -46], [60, -8], [74, -5]]} w={27} c="#C4201F" />
    <F c="#1F3F96" d="M-40 -118Q0 -134 40 -118L24 -34Q0 -24 -24 -34Z" />
    <F c="#C4201F" d="M-28 -126Q0 -134 28 -126L15 -34Q0 -28 -15 -34Z" />
    <M p={[[-38, -112], [-46, -62], [-24, -8]]} w={21} c="#C4201F" />
    <M p={[[38, -112], [96, -138], [122, -190]]} w={21} c="#C4201F" />
    <circle cx={126} cy={-198} r={12} fill="#C4201F" />
    <path d="M0 -112V-84M0 -98L-13 -110M0 -98L13 -110M0 -92L-13 -82M0 -92L13 -82" stroke="#170508" strokeWidth={4} strokeLinecap="round" />
    <ellipse cx={0} cy={-158} rx={31} ry={37} fill="#CF2523" />
    <path d="M0 -194V-122M-30 -160H30M-24 -182L24 -134M24 -182L-24 -134" stroke="#7D1012" strokeWidth={2} />
    <F c="#170508" d="M-4 -150C-8 -174 -24 -178 -29 -174C-30 -152 -18 -142 -4 -150ZM4 -150C8 -174 24 -178 29 -174C30 -152 18 -142 4 -150Z" />
    <F c="#fff" d="M-8 -153C-11 -168 -20 -172 -25 -170C-25 -156 -17 -149 -8 -153ZM8 -153C11 -168 20 -172 25 -170C25 -156 17 -149 8 -153Z" />
  </>
);

const Cauboi = () => (
  <>
    <M p={[[-14, -134], [-22, -72], [-24, -10]]} w={25} c="#2C4F8F" />
    <M p={[[14, -134], [24, -72], [30, -10]]} w={25} c="#2C4F8F" />
    <M p={[[-23, -44], [-24, -8], [-38, -5]]} w={25} c="#6B3A1E" />
    <M p={[[28, -44], [30, -8], [44, -5]]} w={25} c="#6B3A1E" />
    <F c="#E0A92E" d="M-36 -250Q0 -262 36 -250L27 -132Q0 -124 -27 -132Z" />
    <path d="M-20 -254V-134M0 -258V-130M20 -254V-134M-34 -226H34M-32 -200H32M-30 -174H30" stroke="#B3441E" strokeWidth={3} />
    <F c="#EDE6D6" d="M-37 -252L-12 -256L-22 -152L-31 -150ZM37 -252L12 -256L22 -152L31 -150Z" />
    {([[-28, -226], [-25, -190], [28, -218], [25, -182]] as P[]).map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={5} fill="#2A2220" />)}
    <rect x={-29} y={-144} width={58} height={12} rx={3} fill="#5B3018" /><rect x={-9} y={-147} width={18} height={18} rx={4} fill="#E3B341" />
    <M p={[[-36, -240], [-64, -196], [-34, -142]]} w={20} c="#E0A92E" />
    <M p={[[36, -240], [74, -256], [66, -306]]} w={20} c="#E0A92E" />
    <circle cx={-33} cy={-140} r={11} fill="#C98B5E" />
    <F c="#C98B5E" d="M-24 -306Q-26 -262 0 -258Q26 -262 24 -306Z" />
    <F c="#C4311F" d="M-26 -266Q0 -250 26 -266L4 -230Z" />
    <F c="#8A4E26" d="M-62 -312C-42 -290 42 -290 62 -312C50 -316 38 -316 32 -318C32 -372 16 -368 0 -356C-16 -368 -32 -372 -32 -318C-38 -316 -50 -316 -62 -312Z" />
    <path d="M-32 -318Q0 -304 32 -318" fill="none" stroke="#4A2612" strokeWidth={8} />
    <circle cx={65} cy={-316} r={11} fill="#C98B5E" />
  </>
);

const Astronauta = () => (
  <>
    <rect x={-54} y={-272} width={108} height={130} rx={22} fill="#7E848E" />
    <M p={[[-22, -134], [-28, -74], [-28, -16]]} w={41} c="#D3D6DB" />
    <M p={[[22, -134], [28, -74], [28, -16]]} w={41} c="#D3D6DB" />
    <M p={[[-28, -14], [-34, -12]]} w={34} c="#6C727B" />
    <M p={[[28, -14], [34, -12]]} w={34} c="#6C727B" />
    <F c="#E4E6EA" d="M-50 -262Q0 -280 50 -262L42 -126Q0 -112 -42 -126Z" />
    <rect x={-28} y={-218} width={56} height={38} rx={7} fill="#8C929C" />
    <circle cx={-14} cy={-199} r={6} fill="#FF5A3C" /><circle cx={4} cy={-199} r={6} fill="#7DFFA0" /><rect x={13} y={-206} width={9} height={14} fill="#3D4249" />
    <path d="M-46 -160H46" stroke="#F08A2E" strokeWidth={8} />
    <M p={[[-48, -246], [-76, -196], [-66, -142]]} w={34} c="#D3D6DB" />
    <M p={[[48, -246], [82, -206], [104, -164]]} w={34} c="#D3D6DB" />
    <circle cx={-64} cy={-134} r={17} fill="#6C727B" /><circle cx={109} cy={-156} r={17} fill="#6C727B" />
    <circle cx={0} cy={-306} r={50} fill="#EEF0F3" />
    <rect x={-37} y={-336} width={74} height={56} rx={27} fill="#5A2710" />
    <F c="#FFB454" d="M-29 -310C-28 -330 -12 -333 8 -331C-6 -322 -14 -310 -16 -294C-25 -294 -29 -300 -29 -310Z" />
  </>
);

/** Amigo de pedra, cinco pernas. */
const Pedra = () => (
  <>
    {([[-58, -2], [-32, 0], [2, 2], [36, 0], [60, -2]] as P[]).map(([a, b], i) => <M key={i} p={[[(i - 2) * 13, -48], [a * 1.05, -58], [a, b - 7]]} w={13} c={i % 2 ? '#7A6352' : '#8E7461'} />)}
    <F c="#9C8069" d="M-36 -46L-26 -76L4 -86L32 -72L38 -44L10 -30L-22 -32Z" />
    <F c="#7A6352" d="M4 -86L32 -72L38 -44L10 -30L0 -58Z" />
  </>
);

const Encanador = () => (
  <>
    <M p={[[-15, -66], [-22, -14], [-32, -10]]} w={30} c="#2A4FB0" />
    <M p={[[15, -66], [22, -14], [32, -10]]} w={30} c="#2A4FB0" />
    <M p={[[-22, -9], [-38, -9]]} w={21} c="#5A2E16" /><M p={[[22, -9], [38, -9]]} w={21} c="#5A2E16" />
    <ellipse cx={0} cy={-94} rx={42} ry={45} fill="#D22B24" />
    <F c="#2A4FB0" d="M-38 -94H38C42 -56 24 -46 0 -46C-24 -46 -42 -56 -38 -94ZM-28 -94V-126H-15V-94ZM28 -94V-126H15V-94Z" />
    <circle cx={-21} cy={-93} r={6} fill="#FFD34D" /><circle cx={21} cy={-93} r={6} fill="#FFD34D" />
    <M p={[[-36, -114], [-58, -90], [-44, -62]]} w={21} c="#D22B24" />
    <M p={[[36, -114], [62, -138], [58, -176]]} w={21} c="#D22B24" />
    <circle cx={-42} cy={-58} r={14} fill="#F4F4F4" /><circle cx={57} cy={-186} r={15} fill="#F4F4F4" />
    <ellipse cx={0} cy={-160} rx={37} ry={35} fill="#DDA173" />
    <F c="#2B1710" d="M-28 -146C-18 -156 18 -156 28 -146C22 -132 8 -136 0 -140C-8 -136 -22 -132 -28 -146Z" />
    <ellipse cx={0} cy={-157} rx={12} ry={10} fill="#C9875A" />
    <F c="#D22B24" d="M-41 -168C-46 -216 46 -216 41 -168Q0 -182 -41 -168Z" />
    <F c="#A81D18" d="M-34 -171Q0 -190 34 -171Q0 -164 -34 -171Z" />
    <circle cx={0} cy={-192} r={11} fill="#fff" />
  </>
);

/** Verme de areia: placas irregulares ao longo de um arco, com a boca aberta em três pétalas. */
const Verme = () => {
  const N = 30;
  const ponto = (t: number): P => {
    const [a, b, c, d]: P[] = [[1010, 860], [1150, 300], [800, 105], [655, 290]];
    const u = 1 - t;
    return [0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]) as P;
  };
  const giro = (t: number) => {
    const [x1, y1] = ponto(Math.max(0, t - 0.01));
    const [x2, y2] = ponto(Math.min(1, t + 0.01));
    return (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  };
  const [bx, by] = ponto(1);
  return (
    <g>
      {Array.from({length: N}, (_, i) => {
        const t = i / (N - 1);
        const [x, y] = ponto(t);
        const r = 122 - 30 * t + (random(`placa${i}`) - 0.5) * 12;
        // Placa: borda da frente dentada, para parecer couro rachado e não tubo.
        const borda = Array.from({length: 13}, (_, k) => {
          const a = -Math.PI / 2 + (k / 12) * Math.PI;
          return `L${26 + Math.cos(a) * 24 + (random(`d${i}-${k}`) - 0.5) * 11} ${Math.sin(a) * r}`;
        }).join('');
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${giro(t)})`}>
            <path d={`M-34 ${-r * 0.96}${borda}L-34 ${r * 0.96}Z`} fill="url(#pele)" stroke="#2B0D0D" strokeWidth={3} strokeOpacity={0.7} strokeLinejoin="round" />
            {[-0.55, -0.15, 0.3, 0.62].map((k, n) => <path key={k} d={`M${4 + n * 3} ${r * k}q14 ${6 - n * 4} 30 ${(random(`v${i}${n}`) - 0.5) * 16}`} fill="none" stroke="#2B0D0D" strokeWidth={2.5} opacity={0.45} />)}
          </g>
        );
      }).reverse()}
      <g transform={`translate(${bx} ${by}) rotate(${giro(1)})`}>
        <F c="#6B2E20" d="M-6 -92C40 -128 96 -116 118 -78C84 -84 58 -66 42 -30Z" />
        <F c="#6B2E20" d="M-6 92C40 128 96 116 118 78C84 84 58 66 42 30Z" />
        <path d="M-6 -92C40 -128 96 -116 118 -78M-6 92C40 128 96 116 118 78" fill="none" stroke="#F0A45B" strokeWidth={4} strokeLinecap="round" />
        <ellipse cx={22} rx={42} ry={88} fill="#8C4A2B" stroke="#F0A45B" strokeWidth={3} />
        <ellipse cx={30} rx={33} ry={74} fill="#16050A" />
        {[1, 0.68].map((k) => Array.from({length: 28}, (_, i) => {
          const a = (i / 28) * Math.PI * 2;
          return <line key={`${k}${i}`} x1={30 + Math.cos(a) * 32 * k} y1={Math.sin(a) * 73 * k} x2={30 + Math.cos(a) * 19 * k} y2={Math.sin(a) * 46 * k} stroke={AREIA} strokeWidth={3 * k} strokeLinecap="round" opacity={k} />;
        }))}
        <F c="#7C3825" d="M52 -34C84 -30 104 -12 112 0C104 12 84 30 52 34C62 12 62 -12 52 -34Z" o={0.95} />
      </g>
    </g>
  );
};

export const AnoDoCinema = () => (
  <AbsoluteFill style={{background: '#1A0A14', color: '#FFF4E2', fontFamily: TITULO, fontWeight: 700, textAlign: 'center'}}>
    <svg width={1080} height={1350} style={{position: 'absolute'}}>
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
          {([[0, '#1B0D22'], [0.2, '#4A1830'], [0.4, '#A63A2B'], [0.56, '#EE8A3C'], [0.66, '#FFC877']] as [number, string][]).map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
        </linearGradient>
        <radialGradient id="sol"><stop offset="0" stopColor="#FFF7DC" /><stop offset="0.7" stopColor="#FFE3A3" /><stop offset="1" stopColor="#FFC25E" /></radialGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#FFDD98" stopOpacity={0.75} /><stop offset="1" stopColor="#FFB054" stopOpacity={0} /></radialGradient>
        <linearGradient id="pele" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B261B" /><stop offset="0.45" stopColor="#8F4A2C" /><stop offset="1" stopColor="#B4663A" /></linearGradient>
        {([['d1', '#D9783A', '#A9482B'], ['d2', '#C2602F', '#7E3022'], ['d3', '#A54A28', '#4E1B18'], ['d4', '#6E2A1D', '#1C0A0E']]).map(([id, a, b]) => (
          <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        ))}
        <filter id="macio" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id="poeira" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="34" /></filter>
        <filter id="brilho" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="7" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        {/* Escurece a frente e acende o contorno voltado para o sol. */}
        <filter id="contraluz" x="-30%" y="-20%" width="160%" height="140%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" values="0.8 0 0 0 0.02  0 0.72 0 0 0  0 0 0.7 0 0.01  0 0 0 1 0" result="base" />
          <feOffset in="SourceAlpha" dx="0" dy="5" result="desce" />
          <feMorphology in="desce" operator="erode" radius="2.2" result="miolo" />
          <feComposite in="SourceAlpha" in2="miolo" operator="out" result="borda" />
          <feFlood floodColor="#FFD28A" /><feComposite in2="borda" operator="in" result="luz" />
          <feGaussianBlur in="luz" stdDeviation="0.7" result="luz2" />
          <feMerge><feMergeNode in="base" /><feMergeNode in="luz2" /></feMerge>
        </filter>
        <filter id="grao"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.85  0 0 0 0 0.7  0 0 0 0.9 -0.36" /></filter>
      </defs>
      <rect width={1080} height={1350} fill="url(#ceu)" />
      {Array.from({length: 90}, (_, i) => <circle key={i} cx={random(`ex${i}`) * 1080} cy={random(`ey${i}`) ** 1.6 * 340} r={0.8 + random(`er${i}`) * 1.7} fill="#FFE9C9" opacity={0.25 + random(`eo${i}`) * 0.6} />)}
      <circle cx={170} cy={265} r={44} fill="#F3C79A" opacity={0.8} /><circle cx={186} cy={256} r={40} fill="#5C2233" opacity={0.55} />
      <circle cx={262} cy={205} r={17} fill="#F3C79A" opacity={0.7} />
      <circle cx={470} cy={560} r={470} fill="url(#halo)" />
      <circle cx={470} cy={560} r={205} fill="url(#sol)" />
      <path d="M0 742C160 690 300 700 440 734C620 774 800 690 1080 716V1350H0Z" fill="url(#d1)" />
      <Verme />
      <ellipse cx={985} cy={800} rx={210} ry={60} fill="#F5B06B" opacity={0.85} filter="url(#poeira)" />
      <path d="M0 800C200 756 380 830 560 812C760 792 900 746 1080 800V1350H0Z" fill="url(#d2)" />
      <path d="M0 800C200 756 380 830 560 812C760 792 900 746 1080 800" fill="none" stroke="#FFC27A" strokeWidth={3} opacity={0.6} />
      <ellipse cx={480} cy={835} rx={620} ry={46} fill="#FFB76B" opacity={0.5} filter="url(#poeira)" />
      <Fig x={318} y={905} e={0.98}><Grego /></Fig>
      <Fig x={738} y={905} e={1.03}><g transform="scale(-1 1)"><Metal /></g></Fig>
      <path d="M0 900C180 862 380 912 540 902C720 890 900 870 1080 902V1350H0Z" fill="url(#d3)" />
      <path d="M0 900C180 862 380 912 540 902C720 890 900 870 1080 902" fill="none" stroke="#F0A35F" strokeWidth={3} opacity={0.5} />
      <Fig x={126} y={962} e={1}><Cauboi /></Fig>
      <Fig x={932} y={968} e={0.98}><Astronauta /></Fig>
      <Fig x={534} y={985} e={1.22}><Paul /></Fig>
      <Fig x={336} y={994} e={0.98}><Aranha /></Fig>
      <Fig x={738} y={998} e={0.86}><Encanador /></Fig>
      <Fig x={1012} y={996} e={0.8}><Pedra /></Fig>
      <path d="M0 1010C220 962 420 1030 620 1006C800 984 940 1016 1080 992V1350H0Z" fill="url(#d4)" />
      <path d="M0 1010C220 962 420 1030 620 1006C800 984 940 1016 1080 992" fill="none" stroke="#D98548" strokeWidth={3} opacity={0.45} />
      <rect width={1080} height={1350} filter="url(#grao)" opacity={0.2} />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 58, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, fontSize: 48, lineHeight: 1, letterSpacing: '-0.04em'}}>
      <Simbolo altura={50} cor="#D4FF00" /><span style={{paddingBottom: 5}}>apollux <span style={{fontWeight: 500, opacity: 0.85}}>studios</span></span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1052, fontFamily: CORPO, fontWeight: 800, fontSize: 40, letterSpacing: '0.42em', paddingLeft: '0.42em', textShadow: '0 4px 24px #000'}}>2026 FOI</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1096, fontFamily: CORPO, fontWeight: 800, fontSize: 112, lineHeight: 1.1, letterSpacing: '-0.035em', whiteSpace: 'nowrap', background: 'linear-gradient(#FFF6E4 25%, #FFB45E)', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.7))'}}>O ano do cinema</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1248, fontFamily: CORPO, fontWeight: 600, fontSize: 32, color: '#F1C99A'}}>Qual filme foi o teu favorito?</div>
  </AbsoluteFill>
);
