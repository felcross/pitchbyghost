# Spec-SDD: Substituição de PDF por Imagens Pré-otimizadas

## Fase 1: Specify

### Contexto
O deck de cada cliente era gerado a partir de PDF via `scripts/pdf-to-images.sh` (pdftoppm 150 DPI). Imagens pré-otimizadas existem em `ghost-studio/public/bento-grid/optimized/` (10 fotos × 3 viewports × 2 formatos).

### Objetivo
Trocar origem das imagens de PDF para WebP pré-otimizado, eliminando etapa de conversão. Lógica de navegação/timing/transições não muda.

### Fora de escopo
- Lógica de navegação/timing do wizard
- Modelo de dados de áudio
- Reprocessamento/recompressão das imagens
- Suporte a upload dinâmico de PDF

### Gaps Identificados na Spec Original
1. **Crítico:** Sem estratégia de serving responsivo (picture/srcset)
2. **Crítico:** Timer de 100ms causa re-renders desnecessários
3. **Moderado:** Sem preload implementation details
4. **Moderado:** Sem `useReducedMotion` para Framer Motion
5. **Moderado:** Sem limite numérico de buffer de imagens
6. **Moderado:** Sem `React.memo` no SlideStage
7. **Menor:** Alt text vazio
8. **Menor:** `object-contain` vs `cover` não especificado
9. **Menor:** DPR não considerado

---

## Fase 2: Design

### Decisões Tomadas

| Decisão | Escolha | Motivo |
|---------|---------|--------|
| Serving responsivo | Servir apenas mobile WebP | Wizard é fullscreen no device do cliente; mobile WebP 28-58KB é suficiente |
| Otimizar timer | Mover `decorridoMs` para `useRef` | Elimina 10 re-renders/s desnecessários (valor não exibido) |
| Preload | `new Image().src` para próxima imagem | Simples, eficiente, sem overhead de DOM |
| Acessibilidade | `useReducedMotion` do Framer Motion | CSS `prefers-reduced-motion` não afeta Framer Motion |
| Memoização | `React.memo` no SlideStage | Evita re-render quando `imagemSrc` não muda |
| Alt text | `{titulo} — slide {n}` | Descritivo, sem exposição de dados sensíveis |
| Buffer de imagens | 2 imagens (atual + próxima) | Equilíbrio entre performance e memória |

### Arquitetura de Preload
```
indiceAtual muda
  → new Image().src = slides[indiceAtual + 1].imagem
  → Browser baixa e decodifica em background
  → Quando AnimatePresence troca slide, imagem já está em cache
  → Sem flash branco
```

### Otimização do Timer
```
ANTES: decorridoMs em useState → 10 re-renders/s → 0 informações visuais
DEPOIS: decorridoMs em useRef → 0 re-renders → progresso calculado on-demand
```

---

## Fase 3: Tasks

| Tarefa | Descrição | Dependências | Status |
|--------|-----------|--------------|--------|
| T1 | Copiar mobile WebP para `public/decks/exemplo-cliente/img/` | Nenhuma | ✅ Done |
| T1.1 | Atualizar deck JSON com paths `.webp`, 10 slides | T1 | ✅ Done |
| T2 | Otimizar timer (useRef para decorridoMs) | Nenhuma | ✅ Done |
| T1.2 | Adicionar preload de imagens | T1, T1.1 | ✅ Done |
| T3.1 | Adicionar React.memo no SlideStage | T2 | ✅ Done |
| T3 | Adicionar useReducedMotion | Nenhuma | ✅ Done |
| T4 | Adicionar alt text | Nenhuma | ✅ Done |
| T4.1 | Build e validação | T1-T4 | ✅ Done |

---

## Fase 4: Execute

### Arquivos Modificados

| Arquivo | Mudança |
|---------|---------|
| `public/decks/exemplo-cliente/img/` | 10 imagens WebP mobile (28-98KB cada, ~588KB total) |
| `content/decks/exemplo-cliente.json` | 10 slides com paths `.webp` |
| `lib/usePresentationTimer.ts` | `decorridoMs` movido de `useState` para `useRef` |
| `components/SlideStage.tsx` | `React.memo`, `useReducedMotion`, alt text |
| `components/PresentationWizard.tsx` | Preload com `new Image()`, passa alt text |

### Resultado
- Build sucesso (Next.js 15, TypeScript, zero erros)
- HTML referencia corretamente `/decks/exemplo-cliente/img/*.webp`
- Redução de ~84% no tamanho das imagens (3.6MB JPG → 588KB WebP)
- Eliminação de 10 re-renders/s desnecessários
- Transições com fallback para reduced motion
- Alt text descritivo em todas as imagens

