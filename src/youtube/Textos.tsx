import {useCurrentFrame} from 'remotion';
import {rampa, useMola} from '../animacao';
import {Icone, type NomeIcone, Simbolo} from '../componentes/Icones';
import {COR, CORPO, TITULO} from '../tema';
import type {Palavra} from '../tempo';
import {CAPITULOS, CENAS_YT, F, Q} from './tempo';

type Item = {icone: NomeIcone; texto: string; q: number};
type Bloco = {lado: 'esq' | 'dir'; de: number; ate: number; titulo: string; destaque: string; itens?: Item[]};

const BLOCOS: Bloco[] = [
  {lado: 'esq', de: Q('lugar') + 6, ate: Q('assunto') - 8, titulo: 'Tudo ao vivo,', destaque: 'no mesmo espaço', itens: [
    {icone: 'musica', texto: 'Música', q: F('lugar', 'música')},
    {icone: 'cinema', texto: 'Cinema', q: F('lugar', 'cinema')},
    {icone: 'games', texto: 'Games', q: F('lugar', 'games')},
    {icone: 'livros', texto: 'Livros', q: F('lugar', 'livros')},
    {icone: 'conversa', texto: 'Conversa', q: F('lugar', 'conversa')},
  ]},
  {lado: 'esq', de: Q('abas') + 4, ate: Q('postar') - 6, titulo: 'O feed', destaque: 'do seu jeito', itens: [
    {icone: 'novo', texto: 'Para você', q: F('abas', 'combina')},
    {icone: 'galera', texto: 'Seguindo', q: F('abas', 'segue') - 4},
    {icone: 'relogio', texto: 'Mais recentes', q: F('abas', 'acabou') - 2},
  ]},
  {lado: 'esq', de: Q('postar') + 4, ate: Q('catalogo') - 6, titulo: 'Um post,', destaque: 'na prática', itens: [
    {icone: 'conversa', texto: 'Escreva', q: F('postar', 'escreve')},
    {icone: 'games', texto: 'Escolha o tema', q: F('postar', 'escolhe')},
    {icone: 'aovivo', texto: 'Publique', q: F('postar', 'publica')},
    {icone: 'galera', texto: 'A galera responde', q: F('pronto', 'galera')},
  ]},
  {lado: 'dir', de: Q('catalogo') + 4, ate: Q('opiniao') - 6, titulo: 'Assunto', destaque: 'não falta', itens: [
    {icone: 'cinema', texto: 'Filmes e séries', q: F('catalogo', 'filme')},
    {icone: 'games', texto: 'Games', q: F('catalogo', 'game')},
    {icone: 'musica', texto: 'Álbuns', q: F('catalogo', 'álbum')},
    {icone: 'livros', texto: 'Livros', q: F('catalogo', 'livro')},
  ]},
  {lado: 'dir', de: Q('opiniao') + 4, ate: Q('conhece') - 10, titulo: 'Sua opinião,', destaque: 'na hora'},
  {lado: 'esq', de: Q('play') + 4, ate: Q('fila') - 6, titulo: 'Todo mundo', destaque: 'ouve junto'},
  {lado: 'dir', de: Q('fila') + 4, ate: Q('trilha') - 8, titulo: 'A música', destaque: 'vira conversa', itens: [
    {icone: 'fila', texto: 'Monte a fila', q: F('fila', 'fila') - 3},
    {icone: 'novo', texto: 'Descubra som novo', q: F('fila', 'descobrir')},
    {icone: 'conversa', texto: 'Comente com a galera', q: F('fila', 'comentar')},
  ]},
  {lado: 'esq', de: Q('criar') + 4, ate: Q('palco') - 5, titulo: 'Sua sala', destaque: 'em segundos', itens: [
    {icone: 'conversa', texto: 'Dê um nome', q: F('criar', 'nome') - 3},
    {icone: 'games', texto: 'Escolha o tema', q: F('criar', 'escolhe')},
    {icone: 'aovivo', texto: 'Tá no ar', q: F('criar', 'ar') - 3},
  ]},
  {lado: 'esq', de: Q('palco') + 4, ate: Q('jogar') - 6, titulo: 'Uma sala', destaque: 'por dentro', itens: [
    {icone: 'voz', texto: 'Palco com voz', q: F('palco', 'voz') - 3},
    {icone: 'video', texto: 'e com vídeo', q: F('palco', 'vídeo') - 3},
    {icone: 'galera', texto: 'Plateia', q: F('palco', 'plateia') - 3},
    {icone: 'conversa', texto: 'Chat com reações', q: F('palco', 'chat') - 3},
  ]},
  {lado: 'dir', de: Q('jogar') + 4, ate: Q('ideia') - 6, titulo: 'Pra', destaque: 'jogar junto', itens: [
    {icone: 'galera', texto: 'Chame os amigos', q: F('jogar', 'chama') - 3},
    {icone: 'telaCompartilhada', texto: 'Compartilhe a tela', q: F('jogar', 'compartilha') - 3},
  ]},
  {lado: 'esq', de: Q('ideia') + 4, ate: Q('regras') - 10, titulo: 'Ou só', destaque: 'fazer resenha', itens: [
    {icone: 'voz', texto: 'Puxe o assunto', q: F('ideia', 'puxa') - 3},
    {icone: 'fone', texto: 'Fique à vontade', q: F('ideia', 'fica') - 3},
  ]},
  {lado: 'dir', de: Q('regras') + 4, ate: Q('menores') - 5, titulo: 'Ambiente', destaque: 'organizado', itens: [
    {icone: 'regras', texto: 'Regras claras', q: F('regras', 'regras') - 3},
    {icone: 'denuncia', texto: 'Canal de denúncia', q: F('regras', 'canal') - 3},
  ]},
  {lado: 'dir', de: Q('menores') + 4, ate: Q('marca') - 10, titulo: 'Proteção', destaque: 'para menores', itens: [
    {icone: 'responsavel', texto: '13 a 15: só com o responsável', q: F('menores', 'autorização') - 6},
    {icone: 'escudo', texto: 'Palco com idade comprovada', q: F('menores', 'subir') - 3},
  ]},
];

