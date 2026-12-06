// Fonte única dos produtos: a vitrine e a sacola leem daqui.
// Vitrine de demonstração: produtos e preços ilustrativos, nada é vendido de verdade.
// Imagens: montagens do Figma (estampa do Seu Capivara aplicada em foto de produto).
import camiseta from '../assets/produtos/camiseta.webp'
import ecobag from '../assets/produtos/ecobag.webp'
import caneca from '../assets/produtos/caneca.webp'
import poster from '../assets/produtos/poster.webp'

export const produtos = [
  {
    id: 'camiseta',
    nome: 'Camiseta Capivara Zen',
    selo: 'Mais vendida',
    descricao: 'Algodão 100% com estampa em silk à base d’água. Do P ao GG, modelagem unissex.',
    preco: 79.9,
    foto: camiseta,
    alt: 'Camiseta branca com a estampa da cabeça da capivara no peito',
  },
  {
    id: 'ecobag',
    nome: 'Ecobag Capivara Longa',
    selo: 'Novidade',
    descricao: 'Lona crua de 38 × 42 cm com alça reforçada. Cabe o notebook, a feira e a paz.',
    preco: 49.9,
    foto: ecobag,
    alt: 'Ecobag de lona crua com a capivara longa estampada',
  },
  {
    id: 'caneca',
    nome: 'Caneca Capivara 325 ml',
    selo: 'Presente',
    descricao: 'Porcelana branca. Vai no micro-ondas e na lava-louças, sem perder a calma.',
    preco: 54.9,
    foto: caneca,
    alt: 'Caneca branca de porcelana com a cabeça da capivara estampada',
  },
  {
    id: 'poster',
    nome: 'Pôster Capivara ao Sol',
    selo: 'Edição limitada',
    descricao: 'Impressão fine art A3 com moldura preta e paspatur. Foto real, capivara real.',
    preco: 119.9,
    foto: poster,
    alt: 'Pôster emoldurado com a foto de uma capivara de olhos fechados ao sol',
  },
]

export const formatarPreco = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
