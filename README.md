# Apollux · Vídeos de lançamento

Dois vídeos feitos em [Remotion](https://remotion.dev), com telas reais de [apollux.com.br](https://apollux.com.br), narração neural em PT-BR e legendas sincronizadas:

| Composição | Formato | Duração | Saída |
| --- | --- | --- | --- |
| `ApolluxReels` + `Capa` | 1080x1920, 30 fps | 58 a 65 s | `apollux-reels.mp4`, `capa.png` |
| `ApolluxYouTube` + `ThumbnailYouTube` | 1920x1080, 30 fps | 2:00 a 2:30 | `apollux-youtube.mp4`, `thumbnail-youtube.png` |

O banner do canal (`BannerYouTube`, 2560x1440) sai com `npm run render:banner`, e o carrossel de Ano Novo do Instagram (`PostAnoNovo`, 5 imagens 1080x1350) com `npm run render:ano-novo`. O post único (`PostFelizAnoNovo`) sai com `npm run render:feliz-ano-novo`, e o pôster geek ilustrado (`PostAnoDoCinema`) com `npm run render:ano-do-cinema`.

## Baixar pelo celular

Aba **Actions** → **Renderizar vídeos** → última execução → **Artifacts**. É preciso estar logado no GitHub.

## Rodar localmente

Requer Node 22+, Python 3.10+ e FFmpeg.

```bash
npm ci
npx playwright install chromium
pip install -r requirements.txt

npm run capturas   # telas do site  -> public/*.png
npm run narracao   # edge-tts       -> public/narracao.mp3, narracao.srt e src/data/narracao.json
npm run narracao:youtube  # idem, com roteiro-youtube.json -> narracao-youtube.*
npm run sfx        # efeitos e trilha -> public/sfx/*.wav
npm run studio     # pré-visualização
npm run render     # out/apollux-reels.mp4 e out/capa.png
npm run render:youtube    # out/apollux-youtube.mp4 e out/thumbnail-youtube.png
```

## O que editar

O Reels fica em `src/` e o YouTube em `src/youtube/` (janela e câmera em `Janela.tsx`, cartões, capítulos e legendas em `Textos.tsx`, cenas cheias em `Cenas.tsx`, volume da trilha em `YouTube.tsx`).

- **Texto da narração:** `roteiro.json` ou `roteiro-youtube.json`, depois `npm run narracao` ou `npm run narracao:youtube`. Cenas, legendas e efeitos se ajustam aos novos tempos. `{legenda|fala}` mostra um texto e fala outro. Algumas palavras disparam animações (`quandoFala` em `src/`); se uma delas sair do roteiro, o render avisa qual.
- **Voz:** no mesmo arquivo: `voz`, `rate`, `pitch` por frase, `pausaFrase` e `pausaBloco` (em segundos). O edge-tts não aceita SSML, então as pausas são silêncios inseridos entre as frases. Vozes PT-BR disponíveis: `pt-BR-ThalitaMultilingualNeural`, `pt-BR-FranciscaNeural` e `pt-BR-AntonioNeural`.
- **Cores, fontes e safe zones:** `src/tema.ts`.
- **Enquadramentos do telefone:** lista `TOMADAS` em `src/componentes/Aparelho.tsx`. **Demais cenas:** `src/cenas/`. **Simulação do post:** `src/componentes/DemoPost.tsx`. **Capa:** `src/Capa.tsx`.

## Telas internas (feed, catálogo, games, livros, salas)

As telas que exigem login ficam salvas no repositório. O GitHub Actions só recaptura as páginas públicas, para que posts de outras pessoas não entrem no vídeo sem revisão. Para atualizar, rode localmente e confira as imagens antes do commit:

```bash
APOLLUX_EMAIL=... APOLLUX_SENHA=... npm run capturas
```

As imagens `sala-*.png` e `desk-sala.jpg` vieram de uma sala real aberta para as capturas e não são refeitas pelo script, que nunca cria salas nem publica posts.
