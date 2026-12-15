# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Dois públicos com peso igual:
- **Clientes de pizzaria (fictícia):** pessoas, majoritariamente no celular, que querem ver o cardápio, pedir com rapidez, reservar mesa e acompanhar o pedido.
- **Recrutadores e avaliadores técnicos:** quem abre o link do portfólio para julgar a qualidade do produto e do código. O site precisa funcionar como pizzaria crível e como vitrine de competência fullstack.
- **Administradores da pizzaria:** operam pedidos, reservas, cardápio e outros admins no painel `/admin`.

## Product Purpose
Pizza House é um projeto fullstack de portfólio que simula o site de uma pizzaria: navegação SPA, cardápio, carrinho e pedidos, reservas, autenticação de usuários e painel administrativo. Sucesso: um cliente conclui um pedido sem atrito, e um avaliador percebe um produto coeso, completo e bem acabado.

## Positioning
Delivery rápido e prático: o caminho do cardápio ao pedido confirmado deve ser curto e claro. (Posicionamento escolhido pelo autor; não há outros diferenciais confirmados, como receitas ou histórico da casa.)

## Operating Context
- Frontend React + TypeScript + Vite (React Router, styled-components/`style.ts` por componente), hospedado na Vercel.
- Backend NestJS (REST, JWT, Swagger) no Render via Docker; MongoDB Atlas.
- Fluxos: cliente (cadastro, login, recuperação de senha, pedido, pagamento, confirmação, reserva) e admin (login separado, dashboard, pedidos, reservas, cardápio, admins).
- Seções da home: início, sobre, cardápio, app, newsletter, contato, FAQ flutuante.

## Capabilities and Constraints
- Toda a interface em português do Brasil (pt-BR) apenas.
- Mobile-first: o celular é o dispositivo principal; desktop, notebook e tablet também devem funcionar.
- Aviso do README: dados são de demonstração, podem ser apagados; não usar dados pessoais reais.
- Rota admin `cardápio` ainda é um placeholder (`<h1>Cardápio</h1>`); existe componente `Cardapio.tsx` no dashboard. Estado a decidir.
- Não decidido: metas de desempenho, meios de pagamento reais, políticas da pizzaria.

## Brand Commitments
Nome "Pizza House" e logos/fotos atuais em `Pizzaria-WebApp/src/share/` e `public/pizza.svg`. Direção visual não definida nesta etapa.

## Evidence on Hand
Deploy em https://pizzaria-trabuco.vercel.app, README com arquitetura, `arquitetura.drawio`, `image.png`. Não há depoimentos, métricas, preços reais nem fotos de clientes; não inventar.

## Product Principles
1. Do cardápio ao pedido confirmado no menor número de passos possível, no celular.
2. Cliente e admin são fluxos diferentes: o painel prioriza clareza e eficiência, o site público prioriza apetite e confiança.
3. Nada de fingir o que não existe: dados e conteúdo de demonstração devem ser tratados como tal.
4. O produto deve se sustentar sob olhar técnico: estados de erro, vazio e carregamento cuidados.

## Accessibility & Inclusion
Sem padrão formal exigido pelo autor; português do Brasil e uso confortável no celular são requisitos confirmados. Boa prática de contraste e navegação por teclado recomendada, não declarada como obrigação.
