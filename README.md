# Apollux · Reels de lançamento

Vídeo vertical (1080x1920, 30 fps, 18 a 22 s) e capa feitos em [Remotion](https://remotion.dev), com telas reais de [apollux.com.br](https://apollux.com.br), narração neural em PT-BR e legendas sincronizadas palavra a palavra.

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
- **Cores, fontes e safe zones:** `src/tema.ts`.
- **Cenas:** `src/cenas/` e `src/componentes/Aparelho.tsx`. **Capa:** `src/Capa.tsx`.

## Telas internas (feed, catálogo, salas)

`tela2.png` a `tela5.png` exigem login e ficam salvas no repositório. O GitHub Actions só recaptura as páginas públicas, para que posts de outras pessoas não entrem no vídeo sem revisão. Para atualizar, rode localmente e confira as imagens antes do commit:

```bash
APOLLUX_EMAIL=... APOLLUX_SENHA=... npm run capturas
```
