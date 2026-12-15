# Revisão do sistema Pizza House: crítica, auditoria e harden

Método: revisão única em contexto (o detector `impeccable detect` não rodou: o binário não está instalado no plugin). Base: leitura do código de todas as telas, capturas reais a 390×844 e 1280×800, medições por script no navegador, `vite build`, `tsc` e `eslint`. Isto é o estado **antes** das correções.

## 1. Crítica de UX e UI

**Veredito de especificidade:** o site é intercambiável. Gradiente laranja→vermelho em botão, título com gradiente de texto, divisor com brilho, cartões de vidro, rótulo mono em caixa-alta acima de cada título: o kit padrão de "template escuro com laranja". Pior, parte do conteúdo é de outro negócio (cafeteria, churrascaria), e o logotipo é o do desenvolvedor ("Dev Trabuco", azul sobre marrom).

### Nota de heurísticas (Nielsen)

| # | Heurística | Nota | Problema-chave |
|---|---|---|---|
| 1 | Visibilidade do status | 2 | Pedido é "confirmado" localmente quando a API recusa; adicionar ao carrinho não dá retorno |
| 2 | Correspondência com o mundo real | 2 | Menu e botões em inglês; "Kava Beans", "Barist", "Steaks", "Burgers" |
| 3 | Controle e liberdade | 2 | Modais sem Esc, sem foco preso; botão dentro de link |
| 4 | Consistência e padrões | 2 | 3 estilos de card, verde `#111e17` isolado, erro às vezes inline vermelho puro |
| 5 | Prevenção de erros | 2 | Data/hora com teclado bloqueado; sem aviso de total mínimo; carrinho inválido derruba a página |
| 6 | Reconhecer em vez de lembrar | 3 | Fluxo de pedido claro; filtros visíveis |
| 7 | Flexibilidade e eficiência | 2 | Cardápio e pedido repetem a lista de pratos; sem "repetir último pedido" |
| 8 | Estética e minimalismo | 2 | Efeitos decorativos em todo título; 5 animações de entrada em cascata |
| 9 | Recuperação de erros | 2 | Erros sem `aria`, 404 sem layout, sem "tentar novamente" |
| 10 | Ajuda e documentação | 3 | FAQ flutuante boa, mas sem Esc e sem foco |
| **Total** | | **22/40** | **Aceitável: precisa de trabalho significativo** |

### Problemas priorizados

**P0 (bloqueiam a tarefa)**
- F1. Cadastro/pedido quebra com dados corrompidos: `JSON.parse` do carrinho e `atob` do token sem proteção em `usePedidos.ts` e `useNavbar.ts` derrubam o app inteiro (tela branca).
- F2. Pedido "confirmado" mesmo quando a API devolve erro 401/422 (`confirmarComDadosLocais`): o cliente acha que pediu e a cozinha nunca recebe. *É mudança de fluxo: só proponho, não alterei.*

**P1 (graves)**
- F3. Marca errada: logotipo "Dev Trabuco" (azul) sobre fundo marrom, com 1,4 MB. Rodapé "Pizzaria David", texto "Pizzaria-Trabuco" e "Pizza House" convivem.
- F4. Conteúdo de template: "Quality Kava Beans with our Barist", "Fredoka One", "Steaks / Burgers / Coctails / Bar B Q", "5 star rated on TripAdvisor", "Fast Food Restaurant", foto de café em "Sobre". Contradiz o produto.
- F5. Home em inglês ("HELLO, NEW FRIEND", "WELCOME TO OUR PIZZARIA", "BOOK A TABLE"), menu de navegação em inglês. O produto exige pt-BR.
- F6. Hierarquia da home fraca: nenhum caminho direto para pedir. Os dois botões são "reservar" e "ver cardápio".
- F7. Pedido no celular: cartões de 176px empilhados um por linha (sobra metade da tela vazia), chips cortados, botão "Voltar" apertado.
- F8. Texto cinza sobre fundo escuro em links do rodapé (`text-gray-600`, ~2,4:1) e botão branco sobre laranja (~2,6:1).

**P2**
- F9. Gradiente de texto em 13 títulos, `drop-shadow` em 30 lugares, divisores com halo em 7, `animate-pulse` em título, vidro fosco em 13 superfícies.
- F10. Rótulo mono em caixa-alta acima de títulos (8 ocorrências).
- F11. Emojis como ícones (🛒 ⚠️ 👁️ 🙈 📸 🔥 ⏱ ✕) em 14 lugares.
- F12. Tipografia: só `system-ui`; sem voz própria; tamanhos soltos (`text-[13px]`, `text-xs`).
- F13. Cards do cardápio escondem descrição e preço antigo no celular; preço "R$ 45.00" com ponto.
- F14. Contato e rodapé com links mortos `href="#"`.

**P3**
- F15. Rodapé com larguras fixas (`w-[200px]`), cartão vermelho berrante.
- F16. `hover:scale` + `translate` em 42 lugares: tudo pula.
- F17. Admin: tabela sem rolagem horizontal no celular; sidebar fixa de 208px.