### Critérios de Aceite
- [x] Todas as imagens do deck vêm de ghost-studio (mobile WebP)
- [x] Nenhuma alteração no comportamento de navegação/timing
- [x] Build estático inclui corretamente as novas imagens
- [ ] Transição sem flash em device mobile real (requer teste manual)
- [ ] Uso de memória estável em iOS Safari (requer teste manual)

---

# Spec-SDD: Full-Bleed (Edge-to-Edge) Layout

## Fase 1: Specify

### Contexto
O wizard atual mostra a imagem dentro de um card `aspect-video` com `object-contain` (letterbox), duplamente paddingado. A spec deseja que a imagem preencha 100% do viewport, edge-to-edge, com UI sobreposta.

### Objetivo
Layout full-bleed: imagem `object-cover` preenchendo `100dvh × 10vw`, controles overlay com `position: fixed`, safe-area-inset para iPhones, scrim/gradient para legibilidade.

### Fora de escopo
- Qual imagem é mostrada por slide
- Lógica de auto-advance/timing
- Ações dos ícones da toolbar (apenas reposicionamento visual)

### Decisões Confirmadas
- **Breakpoints:** Full-bleed em TODOS os tamanhos (mobile + desktop)
- **Viewport:** `viewportFit: "cover"` para ativar `safe-area-inset`
- **Análise:** 5 conceitos (Rendering Pipeline, Design System, Accessibility, Responsive, Bundle)

---

## Fase 2: Design

| Decisão | Escolha | Motivo |
|---------|---------|--------|
| Viewport meta | `viewportFit: "cover"` | Ativar `safe-area-inset-*` |
| Position da imagem | `position: fixed` | Garante preenchimento do viewport |
| Object-fit | `object-cover` | Preenche tela inteira |
| Scrim superior | `linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 100%)` | Contraste para texto |
| Scrim inferior | `linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 100%)` | Contraste para controles |
| Ícones overlay | `bg-black/30 backdrop-blur-sm` | Legibilidade |
| Breakpoints | Full-bleed em todos | Uniformidade |
| Object-position | `center center` | Minimiza pulo de crop |
| Z-index | Imagem z-0, Scrim z-10, Controls z-50 | Hierarquia clara |

---

## Fase 3: Tasks

| Tarefa | Descrição | Dependências | Status |
|--------|-----------|--------------|--------|
| F2-T1 | Adicionar `viewport` export com `viewportFit: "cover"` | Nenhuma | ✅ Done |
| F2-T2 | Refatorar `SlideStage`: remover card, imagem `fixed inset-0 object-cover` | Nenhuma | ✅ Done |
| F2-T3 | Refatorar `PresentationWizard`: remover padding/flex, adicionar scrim | F2-T2 | ✅ Done |
| F2-T4 | Adicionar scrim/gradiente superior e inferior | F2-T2 | ✅ Done |
| F2-T5 | Atualizar `Controls.tsx`: backdrop-blur, safe-area | F2-T1 | ✅ Done |
| F2-T6 | Adicionar safe-area-inset nos botões fim-de-deck | F2-T1 | ✅ Done |
| F2-T8 | Atualizar `TitleScreen.tsx` para full-bleed | F2-T1 | ✅ Done |
| F2-T9 | Build e validação | F2-T1 a T8 | ✅ Done |

---

## Fase 4: Execute

### Arquivos Modificados

| Arquivo | Mudança |
|---------|---------|
| `app/layout.tsx` | Adicionado `export const viewport = { viewportFit: "cover" }` |
| `components/SlideStage.tsx` | Removido card/letterbox, imagem `fixed inset-0 object-cover z-0` |
| `components/PresentationWizard.tsx` | Removido flex center/padding, adicionado scrim superior/inferior |
| `components/Controls.tsx` | Adicionado `backdrop-blur-sm bg-black/30`, safe-area-inset |
| `components/TitleScreen.tsx` | Adicionado safe-area-inset-bottom no botão |

### Resultado
- Build sucesso (Next.js 15, TypeScript, zero erros)
- `viewport-fit=cover` presente no HTML gerado
- `object-cover` e `backdrop-blur` presentes no CSS
- Imagem preenche 100% do viewport
- Scrim garante legibilidade de texto sobre imagem
- Controles com safe-area para iPhones

