import {
  BookOpen,
  Clapperboard,
  Clock,
  Disc3,
  Gamepad2,
  Headphones,
  Link,
  type LucideIcon,
  MessageCircle,
  Mic,
  Music,
  Radio,
  Flag,
  ListMusic,
  MonitorUp,
  ScrollText,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Users,
  Video,
} from 'lucide-react';

const ICONES = {
  cinema: Clapperboard,
  musica: Music,
  games: Gamepad2,
  livros: BookOpen,
  conversa: MessageCircle,
  disco: Disc3,
  aovivo: Radio,
  voz: Mic,
  video: Video,
  fone: Headphones,
  link: Link,
  galera: Users,
  relogio: Clock,
  controle: SlidersHorizontal,
  fila: ListMusic,
  telaCompartilhada: MonitorUp,
  regras: ScrollText,
  escudo: ShieldCheck,
  denuncia: Flag,
  novo: Sparkles,
  responsavel: UserCheck,
} satisfies Record<string, LucideIcon>;

export type NomeIcone = keyof typeof ICONES;

export const Icone = ({nome, t, cor = 'currentColor'}: {nome: NomeIcone; t: number; cor?: string}) => {
  const I = ICONES[nome];
  return <I size={t} color={cor} strokeWidth={1.9} style={{flexShrink: 0}} />;
};

/** Símbolo oficial da Apollux (mesmo traçado do site). `traco` de 0 a 1 desenha a linha. */
export const Simbolo = ({altura, traco = 1, cor = '#fff'}: {altura: number; traco?: number; cor?: string}) => (
  <svg height={altura} width={(altura * 32) / 36} viewBox="0 0 32 36" fill="none" style={{overflow: 'visible', flexShrink: 0}}>
    <path d="M4 30L16 6L28 30" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - Math.min(1, traco * 1.4)} stroke={cor} strokeWidth={2.6} strokeLinejoin="round" />
    {traco > 0.7 && (
      <path d="M9 21H23" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - (traco - 0.7) / 0.3} stroke={cor} strokeWidth={2.6} />
    )}
  </svg>
);
