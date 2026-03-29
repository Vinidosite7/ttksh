export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  categorySlug: string;
  rating: number;
  reviews: number;
  sold: number;
  freeShipping: boolean;
  features: string[];
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
}

export const categories: Category[] = [
  { id: '1', name: 'Eletrônicos', slug: 'eletronicos', icon: 'Smartphone', productCount: 156 },
  { id: '2', name: 'Cozinha', slug: 'cozinha', icon: 'ChefHat', productCount: 243 },
  { id: '3', name: 'Casa', slug: 'casa', icon: 'Home', productCount: 189 },
  { id: '4', name: 'Informática', slug: 'informatica', icon: 'Monitor', productCount: 98 },
  { id: '5', name: 'Celulares', slug: 'celulares', icon: 'Phone', productCount: 67 },
  { id: '6', name: 'Eletrodomésticos', slug: 'eletrodomesticos', icon: 'Refrigerator', productCount: 112 },
];

export const products: Product[] = [
  {
    id: '1',
    slug: 'air-fryer-digital-5l',
    name: 'Air Fryer Digital 5L - 1500W Timer Automático',
    description: 'A Air Fryer Digital 5L é perfeita para preparar refeições saudáveis e deliciosas com até 80% menos gordura. Com capacidade de 5 litros, timer digital de 60 minutos e temperatura ajustável de 80°C a 200°C, você pode fritar, assar, grelhar e muito mais. Display LED touch, cesto antiaderente removível e receituário incluso.',
    price: 299.90,
    originalPrice: 449.90,
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1648655142287-3a40e8c5bf72?w=800&h=800&fit=crop',
    ],
    category: 'Cozinha',
    categorySlug: 'cozinha',
    rating: 4.8,
    reviews: 2847,
    sold: 5420,
    freeShipping: true,
    features: ['Capacidade 5L', 'Timer 60min', 'Display LED Touch', 'Antiaderente', '1500W'],
    inStock: true,
  },
  {
    id: '2',
    slug: 'fone-bluetooth-anc-premium',
    name: 'Fone Bluetooth ANC Premium - 40h Bateria',
    description: 'Fone de ouvido wireless premium com cancelamento ativo de ruído (ANC) e 40 horas de bateria. Driver de 40mm para áudio Hi-Fi, microfone embutido para chamadas cristalinas, dobrável e compacto. Conexão Bluetooth 5.3 e cabo auxiliar incluso.',
    price: 189.90,
    originalPrice: 349.90,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop',
    ],
    category: 'Eletrônicos',
    categorySlug: 'eletronicos',
    rating: 4.7,
    reviews: 1523,
    sold: 3210,
    freeShipping: true,
    features: ['ANC', '40h Bateria', 'Bluetooth 5.3', 'Dobrável', 'Microfone HD'],
    inStock: true,
  },
  {
    id: '3',
    slug: 'conjunto-panelas-ceramica-10-pecas',
    name: 'Conjunto de Panelas Cerâmica 10 Peças Antiaderente',
    description: 'Kit completo de panelas com revestimento cerâmico antiaderente ecológico. Inclui 2 frigideiras, 3 panelas com tampa, 1 caçarola e 1 leiteira. Compatível com fogão a gás, elétrico e indução. Cabos ergonômicos resistentes ao calor.',
    price: 399.90,
    originalPrice: 599.90,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1584990347449-b7f36d7d3b51?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=800&h=800&fit=crop',
    ],
    category: 'Cozinha',
    categorySlug: 'cozinha',
    rating: 4.9,
    reviews: 892,
    sold: 1876,
    freeShipping: true,
    features: ['10 Peças', 'Cerâmica', 'Antiaderente', 'Indução', 'Ecológico'],
    inStock: true,
  },
  {
    id: '4',
    slug: 'smart-watch-fitness-pro',
    name: 'Smart Watch Fitness Pro - Monitor Cardíaco GPS',
    description: 'Relógio inteligente com GPS integrado, monitor cardíaco 24h, oxímetro e mais de 100 modos esportivos. Tela AMOLED 1.4", resistente à água 5ATM, bateria de 14 dias. Notificações, controle de música e muito mais.',
    price: 249.90,
    originalPrice: 399.90,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&h=800&fit=crop',
    ],
    category: 'Eletrônicos',
    categorySlug: 'eletronicos',
    rating: 4.6,
    reviews: 2156,
    sold: 4523,
    freeShipping: true,
    features: ['GPS', 'Monitor Cardíaco', 'AMOLED 1.4"', '5ATM', '100+ Esportes'],
    inStock: true,
  },
  {
    id: '5',
    slug: 'aspirador-robo-inteligente',
    name: 'Aspirador Robô Inteligente WiFi - Mapeamento 3D',
    description: 'Robô aspirador com mapeamento laser 3D, sucção potente de 4000Pa e função de passar pano. Controle por app, integração com Alexa e Google Home. Bateria de 150 minutos, retorno automático à base e sensores anti-queda.',
    price: 899.90,
    originalPrice: 1299.90,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1572307480813-ceb0e59d8325?w=800&h=800&fit=crop',
    ],
    category: 'Casa',
    categorySlug: 'casa',
    rating: 4.8,
    reviews: 743,
    sold: 1432,
    freeShipping: true,
    features: ['Mapeamento 3D', '4000Pa', 'WiFi', 'Alexa/Google', '150min'],
    inStock: true,
  },
  {
    id: '6',
    slug: 'cafeteira-expresso-automatica',
    name: 'Cafeteira Expresso Automática 19 Bar Inox',
    description: 'Máquina de café expresso automática com 19 bar de pressão, moedor integrado e sistema de leite. Prepara espresso, cappuccino, latte e muito mais. Tanque de 1.8L, display touch e aquecimento rápido de 25 segundos.',
    price: 1299.90,
    originalPrice: 1799.90,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=800&fit=crop',
    ],
    category: 'Cozinha',
    categorySlug: 'cozinha',
    rating: 4.9,
    reviews: 567,
    sold: 982,
    freeShipping: true,
    features: ['19 Bar', 'Moedor', 'Sistema de Leite', 'Display Touch', '1.8L'],
    inStock: true,
  },
  {
    id: '7',
    slug: 'luminaria-led-inteligente',
    name: 'Luminária LED Inteligente RGB WiFi - Controle por App',
    description: 'Luminária de mesa LED com 16 milhões de cores RGB, temperatura de branco ajustável e controle por smartphone. Compatível com Alexa e Google Home, timer programável e modo de leitura. Design minimalista e economia de energia.',
    price: 149.90,
    originalPrice: 249.90,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&h=800&fit=crop',
    ],
    category: 'Casa',
    categorySlug: 'casa',
    rating: 4.5,
    reviews: 432,
    sold: 876,
    freeShipping: false,
    features: ['16M Cores', 'WiFi', 'Alexa/Google', 'Timer', 'LED'],
    inStock: true,
  },
  {
    id: '8',
    slug: 'liquidificador-power-1200w',
    name: 'Liquidificador Power 1200W 12 Velocidades',
    description: 'Liquidificador profissional com motor de 1200W, 12 velocidades + pulsar e lâminas de aço inox. Copo de vidro temperado de 3L, tampa com dosador e base antideslizante. Ideal para sucos, vitaminas, sopas e muito mais.',
    price: 189.90,
    originalPrice: 279.90,
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&h=800&fit=crop',
    ],
    category: 'Cozinha',
    categorySlug: 'cozinha',
    rating: 4.7,
    reviews: 1234,
    sold: 2567,
    freeShipping: true,
    features: ['1200W', '12 Velocidades', 'Vidro 3L', 'Inox', 'Pulsar'],
    inStock: true,
  },
  {
    id: '9',
    slug: 'teclado-mecanico-rgb-gamer',
    name: 'Teclado Mecânico RGB Gamer - Switch Blue',
    description: 'Teclado mecânico para gamers com switches blue tácteis, iluminação RGB customizável por tecla e anti-ghosting. Construção em alumínio, apoio de pulso magnético removível e macro programável. Conexão USB-C.',
    price: 279.90,
    originalPrice: 399.90,
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&h=800&fit=crop',
    ],
    category: 'Informática',
    categorySlug: 'informatica',
    rating: 4.8,
    reviews: 892,
    sold: 1654,
    freeShipping: true,
    features: ['Mecânico', 'RGB', 'Switch Blue', 'Alumínio', 'USB-C'],
    inStock: true,
  },
  {
    id: '10',
    slug: 'umidificador-ultrassonico-4l',
    name: 'Umidificador Ultrassônico 4L Silencioso',
    description: 'Umidificador de ar ultrassônico com capacidade de 4 litros, operação silenciosa de apenas 30dB e autonomia de 40 horas. Aromaterapia, luz noturna colorida, desligamento automático e controle de intensidade da névoa.',
    price: 129.90,
    originalPrice: 199.90,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=800&fit=crop',
    ],
    category: 'Casa',
    categorySlug: 'casa',
    rating: 4.6,
    reviews: 567,
    sold: 1123,
    freeShipping: false,
    features: ['4L', 'Silencioso', 'Aromaterapia', 'Luz Noturna', '40h'],
    inStock: true,
  },
  {
    id: '11',
    slug: 'processador-alimentos-compact',
    name: 'Processador de Alimentos Compact 500W',
    description: 'Processador de alimentos compacto com motor de 500W e múltiplas funções. Inclui lâminas para fatiar, ralar, picar e amassar. Tigela de 2L, sistema de segurança e pés antideslizantes. Fácil de limpar e armazenar.',
    price: 159.90,
    originalPrice: 229.90,
    image: 'https://images.unsplash.com/photo-1594385208974-2e75f8d7bb48?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1594385208974-2e75f8d7bb48?w=800&h=800&fit=crop',
    ],
    category: 'Cozinha',
    categorySlug: 'cozinha',
    rating: 4.4,
    reviews: 345,
    sold: 678,
    freeShipping: true,
    features: ['500W', '2L', 'Multi-funções', 'Compacto', 'Fácil limpeza'],
    inStock: true,
  },
  {
    id: '12',
    slug: 'caixa-som-bluetooth-portatil',
    name: 'Caixa de Som Bluetooth Portátil 30W IPX7',
    description: 'Caixa de som portátil com 30W de potência, graves profundos e resistência à água IPX7. Bateria de 20 horas, TWS para pareamento duplo, microfone para chamadas e design compacto com alça de transporte.',
    price: 199.90,
    originalPrice: 299.90,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&h=800&fit=crop',
    ],
    category: 'Eletrônicos',
    categorySlug: 'eletronicos',
    rating: 4.7,
    reviews: 1876,
    sold: 3421,
    freeShipping: true,
    features: ['30W', 'IPX7', '20h Bateria', 'TWS', 'Portátil'],
    inStock: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.categorySlug === categorySlug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(p => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function formatPrice(price: number): string {
  return price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function calculateDiscount(originalPrice: number, price: number): number {
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function calculatePixPrice(price: number): number {
  return price * 0.95;
}