### Fortalezas
1. A fotografia do forno e das pizzas é calorosa e combina com a paleta.
2. A estrutura de código (hooks por tela, `ResultadoApi`, validadores com teste) é limpa e testada.
3. O FAQ é útil e bem escrito.

### Para onde cada ponto sobe
Visibilidade (F2, F-estados) → 3; Mundo real (F4, F5) → 3; Consistência (F9–F11) → 3; Estética (F9, F16) → 3; Controle (Esc/foco) → 3.

## 2. Audit técnico

| # | Dimensão | Nota | Achado principal |
|---|---|---|---|
| 1 | Acessibilidade | 1 | `lang="en"`, sem `<main>`, 0 `htmlFor` (campos sem label ligado), botões sem nome (hambúrguer, ✕, 🛒), modais sem papel de diálogo, `button` dentro de `a` |
| 2 | Performance | 1 | Imagens sem otimização: 4,7 MB (hero) + 3,2 MB + 2,1 MB + 1,6 MB + 1,4 MB (logo) + 1,0 MB; nenhuma com `loading="lazy"`; todo o CSS/JS em um chunk |
| 3 | Tema | 2 | Cores em hex soltas em ~40 classes arbitrárias; Tailwind sem tokens; só tema escuro (declara `light dark` mas não tem claro) |
| 4 | Responsivo | 3 | Sem rolagem horizontal em 10 rotas; alvos de toque abaixo de 44px (17 na home, 30 no menu, 22 no contato); pedido mal aproveita a tela |
| 5 | Integridade | 2 | `tsc` falha (`colItemTheme` não existe no rodapé), `eslint` passa; padrões repetidos de template |
| **Total** | | **9/20** | **Ruim: precisa de reforma séria** |

Detalhes úteis:
- Alvos pequenos medidos a 390px: botões do Home 42px, "Pedir agora" 28px, "Entendi" 32px, chips do pedido 38px, qty ± 24px.
- Movimento: `animate-fade-up` em cascata e `hover:scale` em todo botão; nenhum `prefers-reduced-motion`.
- Foco: sem estilo `:focus-visible` próprio; vários `focus:outline-none`.
- Título da aba "Pizzaria" em todas as rotas; sem `meta description`; `lang="en"`.
- Console: só o bloqueio do Analytics na rede da sandbox (não é bug do app).

## 3. Harden (estados de erro, textos longos, casos de borda)

| Caso | Situação | Risco |
|---|---|---|
| Carrinho corrompido no `localStorage` | `JSON.parse` sem try/catch | Tela branca (P0) |
| Token malformado | `atob(token.split('.')[1])` sem try/catch; `payload.nome.split` | Tela branca em toda página com navbar (P0) |
| API recusa o pedido (4xx ≠ 400/404) | Confirma localmente | Pedido fantasma (P0, fluxo) |
| API fora do ar no pedido | Redireciona para `/erro-500` e **perde** o formulário de pagamento | P1 |
| Nome de prato/cliente muito longo | Sem `truncate`/`break-words` em cards, carrinho e tabela admin | P2 |
| Muitos itens | Carrinho sem rolagem própria na lista; tabela admin sem paginação | P2 |
| Preço | `toFixed(2)` com ponto em vez de `Intl` pt-BR | P2 |
| Estado vazio | Carrinho e admin têm; filtro de categoria sem resultado não | P3 |
| Offline/lento | Sem skeleton nem aviso no menu admin | P3 |
| 404 | Página sem navbar, botão dentro de link | P3 |

## 4. Melhorias agrupadas

**Layout**: grid de pratos 1/2/3 colunas e chips roláveis no pedido; contêiner e ritmo de espaçamento consistentes; admin com navegação horizontal no celular; rodapé fluido; `main` como landmark.
**Typeset**: Young Serif (títulos) + Figtree (texto), escala fluida, medida ≤ 65ch, rótulos em caixa normal, números tabulares, preços com `Intl.NumberFormat('pt-BR')`.
**Colorize**: tokens `forno/massa/brasa/tomate/manjericão` no `@theme`; botão primário sólido com texto escuro; elimina gradiente de texto, halos, verde `#111e17`, cinza ilegível.
**Animate**: uma entrada orquestrada na home; hover só em cor/borda; `prefers-reduced-motion` substituindo movimento por fade curto; transições 150–300ms com ease-out exponencial.
**Delight**: aviso "adicionado" no botão do prato; contador do carrinho que reage; selo "quentinha" no 404; texto de hero com sabor ("A pizza que chega quente").

## 5. Decisões que dependem de você (mudam fluxo, não toquei)
1. **Confirmação local quando a API recusa**: trocar por mensagem de erro com "Tentar de novo" (recomendado).
2. **Perda do pagamento em erro 500**: manter na tela de pagamento com aviso, em vez de redirecionar.
3. **Rota `/admin/cardapio`** é só um `<h1>`; existe `Cardapio.tsx` pronto. Ligar a rota?
4. **Logotipo**: trocar o "Dev Trabuco" por um wordmark "Pizza House"? (mudança de marca).
5. **Login obrigatório para pedir** (hoje só descobre no carrinho): avisar já na tela de pedido ou permitir pedido como convidado?
