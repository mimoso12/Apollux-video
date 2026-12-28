# Apollux · Reels de lançamento

Comercial vertical de cerca de 1 minuto (1080x1920, 30 fps, 58 a 65 s) e capa feitos em [Remotion](https://remotion.dev), com telas reais de [apollux.com.br](https://apollux.com.br), narração neural em PT-BR e legendas sincronizadas palavra a palavra.

## Baixar pelo celular

Aba **Actions** → **Renderizar Reels** → última execução → **Artifacts**: `apollux-reels.mp4` e `capa.png`. É preciso estar logado no GitHub.

## Rodar localmente

Requer Node 22+, Python 3.10+ e FFmpeg.

```bash
npm ci
npx playwright install chromium
pip install -r requirements.txt

npm run capturas   # telas do site  -> public/*.png
npm run narracao   # edge-tts       -> public/narracao.mp3, narracao.srt e src/data/narracao.json
npm run sfx        # efeitos sonoros -> public/sfx/*.wav
npm run studio     # pré-visualização
npm run render     # out/apollux-reels.mp4 e out/capa.png
```

## O que editar

- **Texto da narração:** `roteiro.json`, depois `npm run narracao`. Cenas, legendas e efeitos se ajustam aos novos tempos. `{legenda|fala}` mostra um texto e fala outro. Algumas palavras disparam animações (`quandoFala` em `src/`); se uma delas sair do roteiro, o render avisa qual.
- **Voz:** no mesmo arquivo: `voz`, `rate`, `pitch` por frase, `pausaFrase` e `pausaBloco` (em segundos). O edge-tts não aceita SSML, então as pausas são silêncios inseridos entre as frases. Vozes PT-BR disponíveis: `pt-BR-ThalitaMultilingualNeural`, `pt-BR-FranciscaNeural` e `pt-BR-AntonioNeural`.
- **Cores, fontes e safe zones:** `src/tema.ts`.
- **Enquadramentos do telefone:** lista `TOMADAS` em `src/componentes/Aparelho.tsx`. **Demais cenas:** `src/cenas/`. **Simulação do post:** `src/componentes/DemoPost.tsx`. **Capa:** `src/Capa.tsx`.

## Telas internas (feed, catálogo, games, livros, salas)

As telas que exigem login ficam salvas no repositório. O GitHub Actions só recaptura as páginas públicas, para que posts de outras pessoas não entrem no vídeo sem revisão. Para atualizar, rode localmente e confira as imagens antes do commit:

```bash
APOLLUX_EMAIL=... APOLLUX_SENHA=... npm run capturas
```

As imagens `sala-*.png` vieram de uma sala real aberta uma única vez e não são refeitas pelo script, que nunca cria salas nem publica posts.
