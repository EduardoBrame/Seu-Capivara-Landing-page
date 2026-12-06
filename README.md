# Seu Capivara

Landing page de uma loja fictícia de produtos de capivara. Projeto autoral de estudo: design no Figma, código em React.

**Demo:** https://eduardobrame.github.io/Seu-Capivara-Landing-page/
**Design (Figma):** https://www.figma.com/design/Txooc5J1s5CqIN3YddP9G8?node-id=27-194

## O que tem na página

1. Hero em "cartão de papel" com a capivara andando da direita para a esquerda, em loop.
2. Letreiro que rola sozinho ("A maior loja de capivara do mundo").
3. Manifesto da marca com a capivara girando.
4. Vitrine com 4 produtos (camiseta, ecobag, caneca e pôster) com as montagens do Figma: estampa do Seu Capivara aplicada em foto de produto.
5. Sacola lateral: adicionar e remover itens, CEP com máscara e validação, frete, total e estado vazio.

## Stack e decisões

| Tema | Como foi feito |
|---|---|
| Base | React 19 + Vite 7, componentes de função e CSS Modules |
| Estado | `useReducer` + Context para a sacola; regras de frete em funções puras (`src/data/frete.js`) |
| Responsivo | Mobile first, CSS Grid/Flexbox, tipografia fluida com `clamp()` em vez de uma media query por aparelho |
| Acessibilidade | HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`), link "pular para o conteúdo", `<dialog>` nativo para a sacola, foco visível, `aria-invalid` e `aria-live` no CEP, `prefers-reduced-motion` para parar as animações |
| Qualidade | ESLint, testes com Vitest + Testing Library, CI no GitHub Actions (lint, testes e build) |

## Rodar na sua máquina

```bash
npm install
npm run dev      # servidor local
npm test         # testes
npm run build    # versão de produção em dist/
npm run deploy   # publica no GitHub Pages (branch gh-pages)
```

## Estrutura

```text
src/
  components/   um componente por pasta, cada um com seu .module.css
  context/      SacolaContext (estado da sacola)
  data/         produtos, frete e stickers (fonte única dos dados)
  __tests__/    testes de unidade e de interface
```

## Créditos

1. Imagens dos produtos: montagens feitas no Figma (estampa do Seu Capivara aplicada em fotos de produto), uso ilustrativo.
2. Stickers animados: GIPHY.
3. Loja e preços são fictícios: nada é vendido.
