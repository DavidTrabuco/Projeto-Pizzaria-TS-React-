---
name: Pizza House
description: Pizzaria de delivery rápido: forno aceso, creme quente, laranja de brasa. Escuro, quente e direto ao pedido.
colors:
  forno: "#140c09"
  forno-elevado: "#1e1310"
  forno-alto: "#2a1b16"
  borda-brasa: "#4a3128"
  massa: "#f6ead9"
  massa-suave: "#cdbcaa"
  massa-apagada: "#a8957f"
  brasa: "#ff7a1a"
  brasa-forte: "#ff9340"
  brasa-funda: "#c2410c"
  tinta-sobre-brasa: "#1a0d08"
  tomate: "#ff7b66"
  manjericao: "#9ccf86"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2.75rem, 8vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2rem, 4.5vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.01em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "20px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.brasa}"
    textColor: "{colors.tinta-sobre-brasa}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.brasa-forte}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.massa}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "48px"
  input:
    backgroundColor: "{colors.forno-elevado}"
    textColor: "{colors.massa}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
    height: "48px"
  card-prato:
    backgroundColor: "{colors.forno-elevado}"
    textColor: "{colors.massa}"
    rounded: "{rounded.lg}"
    padding: "16px"
  chip-categoria:
    backgroundColor: "transparent"
    textColor: "{colors.massa-suave}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "40px"
  chip-categoria-ativo:
    backgroundColor: "{colors.brasa}"
    textColor: "{colors.tinta-sobre-brasa}"
---

# Design System: Pizza House

## Overview

**Creative North Star: "A Boca do Forno"**

Pizza House é o site de uma pizzaria que vive de pedido rápido. A interface se comporta como a cozinha ao fim da tarde: ambiente escuro e quente, uma única cor viva (o laranja da brasa) e o creme da massa como texto. Tudo o que não ajuda a chegar do cardápio ao pedido confirmado fica em segundo plano. O brilho existe onde há ação.

O sistema parte da identidade que o projeto já tinha (fundo marrom-avermelhado quase preto, laranja de brasa, fotos quentes de forno) e a disciplina: uma só cor de ação, um só tipo de botão primário, tipografia com voz própria (serifa macia nos títulos, sans geométrica legível no resto) e movimento só onde comunica estado. Português do Brasil em toda a interface, pensado primeiro para o polegar no celular.

Rejeições confirmadas: nada de gradiente em texto, brilho neon em volta de divisores, vidro fosco decorativo, rótulos em caixa-alta com espaçamento largo acima de títulos, emojis no lugar de ícones, nem textos de template em inglês (barista, steaks, burgers).

**Key Characteristics:**
- Escuro quente por padrão (uso: celular, fim de tarde, mãos ocupadas), nunca preto puro nem cinza neutro.
- Uma cor de ação (brasa); vermelho só para erro e perigo.
- Títulos em serifa macia, interface em sans legível; sem monoespaçada decorativa.
- Superfícies planas separadas por borda e tom, sombra só em camadas flutuantes (modal, carrinho, FAQ).
- Alvos de toque de 44px ou mais; foco sempre visível.

## Colors

Paleta de forno: marrons profundos, creme quente, um laranja vivo.