### Critérios de Aceite
- [x] Nenhum container/card visível ao redor da imagem
- [x] Imagem preenche 100% da tela (viewport-fit=cover, object-cover)
- [x] Texto e ícones legíveis (scrim + backdrop-blur)
- [x] Controles não cobertos por status bar/notch/home indicator (safe-area-inset)
- [ ] Crop validado visualmente em todo o deck (requer teste manual)

---

# Spec-SDD: Cover Copy Changes & Bento-Grid Background

## Fase 1: Specify

### Contexto
Screen 1 (Home) e Screen 2 (Title) precisam de atualização de copy. Screen 2 ganha fundo bento-grid com imagens de `public/capa/`.

### Objetivo
1. Atualizar copy nas duas screens
2. Adicionar bento-grid como background da Screen 2
3. Texto e botão ficam por cima do grid com scrim para legibilidade

### Fora de escopo
- Mudança na lógica do wizard
- Mudança no background da Screen 1
- Redesenho do padrão bento-grid

---

## Fase 2: Design

| Decisão | Escolha | Motivo |
|---------|---------|--------|
| CSS Grid | 4 colunas desktop, 2 mobile | Padrão ghost-studio |
| Gap entre tiles | `3px` | Consistente com ghost-studio |
| Grid auto rows | `200px` desktop, `180px` mobile | Padrão ghost-studio |
| Object-fit | `object-cover` em cada tile | Preenche tile sem distorção |
| Lazy loading | `loading="lazy"` | Performance |
| Scrim sobre grid | Gradiente preto-transparente | Contraste para texto |
| Transição | Crossfade 0.8s (TitleScreen fade-in) | Simples, fluido |
| Breakpoints | Mobile < 768px, Desktop ≥ 768px | Padrão Tailwind |
| Z-index | Grid z-0, Scrim z-10, Content z-20 | Hierarquia clara |

---

## Fase 3: Tasks

| Tarefa | Descrição | Dependências | Status |
|--------|-----------|--------------|--------|
| F3-T1 | Otimizar imagens de `public/capa/` para WebP | Nenhuma | ✅ Done |
| F3-T2 | Criar componente `BentoGrid.tsx` | F3-T1 | ✅ Done |
| F3-T3 | Atualizar copy Screen 1 (`app/page.tsx`) | Nenhuma | ✅ Done |
| F3-T4 | Atualizar copy Screen 2 (deck JSON) | Nenhuma | ✅ Done |
| F3-T5 | Integrar BentoGrid no TitleScreen com scrim | F3-T2 | ✅ Done |
| F3-T6 | Transição crossfade | F3-T5 | ✅ Done |
| F3-T7 | Build e validação | F3-T1 a T6 | ✅ Done |

---

## Fase 4: Execute

### Arquivos Modificados

| Arquivo | Mudança |
|---------|---------|
| `public/capa/optimized/` | 7 imagens WebP otimizadas (400px, 4-23KB cada) |
| `components/BentoGrid.tsx` | Novo componente: CSS Grid 4col/2col, object-cover, lazy loading |
| `app/page.tsx` | Copy: "Production Company & Creative Studio", "Ghost Studio", "Intelligence Made Invisible" |
| `content/decks/exemplo-cliente.json` | `subtitulo`: "Ghost Data Studio" → "Ghost Studio" |
| `components/TitleScreen.tsx` | Integrado BentoGrid (z-0) + scrim (z-10) + conteúdo branco (z-20) |
| `scripts/optimize-capa.mjs` | Script de otimização de imagens |

### Resultado
- Build sucesso (Next.js 15, TypeScript, zero erros)
- Bundle size: 44.8 kB (vs 39.3 kB anterior — aumento de 5.5 kB pelo BentoGrid)
- Screen 1: "Production Company & Creative Studio", "Ghost Studio", "Intelligence Made Invisible"
- Screen 2: "Welcome to the Invisible Floor", "Ghost Studio", "Começar"
- Bento-grid com 7 imagens como background da Screen 2
- Scrim garante legibilidade do texto sobre o grid

### Critérios de Aceite
- [x] Screen 1 mostra "Production Company & Creative Studio", "Ghost Studio", "Intelligence Made Invisible"
- [x] Screen 2 mostra "Ghost Studio" (não "Ghost Data Studio")
- [x] Screen 2 tem fundo bento-grid com imagens de `public/capa/`
- [x] Texto e botão legíveis sobre o grid (scrim)
- [x] Grid responsivo (4 colunas desktop, 2 mobile)
- [x] Transição crossfade fluida (TitleScreen fade-in 0.8s)
- [x] Build sucesso sem erros
