import type {ReactNode} from 'react';

const D = {
  cinema: (
    <>
      <rect x="3" y="9" width="18" height="12" rx="2" />
      <path d="M3 9l17-5 1 3-17 5M8 7.6l3 2M13 6l3 2" />
    </>
  ),
  musica: (
    <>
      <circle cx="7" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
      <path d="M10 18V6l11-2v12" />
    </>
  ),
  games: (
    <>
      <path d="M7 7h10a5 5 0 0 1 5 5v2.5a3.5 3.5 0 0 1-6.3 2.1L15 16H9l-.7.6A3.5 3.5 0 0 1 2 14.500V12a5 5 0 0 1 5-5z" />
      <path d="M8 10v4M6 12h4M15 11h.01M18 13h.01" />
    </>
  ),
  livros: <path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" />,
  disco: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5.500a6.5 6.5 0 0 1 6.5 6.5" />
    </>
  ),
  aovivo: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M7.8 16.200a6 6 0 0 1 0-8.400M16.2 7.800a6 6 0 0 1 0 8.400M4.9 19.100a10 10 0 0 1 0-14.200M19.1 4.900a10 10 0 0 1 0 14.2" />
    </>
  ),
  voz: (
    <>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v4" />
    </>
  ),
  video: (
    <>
      <rect x="2" y="6" width="13" height="12" rx="2.5" />
      <path d="M15 11l7-4v10l-7-4" />
    </>
  ),
  fone: (
    <path d="M3 18v-6a9 9 0 0 1 18 0v6M3 15h3a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2zM21 15h-3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1a2 2 0 0 0 2-2z" />
  ),
  link: (
    <path d="M10 14a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.700M14 10a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
  ),
} satisfies Record<string, ReactNode>;

export type NomeIcone = keyof typeof D;

export const Icone = ({nome, t, cor = 'currentColor'}: {nome: NomeIcone; t: number; cor?: string}) => (
  <svg
    width={t}
    height={t}
    viewBox="0 0 24 24"
    fill="none"
    stroke={cor}
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{flexShrink: 0}}
  >
    {D[nome]}
  </svg>
);

/** Símbolo oficial da Apollux (mesmo traçado do site). `traco` de 0 a 1 desenha a linha. */
export const Simbolo = ({altura, traco = 1, cor = '#fff'}: {altura: number; traco?: number; cor?: string}) => (
  <svg height={altura} width={(altura * 32) / 36} viewBox="0 0 32 36" fill="none" style={{overflow: 'visible', flexShrink: 0}}>
    <path d="M4 30L16 6L28 30" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - Math.min(1, traco * 1.4)} stroke={cor} strokeWidth={2.6} strokeLinejoin="round" />
    {traco > 0.7 && (
      <path d="M9 21H23" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - (traco - 0.7) / 0.3} stroke={cor} strokeWidth={2.6} />
    )}
  </svg>
);