### Primary
- **Brasa** (#ff7a1a): única cor de ação. Botão primário, chip ativo, preço, links de ação, anel de foco. O texto sobre ela é sempre **Tinta sobre Brasa** (#1a0d08), nunca branco (branco sobre este laranja dá cerca de 2,6:1).
- **Brasa Forte** (#ff9340): hover e estado pressionado do primário; texto de link sobre fundo escuro.
- **Brasa Funda** (#c2410c): uso raro, como fundo de selo ou borda de destaque quando o laranja vivo gritaria.

### Neutral
- **Forno** (#140c09): fundo da página.
- **Forno Elevado** (#1e1310): cards, campos, painéis.
- **Forno Alto** (#2a1b16): hover de card, cabeçalho de tabela, camada sobreposta.
- **Borda de Brasa** (#4a3128): bordas e divisores.
- **Massa** (#f6ead9): texto principal e títulos (contraste ~15:1 sobre Forno).
- **Massa Suave** (#cdbcaa): texto secundário (~9:1).
- **Massa Apagada** (#a8957f): metadados e placeholders (~6:1; nunca abaixo disso).

### Semantic
- **Tomate** (#ff7b66): erro, perigo, ação destrutiva. Sempre acompanhado de texto ou ícone.
- **Manjericão** (#9ccf86): sucesso e status "entregue".

### Named Rules
**A Regra da Brasa Única.** Laranja é a única cor de ação. Se dois elementos na tela são laranja vivo, um deles está errado.
**A Regra do Texto Escuro Sobre Laranja.** Botão laranja leva texto Tinta, nunca branco.

## Typography

**Display / Title Font:** Young Serif (com Georgia, serif). Serifa macia e calorosa; peso único, então a hierarquia vem de tamanho.
**Body / Label Font:** Figtree Variable (com system-ui, sans-serif). Legível em tela pequena, números bonitos.

### Hierarchy
- **Display** (400, `clamp(2.75rem, 8vw, 5.5rem)`, 1.0, -0.02em): só o título da home.
- **Headline** (400, `clamp(2rem, 4.5vw, 3rem)`, 1.1): título de página e de seção.
- **Title** (400, 1.375rem, 1.25): nome de prato, título de card e de modal.
- **Body** (400, 1rem, 1.6, medida máx. 65ch): texto corrido.
- **Label** (600, 0.875rem, 0.01em, caixa normal): rótulos de campo, botões, chips, abas.

### Named Rules
**A Regra do Sem Eyebrow.** Nenhum rótulo pequeno em caixa-alta acima de título. O título já diz onde você está.
**A Regra dos Números Alinhados.** Preços e totais usam `tabular-nums`.

## Layout

Mobile-first. Contêiner de leitura até 72rem; páginas de formulário e pedido até 32rem (formulário) e 48rem (pedido). Espaçamento em escala de 4px; respiro entre seções de 96px no desktop e 56px no celular. Grid de pratos: 1 coluna até 480px, 2 colunas até 1024px, 3 acima. Breakpoints: 640px, 768px, 1024px. Admin: barra lateral fixa a partir de 1024px; abaixo, navegação em faixa horizontal no topo.

## Elevation & Depth

Camadas tonais, não sombras. Card = Forno Elevado + borda de brasa. Só elementos que flutuam sobre a página (modal, carrinho, painel de FAQ, botão de ajuda) têm sombra.

**Shadow Vocabulary**
- `flutuante`: `0 12px 32px -8px rgb(0 0 0 / 0.6)`, para modal, carrinho e painel de FAQ.

### Named Rules
**A Regra do Sem Halo.** Nada de sombra colorida sem deslocamento em volta de botões, divisores ou textos.

## Shapes

Cantos suaves e consistentes: 12px em botões e campos, 20px em cards e modais, pílula em chips e no contador do carrinho. Fotos de prato ocupam o topo do card com o mesmo raio. Sem máscaras geométricas.

## Components

### Buttons
- **Primário:** Brasa com texto Tinta, 48px de altura, 12px de raio, rótulo em caixa normal e peso 600. Hover clareia para Brasa Forte; pressionado afunda 1px; foco com anel de 2px em Massa e 2px de afastamento. Desativado: 45% de opacidade e cursor padrão.
- **Secundário:** transparente com borda de brasa e texto Massa; hover troca a borda por Brasa.

### Chips de categoria
Pílula de 40px; ativo vira Brasa/Tinta. Rolam na horizontal no celular, sem quebrar linha.

### Cards de prato
Foto em 4:3, nome em Title, descrição curta em Massa Suave (2 linhas no máximo), preço em Brasa com `tabular-nums` e botão primário "Adicionar". Sem elevação no hover; a borda muda para Brasa.

### Inputs
Forno Elevado, borda de brasa, 48px, 12px de raio. Label sempre visível acima (nunca só placeholder), ligada ao campo por `htmlFor`. Foco: borda Brasa mais anel de 2px. Erro: borda e mensagem em Tomate, associada com `aria-describedby`.

### Navigation
Barra fixa translúcida só no topo, links em Massa com sublinhado de 2px em Brasa no item ativo. No celular, menu em tela cheia com alvos de 48px, fechável por Esc.

### Modal / Carrinho
Camada Forno Elevado, raio 20px, sombra `flutuante`, `role="dialog"` com título associado, foco preso e devolvido, fecha com Esc.

## Do's and Don'ts

### Do:
- **Do** usar Brasa (#ff7a1a) só para a ação principal de cada tela.
- **Do** manter 44px de alvo de toque como mínimo e 48px nos botões e campos.
- **Do** escrever todo texto de interface em português do Brasil, com verbo de ação nos botões ("Adicionar ao pedido", "Reservar mesa").
- **Do** dar a cada formulário label visível, mensagem de erro que diz o problema e como corrigir, e estado de envio.
- **Do** respeitar `prefers-reduced-motion`: troca de movimento por fade curto.

### Don't:
- **Don't** usar texto com gradiente, divisores com brilho neon, vidro fosco decorativo ou `animate-pulse` em título.
- **Don't** usar emoji como ícone (🛒, ⚠️, 👁️, ✕ em texto); use SVG em traço único de 1.75px.
- **Don't** colocar texto branco sobre Brasa.
- **Don't** usar rótulos em caixa-alta com espaçamento largo acima de títulos, nem fonte monoespaçada como enfeite.
- **Don't** deixar textos de outro negócio (barista, steaks, burgers, "Kava Beans", "Fredoka One") no site.
