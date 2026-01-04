
import { Category, Product } from './types';

export const PRODUCTS: Product[] = [
  // --- QUEIJOS (Novos - Marca Uai) ---
  {
    id: 'q-uai-bolinha',
    name: 'Queijo Bolinha 180g',
    description: 'Pequenas bolinhas de queijo temperadas com ervas finas, ideais para petiscar.',
    price: 8.90,
    weight: '180g',
    category: Category.QUEIJOS,
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcJulcC-7sbFzbbDi-httoxy1iknxEs4npqA&s',
    origin: 'Minas Gerais',
    rating: 4.8,
    reviewsCount: 45
  },
  {
    id: 'q-uai-palito',
    name: 'Queijo Palito 180g',
    description: 'Queijo mussarela em formato de palito, super prático e saboroso para o dia a dia.',
    price: 8.90,
    weight: '180g',
    category: Category.QUEIJOS,
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSkaY3M2ZTT7mS8NaXLQBogskS74xQdFJX_w&s',
    origin: 'Minas Gerais',
    rating: 4.7,
    reviewsCount: 32
  },
  {
    id: 'q-uai-palito-condimentado',
    name: 'Queijo Palito Condimentado 180g',
    description: 'Palitos de mussarela temperados com ervas selecionadas para um sabor extra.',
    price: 8.90,
    weight: '180g',
    category: Category.QUEIJOS,
    imageUrl: 'https://cdn.dooca.store/103011/products/whatsapp-image-2024-09-02-at-154047_450x600+fill_ffffff+crop_center.jpeg?v=1725305732&webp=0',
    origin: 'Minas Gerais',
    rating: 4.9,
    reviewsCount: 28
  },

  // --- QUEIJOS (Novos - Laticínios Dourado) ---
  {
    id: 'q-dourado-minas-padrao',
    name: 'Queijo Dourado Minas Padrão 500g',
    description: 'O clássico Minas Padrão da Laticínios Dourado, textura macia e sabor suave.',
    price: 25.00,
    weight: '500g',
    category: Category.QUEIJOS,
    imageUrl: 'https://cdn.dooca.store/162162/products/jbsrqlf7iteyteql1x0nzfjrmmu6kj3xhlkh_640x640+fill_ffffff.jpeg?v=1733313984&webp=0',
    origin: 'Minas Gerais',
    rating: 4.9,
    reviewsCount: 67
  },
  {
    id: 'q-dourado-condimentado',
    name: 'Queijo Dourado Condimentado 500g',
    description: 'Queijo Dourado com mix de condimentos especiais, perfeito para tábuas de frios.',
    price: 25.00,
    weight: '500g',
    category: Category.QUEIJOS,
    imageUrl: 'https://dcdn-us.mitiendanube.com/stores/006/266/988/products/whatsapp-image-2025-11-29-at-14-32-27-4-0c3e1e11cf5184591b17644386168004-480-0.webp',
    origin: 'Minas Gerais',
    rating: 5.0,
    reviewsCount: 52
  },
  {
    id: 'q-dourado-coboco-prato',
    name: 'Queijo Dourado Cobocó Prato 500g',
    description: 'Queijo tipo prato Cobocó, cremoso e ideal para lanches e sanduíches gourmet.',
    price: 25.00,
    weight: '500g',
    category: Category.QUEIJOS,
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_808360-MLB77783085112_072024-O-frios-queijo-prato-coboco-mineiro-delicioso-peca-500g.webp',
    origin: 'Minas Gerais',
    rating: 4.8,
    reviewsCount: 41
  },
  {
    id: 'q-dourado-meia-lua-duetto',
    name: 'Queijo Dourado Meia Lua Duetto',
    description: 'Combinação perfeita de dois sabores em um único queijo meia lua.',
    price: 25.00,
    weight: 'Aprox. 450g',
    category: Category.QUEIJOS,
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdniAyAkLQlm8Gy_fDA0xW2vgwY3KirBVEPw&s',
    origin: 'Minas Gerais',
    rating: 5.0,
    reviewsCount: 89
  },
  {
    id: 'q-dourado-meia-lua',
    name: 'Queijo Dourado Meia Lua',
    description: 'Tradicional queijo meia lua mineiro, curado na medida certa.',
    price: 25.00,
    weight: 'Aprox. 450g',
    category: Category.QUEIJOS,
    imageUrl: 'https://laticiniosdourado.com.br/wp-content/uploads/2018/10/MINAS-PADR%C3%83O-800x600.jpg',
    origin: 'Minas Gerais',
    rating: 4.9,
    reviewsCount: 104
  },
  {
    id: 'q-canastra-kg',
    name: 'Queijo Canastra',
    description: 'O legítimo queijo da Serra da Canastra. Preço especial por quilo.',
    price: 37.90,
    weight: 'Peça (Preço por kg)',
    category: Category.QUEIJOS,
    imageUrl: 'https://images.tcdn.com.br/img/img_prod/795791/queijo_da_canastra_tradicional_550g_roca_da_cidade_27_1_20200521005751.jpg',
    origin: 'Serra da Canastra, MG',
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 312
  },

  // --- DOCES ROCCA ---
  {
    id: 'd-rocca-tradicional',
    name: 'Doce de Leite Rocca Tradicional',
    description: 'O premiado doce de leite mineiro, receita de família com menos açúcar.',
    price: 23.00,
    weight: '400g',
    category: Category.DOCES,
    imageUrl: 'https://images.tcdn.com.br/img/img_prod/795791/doce_de_leite_tradicional_premiado_rocca_1_1_c037b5c7984cf756a56351bdc5a1b1e6.jpg',
    origin: 'Pouso Alegre, MG',
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 342
  },
  {
    id: 'd-rocca-cafe',
    name: 'Doce de Leite Rocca com Café',
    description: 'A combinação perfeita do doce de leite cremoso com o toque do café especial mineiro.',
    price: 23.00,
    weight: '400g',
    category: Category.DOCES,
    imageUrl: 'https://chegoudeminas.com.br/wp-content/uploads/2024/01/doce-de-leite-com-cafe-rocca-1.jpg',
    origin: 'Pouso Alegre, MG',
    rating: 4.9,
    reviewsCount: 88
  },
  {
    id: 'd-rocca-pistache',
    name: 'Doce de Leite Rocca com Pistache',
    description: 'Edição especial e sofisticada: o clássico Rocca com pedaços selecionados de pistache.',
    price: 29.00,
    weight: '400g',
    category: Category.DOCES,
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTefj2XDxYjQ4XO_FQAhplagR3LB2bIdKENoQ&s',
    origin: 'Pouso Alegre, MG',
    rating: 5.0,
    reviewsCount: 156
  },
  {
    id: 'd-rocca-coco',
    name: 'Doce de Leite Rocca com Coco',
    description: 'Textura aveludada com flocos de coco natural.',
    price: 23.00,
    weight: '400g',
    category: Category.DOCES,
    imageUrl: 'https://queijuh.com/media/catalog/product/cache/1/image/1000x1000/9df78eab33525d08d6e5fb8d27136e95/i/m/img_5597.jpg',
    origin: 'Pouso Alegre, MG',
    rating: 4.9,
    reviewsCount: 74
  },

  // --- DOCES CAPELA ---
  {
    id: 'd-capela-tradicional',
    name: 'Doce de Leite Capela 400g',
    description: 'Doce de leite tradicional em pote, textura firme e sabor marcante de fazenda.',
    price: 15.00,
    weight: '400g',
    category: Category.DOCES,
    imageUrl: 'https://dcdn-us.mitiendanube.com/stores/006/467/873/products/1000012678-aabbd2b5e0ce0a389f17631360147911-480-0.webp',
    origin: 'Minas Gerais',
    rating: 4.8,
    reviewsCount: 120
  },
  {
    id: 'd-capela-goiabada',
    name: 'Goiabada Capela Cascão 400g',
    description: 'Goiabada cascão cremosa, feita com a fruta selecionada.',
    price: 15.00,
    weight: '400g',
    category: Category.DOCES,
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_887993-MLB84416232657_052025-O.webp',
    origin: 'Minas Gerais',
    rating: 4.9,
    reviewsCount: 95
  },

  // --- OUTROS ---
  {
    id: 'q-trufado-requeijao',
    name: 'Queijo Trufado com Requeijão',
    description: 'Queijo recheado com requeijão cremoso. Derrete na boca.',
    price: 32.00,
    weight: '350g',
    category: Category.QUEIJOS,
    imageUrl: 'https://images.tcdn.com.br/img/img_prod/1282640/queijo_trufado_com_requeijo_600g_1_20251204142514_6f9adce417ba.png',
    origin: 'Minas Gerais',
    rating: 4.9,
    reviewsCount: 156
  },
  {
    id: 's-tradicional',
    name: 'Salame Premium Tradicional',
    description: 'Salame artesanal defumado naturalmente.',
    price: 11.90,
    weight: '200g',
    category: Category.SALAMES,
    imageUrl: 'https://http2.mlstatic.com/D_Q_NP_796438-MLA92493815097_092025-O.webp',
    origin: 'Minas Gerais',
    rating: 4.8,
    reviewsCount: 112
  },
  {
    id: 'f-bacon',
    name: 'Farofa Mineira de Bacon',
    description: 'Crocante, sequinha e com muito bacon.',
    price: 7.00,
    weight: '200g',
    category: Category.FAROFAS,
    imageUrl: 'https://p2.trrsf.com/image/fget/cf/940/0/images.terra.com/2023/11/15/797828062-farofa-de-bacon.jpg',
    origin: 'Minas Gerais',
    rating: 4.9,
    reviewsCount: 567
  }
];
