// Captura as telas reais da Apollux para public/: mobile (390x844 @3x) e desktop (1440x900 @2x, desk-*.jpg).
// Páginas públicas: sempre. Telas internas: só com APOLLUX_EMAIL e APOLLUX_SENHA no ambiente.
// Se uma captura falhar, a versão já salva em public/ é mantida.
import {chromium} from 'playwright';
import {existsSync, mkdirSync, renameSync, rmSync} from 'node:fs';
import {join} from 'node:path';

const URL_BASE = 'https://www.apollux.com.br';
const {APOLLUX_EMAIL: email, APOLLUX_SENHA: senha} = process.env;
const PUBLIC = join(import.meta.dirname, '..', 'public');
mkdirSync(PUBLIC, {recursive: true});

const navegador = await chromium.launch();
const contexto = await navegador.newContext({
  viewport: {width: 390, height: 844},
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  locale: 'pt-BR',
  timezoneId: 'America/Sao_Paulo',
  colorScheme: 'dark',
});

const opcoesDesktop = {
  viewport: {width: 1440, height: 900},
  deviceScaleFactor: 2,
  locale: 'pt-BR',
  timezoneId: 'America/Sao_Paulo',
  colorScheme: 'dark',
};
const desktop = await navegador.newContext(opcoesDesktop);

const falhas = [];
const so = process.argv.slice(2); // opcional: npm run capturas -- tela8.png tela9.png
const tarefa = async (arquivos, fn, ctx = contexto) => {
  if (so.length && arquivos[0] !== 'login' && !arquivos.some((a) => so.includes(a))) return;
  const pagina = await ctx.newPage();
  try {
    await fn(pagina, async (alvo, arquivo, opcoes = {}) => {
      const tmp = join(PUBLIC, `.tmp-${arquivo}`);
      if (arquivo.endsWith('.jpg')) Object.assign(opcoes, {type: 'jpeg', quality: 92});
      await alvo.screenshot({path: tmp, ...opcoes});
      renameSync(tmp, join(PUBLIC, arquivo));
      console.log(`ok  ${arquivo}`);
    });
  } catch (erro) {
    for (const a of arquivos) rmSync(join(PUBLIC, `.tmp-${a}`), {force: true});
    falhas.push(...arquivos);
    console.warn(`falhou ${arquivos.join(', ')}: ${erro.message.split('\n')[0]}`);
  } finally {
    await pagina.close();
  }
};

const abrir = async (pagina, rota) => {
  await pagina.goto(URL_BASE + rota, {waitUntil: 'load', timeout: 45_000});
  await pagina.evaluate(() => document.fonts.ready);
};

// Espera as imagens visíveis terminarem de carregar.
const imagensProntas = (pagina) =>
  pagina.waitForFunction(
    () =>
      [...document.images]
        .filter((i) => {
          const r = i.getBoundingClientRect();
          return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
        })
        .every((i) => i.complete && i.naturalWidth > 0),
    null,
    {timeout: 20_000},
  );

// Esconde o contador flutuante (ex.: "10/11"), que cobre os títulos das telas.
const esconderContador = (pagina) =>
  pagina.evaluate(() => {
    for (const b of document.querySelectorAll('button')) {
      if (/^\d+\/\d+$/.test(b.innerText.trim())) b.style.visibility = 'hidden';
    }
  });

// Sobe do texto até o card que o contém (358px de largura no layout mobile).
const card = async (pagina, texto) => {
  const alvo = await pagina.getByText(texto, {exact: true}).last().evaluateHandle((el) => {
    while (el && el.getBoundingClientRect().width < 350) el = el.parentElement;
    return el;
  });
  return alvo.asElement();
};

await Promise.all([
  tarefa(['tela1.png'], async (p, foto) => {
    await abrir(p, '/');
    await p.waitForTimeout(2500);
    await foto(p, 'tela1.png');
  }),
  tarefa(['desk-landing.jpg'], async (p, foto) => {
    await abrir(p, '/');
    await imagensProntas(p);
    await p.waitForTimeout(2500);
    await foto(p, 'desk-landing.jpg');
  }, desktop),
  tarefa(['desk-termos.jpg'], async (p, foto) => {
    await abrir(p, '/termos');
    await p.waitForTimeout(1500);
    await foto(p, 'desk-termos.jpg');
  }, desktop),
  tarefa(['card-disco.png'], async (p, foto) => {
    await abrir(p, '/');
    await p.waitForTimeout(1500);
    await p.getByText('Ouvir', {exact: true}).first().click();
    await p.getByText('Tocando', {exact: true}).waitFor();
    await p.waitForTimeout(1500);
    const disco = await card(p, 'Disco Voador');
    // O equalizador animado é posicionado sobre esta imagem: só serve o layout de 358x458.
    const {width, height} = await disco.boundingBox();
    if (Math.abs(width - 358) > 1 || Math.abs(height - 458) > 1) throw new Error(`layout diferente (${width}x${height})`);
    await foto(disco, 'card-disco.png');
  }),
]);

const internas = ['tela2.png', 'tela3.png', 'tela4.png', 'tela6.png', 'tela7.png', 'tela8.png', 'desk-feed.jpg', 'desk-catalogo.jpg', 'desk-games.jpg', 'desk-livros.jpg', 'desk-musica.jpg', 'desk-salas.jpg', 'desk-criar.jpg'];
if (email && senha) {
  await tarefa(['login'], async (p) => {
    await abrir(p, '/');
    await p.waitForTimeout(1500);
    await p.fill('input[type=email]', email);
    await p.fill('input[type=password]', senha);
    await p.getByRole('button', {name: 'Entrar no Apollux'}).click();
    await p.waitForURL('**/feed**', {timeout: 30_000});
  });
  if (falhas.includes('login')) {
    falhas.push(...internas);
  } else {
    await Promise.all([
      tarefa(['tela2.png'], async (p, foto) => {
        await abrir(p, '/feed'); // Disco Voador no topo do feed
        await p.getByText('Atualizar publicações').waitFor({timeout: 30_000});
        await p.waitForTimeout(2500);
        await imagensProntas(p);
        await esconderContador(p);
        await foto(p, 'tela2.png');
      }),
      tarefa(['tela3.png'], async (p, foto) => {
        await abrir(p, '/feed?view=catalog'); // filmes e séries em alta
        await p.getByText('Duna: Parte Três').first().waitFor({timeout: 30_000});
        await p.mouse.move(195, 500);
        await p.mouse.wheel(0, 500);
        await p.waitForTimeout(2500);
        await imagensProntas(p);
        await esconderContador(p);
        await foto(p, 'tela3.png');
      }),
      tarefa(['tela4.png'], async (p, foto) => {
        await abrir(p, '/feed?view=catalog&tmdb=movie:1170608'); // "Comentar no Feed"
        const botao = p.getByRole('button', {name: 'Comentar no Feed'});
        await botao.waitFor({timeout: 30_000});
        await p.mouse.move(195, 500);
        await p.mouse.wheel(0, 900);
        await p.waitForTimeout(2500);
        await esconderContador(p);
        await foto(p, 'tela4.png');
      }),
      tarefa(['tela6.png'], async (p, foto) => {
        await abrir(p, '/games');
        await p.getByText('Grand Theft Auto V').first().waitFor({timeout: 30_000});
        await imagensProntas(p);
        await p.waitForTimeout(1500);
        await esconderContador(p);
        await foto(p, 'tela6.png');
      }),
      tarefa(['tela7.png'], async (p, foto) => {
        await abrir(p, '/books');
        await p.getByText('Frankenstein').first().waitFor({timeout: 30_000});
        await p.mouse.move(195, 600);
        await p.mouse.wheel(0, 620);
        await p.waitForTimeout(2500);
        await imagensProntas(p);
        await esconderContador(p);
        await foto(p, 'tela7.png');
      }),
      // Formulário "Criar sala" só preenchido: nunca clica em "Criar e entrar".
      tarefa(['tela8.png'], async (p, foto) => {
        await abrir(p, '/rooms');
        await p.getByText('Entrar na sala').first().waitFor({timeout: 30_000});
        await p.getByText('Criar sala', {exact: true}).first().click();
        const modal = p.getByRole('dialog');
        await modal.getByPlaceholder(/lançamento de sexta/).fill('Resenha & Game da Nova Geração');
        await modal.getByText('Games', {exact: true}).click({timeout: 8000});
        await p.evaluate(() => document.activeElement?.blur());
        await p.waitForTimeout(1500);
        await esconderContador(p);
        await foto(p, 'tela8.png');
      }),
    ]);
    const logado = await navegador.newContext({...opcoesDesktop, storageState: await contexto.storageState()});
    const simples = (arquivo, rota, texto, rolar = 0) =>
      tarefa([arquivo], async (p, foto) => {
        await abrir(p, rota);
        await p.getByText(texto).first().waitFor({timeout: 30_000});
        if (rolar) {
          await p.mouse.move(850, 600);
          await p.mouse.wheel(0, rolar);
        }
        await p.waitForTimeout(3000);
        await imagensProntas(p);
        await esconderContador(p);
        await foto(p, arquivo);
      }, logado);
    await Promise.all([
      simples('desk-feed.jpg', '/feed', 'Atualizar publicações'),
      simples('desk-catalogo.jpg', '/feed?view=catalog', 'Duna: Parte Três', 260),
      simples('desk-games.jpg', '/games', 'Grand Theft Auto V'),
      simples('desk-livros.jpg', '/books', 'Frankenstein', 480),
      simples('desk-musica.jpg', '/music', 'Resenha 011'),
    ]);
    await Promise.all([
      simples('desk-salas.jpg', '/rooms', 'Entrar na sala'),
      tarefa(['desk-criar.jpg'], async (p, foto) => {
        await abrir(p, '/rooms');
        await p.getByText('Entrar na sala').first().waitFor({timeout: 30_000});
        await p.getByText('Criar sala', {exact: true}).first().click();
        const modal = p.getByRole('dialog');
        await modal.getByPlaceholder(/lançamento de sexta/).fill('Resenha & Game da Nova Geração');
        await modal.getByText('Games', {exact: true}).click({timeout: 8000});
        await p.evaluate(() => document.activeElement?.blur());
        await p.waitForTimeout(1500);
        await esconderContador(p);
        await foto(p, 'desk-criar.jpg');
      }, logado),
    ]);
  }
} else {
  console.log('APOLLUX_EMAIL/APOLLUX_SENHA ausentes: mantendo as telas internas já salvas.');
}
await navegador.close();

// As capturas sala-*.png e desk-sala.jpg vêm de uma sala real aberta uma única vez; não são refeitas aqui.
const necessarias = [
  'sala-lista.png',
  'sala-palco.png',
  'sala-controles.png',
  'sala-chat.png',
  'desk-sala.jpg',
  'desk-landing.jpg',
  'desk-termos.jpg',
  'tela1.png', 'card-disco.png', ...internas];
const ausentes = necessarias.filter((a) => !existsSync(join(PUBLIC, a)));
if (ausentes.length) {
  console.error(`Faltam telas em public/: ${ausentes.join(', ')}`);
  process.exit(1);
}
if (falhas.length) console.warn(`Usando a versão salva de: ${falhas.join(', ')}`);