export const TODOS_ITENS = BLOCOS.flatMap((b) => (b.itens ?? []).map((i) => i.q));

export const TextosLaterais = () => {
  const f = useCurrentFrame();
  const mola = useMola();
  return (
    <>
      {BLOCOS.map((b) => {
        if (f < b.de || f > b.ate + 9) return null;
        const fora = rampa(f, b.ate, b.ate + 8);
        const linha = (i: number) => mola(b.de + i * 4, 17, 150);
        const dir = b.lado === 'esq' ? -1 : 1;
        return (
          <div key={b.de} style={{position: 'absolute', left: b.lado === 'esq' ? 90 : 1318, top: b.itens ? 0 : 170, width: 530, height: b.itens ? 1050 : undefined, display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: 1 - fora, transform: `translateX(${dir * fora * 60}px)`}}>
            {[b.titulo, b.destaque].map((t, i) => (
              <div key={t} style={{fontFamily: TITULO, fontWeight: 700, fontSize: t.length > 14 ? 60 : 72, lineHeight: 1.1, letterSpacing: '-0.045em', whiteSpace: 'nowrap', color: i ? COR.lima : '#fff', opacity: Math.min(1, linha(i) * 1.5), transform: `translateY(${(1 - linha(i)) * 45}px)`}}>{t}</div>
            ))}
            {b.itens && (
              <div style={{marginTop: 40, display: 'flex', flexDirection: 'column', gap: 18}}>
                {b.itens.map((it) => {
                  const s = mola(it.q, 15, 170);
                  return (
                    <div key={it.texto} style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: CORPO, fontWeight: 600, fontSize: 31, whiteSpace: 'nowrap', color: '#F4F4F5', opacity: Math.min(1, s * 1.5), transform: `translateX(${dir * (1 - s) * 60}px)`}}>
                      <div style={{width: 62, height: 62, borderRadius: 18, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#18181B', border: '1.5px solid rgba(212,255,0,0.45)', color: COR.lima, transform: `scale(${s})`}}>
                        <Icone nome={it.icone} t={31} />
                      </div>
                      {it.texto}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
};

/** Capítulo atual no canto superior esquerdo, com progresso em segmentos. */
export const Capitulo = ({fim}: {fim: number}) => {
  const f = useCurrentFrame();
  const mola = useMola();
  const i = CAPITULOS.findLastIndex((c) => f >= c.q);
  const s = mola(CAPITULOS[Math.max(0, i)].q, 18, 140);
  const op = rampa(f, 6, 20) * (1 - rampa(f, Q('marca') - 8, Q('marca')));
  if (i < 0 || op === 0) return null;
  return (
    <div style={{position: 'absolute', left: 90, top: 44, opacity: op * 0.9, fontFamily: CORPO, fontSize: 23, color: '#E4E4E7'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <Simbolo altura={28} cor={COR.lima} />
        <span style={{color: '#8B8B94', fontWeight: 600}}>{`0${i + 1}`}</span>
        <span style={{fontWeight: 600, opacity: s, transform: `translateY(${(1 - s) * 14}px)`}}>{CAPITULOS[i].titulo}</span>
      </div>
      <div style={{display: 'flex', gap: 6, marginTop: 13}}>
        {CAPITULOS.map((c, n) => (
          <div key={c.titulo} style={{width: 44, height: 4, borderRadius: 2, overflow: 'hidden', background: 'rgba(255,255,255,0.16)'}}>
            <div style={{width: `${100 * rampa(f, c.q, CAPITULOS[n + 1]?.q ?? fim)}%`, height: '100%', background: COR.lima}} />
          </div>
        ))}
      </div>
    </div>
  );
};

const LINHAS = CENAS_YT.flatMap((c) => {
  const linhas: Palavra[][] = [[]];
  for (const p of c.palavras) {
    const atual = linhas.at(-1)!;
    const letras = atual.map((x) => x.texto).join(' ').length;
    const ultima = atual.at(-1)?.texto ?? '';
    if (atual.length && (letras + p.texto.length > 66 || /[.?!:]$/.test(ultima) || (letras > 24 && /,$/.test(ultima)))) linhas.push([p]);
    else atual.push(p);
  }
  return linhas;
});

/** Legenda limpa, uma linha por vez, na base da tela. */
export const LegendaYT = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const i = LINHAS.findLastIndex((l) => t >= l[0].inicio - 0.08);
  if (i < 0) return null;
  const l = LINHAS[i];
  const fim = Math.min(l.at(-1)!.fim + 0.5, LINHAS[i + 1] ? LINHAS[i + 1][0].inicio - 0.08 : Infinity);
  if (t > fim) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 38, display: 'flex', justifyContent: 'center'}}>
      <div style={{padding: '9px 26px 11px', borderRadius: 14, background: 'rgba(9,9,11,0.78)', fontFamily: CORPO, fontWeight: 600, fontSize: 35, color: '#F4F4F5', whiteSpace: 'nowrap', opacity: rampa(t, l[0].inicio - 0.08, l[0].inicio + 0.04)}}>
        {l.map((p) => p.texto).join(' ')}
      </div>
    </div>
  );
};
