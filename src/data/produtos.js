// Fonte única dos produtos: a vitrine e a sacola leem daqui.
// Vitrine de demonstração: produtos e preços ilustrativos, nada é vendido de verdade.
// Fotos reais do Unsplash (licença livre), carregadas direto da CDN deles.
const unsplash = (id, largura = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${largura}&q=75&auto=format&fit=crop`

export const produtos = [
  {
    id: 'quadro',
    tipo: 'quadro',
    nome: 'Quadro em Canvas 40 × 60 cm',
    selo: 'Mais vendido',
    descricao: 'Impressão fine art em tela de algodão, chassi de madeira de 3 cm. Chega pronto para pendurar.',
    preco: 189,
    foto: unsplash('1595017013941-cab3d4c8d02f'),
    alt: 'Quadro em canvas com a foto de uma capivara nadando em água verde',
    credito: { autor: 'Brian McGowan', url: 'https://unsplash.com/photos/P1-6ioOcGNU' },
  },
  {
    id: 'poster',
    tipo: 'poster',
    nome: 'Pôster Fotográfico A3',
    selo: 'Papel 200 g',
    descricao: 'Papel fotográfico fosco de 200 g, margem branca de 2 cm. Enviado em tubo rígido.',
    preco: 49,
    foto: unsplash('1716064554838-f9ae49db992b'),
    alt: 'Pôster com a foto de uma capivara deitada na grama perto da água',
    credito: { autor: 'Anna Roberts', url: 'https://unsplash.com/photos/g8OQxw5ZwyY' },
  },
  {
    id: 'calendario',
    tipo: 'calendario',
    nome: 'Calendário de Parede 2027',
    selo: 'Novidade',
    descricao: '12 meses, 12 fotos de capivaras em áreas protegidas do Brasil. Formato 30 × 42 cm, espiral metálica.',
    preco: 59,
    foto: unsplash('1604890532358-4029426b27af'),
    alt: 'Calendário de parede com a foto de uma capivara na grama da represa de Guarapiranga',
    credito: { autor: 'Jaime Dantas', url: 'https://unsplash.com/photos/WROg3LroIIU' },
  },
  {
    id: 'postais',
    tipo: 'postais',
    nome: 'Kit com 6 Cartões-Postais',
    selo: 'Kit',
    descricao: 'Seis fotos diferentes em papel couché de 300 g, 10 × 15 cm, verso pronto para escrever.',
    preco: 29,
    foto: unsplash('1701772164869-dfb2cac483dc', 500),
    alt: 'Cartões-postais empilhados com a foto de uma capivara olhando para a câmera',
    credito: { autor: 'Hoyoun Lee', url: 'https://unsplash.com/photos/oDsLyb_H92k' },
  },
]

export const formatarPreco = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })
