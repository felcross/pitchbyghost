# Ghost Studio — Pitch Wizard

Apresentação de marketing em formato wizard: aperta "Começar", música
ambiente toca em loop, slides passam em ordem sequencial com controle
automático (pausável e navegável manualmente). Estático, multi-cliente,
sem backend.

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

Gera `out/` com HTML/CSS/JS puro — copia pra VPS e serve via Nginx
Proxy Manager, sem processo Node em produção.

## Adicionando um novo cliente/deck

1. Crie a pasta de assets: `public/decks/<slug-do-cliente>/img/` e
   `public/decks/<slug-do-cliente>/audio/`
2. Coloque as imagens (numeradas: `01.jpg`, `02.jpg`...) e o
   `.mp3` de música ambiente
3. Se a origem for PDF, converta antes com o script incluso:
   ```bash
   ./scripts/pdf-to-images.sh proposta-cliente.pdf public/decks/<slug>/img
   ```
   (requer `poppler-utils` — `sudo apt install poppler-utils` ou
   `brew install poppler`)
4. Crie `content/decks/<slug-do-cliente>.json`:
   ```json
   {
     "titulo": "Nome do Cliente — Proposta",
     "subtitulo": "Ghost Studio",
     "musica": "/decks/<slug>/audio/ambiente.mp3",
     "slides": [
       { "id": "01", "imagem": "/decks/<slug>/img/01.jpg", "duracao": 6 },
       { "id": "02", "imagem": "/decks/<slug>/img/02.jpg", "duracao": 8 }
     ]
   }
   ```
5. Rode `npm run build` de novo — a rota `/apresentacao/<slug-do-cliente>`
   é gerada automaticamente, sem precisar escrever código.

O `slug` do deck é sempre o nome do arquivo JSON (sem `.json`).

## Controles durante a apresentação

- Clique/toque nos botões na parte inferior, ou:
- **Espaço** — pausa/retoma
- **Seta direita** — próximo slide
- **Seta esquerda** — slide anterior

Os controles somem depois de alguns segundos parados e reaparecem ao
mover o mouse — pensado pra não poluir a tela durante uma reunião ao
vivo.

## O que é fixo vs. o que varia por cliente

**Fixo (marca Ghost Studio, não muda por deck):**
- Paleta de cores, tipografia, moldura do slide, estilo geral

**Varia por deck:**
- Título, subtítulo, imagens/slides, música, duração de cada slide

## Limitações conhecidas

- `duracao` de cada slide é definida manualmente no JSON — não tem
  detecção automática do "tempo ideal" por slide
- PDF precisa ser convertido em imagens antes (script incluso); não há
  renderização de PDF em tempo real no navegador
- Adicionar/editar um deck requer rebuild + redeploy (sem CMS)
