export type Category = 'entradas' | 'sopas' | 'fondos' | 'postres' | 'bebidas'

export type DishTag = 'picante' | 'vegetariano' | 'recomendado' | 'tradicional'

export type Dish = {
  id: string
  name: string
  category: Category
  description: string
  price: number
  image: string
  tags: DishTag[]
  pairing?: string
  featured?: boolean
}

export const categoryLabels: Record<Category, string> = {
  entradas: 'Entradas',
  sopas: 'Sopas',
  fondos: 'Platos de fondo',
  postres: 'Postres',
  bebidas: 'Bebidas',
}

export const tagLabels: Record<DishTag, string> = {
  picante: 'Picante',
  vegetariano: 'Vegetariano',
  recomendado: 'Recomendado',
  tradicional: 'Tradicional',
}

export const dishes: Dish[] = [
  {
    id: 'rocoto-relleno',
    name: 'Rocoto Relleno',
    category: 'entradas',
    description:
      'Rocoto cusqueño relleno de carne sazonada, pasas y aceitunas, horneado y coronado con queso andino derretido.',
    price: 28,
    image:
      'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80',
    tags: ['picante', 'tradicional', 'recomendado'],
    pairing: 'Marida perfecto con una chicha morada bien fría.',
    featured: true,
  },
  {
    id: 'chiriuchu',
    name: 'Chiri Uchu',
    category: 'entradas',
    description:
      'Plato festivo del Cusco: cuy, charqui, torreja, queso, rocoto, cochayuyo y maíz tostado en una combinación única.',
    price: 45,
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    tags: ['tradicional', 'recomendado'],
    pairing: 'Acompáñalo con chicha de jora para la experiencia completa.',
  },
  {
    id: 'choclo-con-queso',
    name: 'Choclo con Queso',
    category: 'entradas',
    description:
      'Choclo cusqueño de grano grande, tierno y dulce, servido con queso fresco de Paruro.',
    price: 18,
    image:
      'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80',
    tags: ['vegetariano', 'tradicional'],
    pairing: 'Ideal con mate de muña.',
  },
  {
    id: 'anticuchos',
    name: 'Anticuchos',
    category: 'entradas',
    description:
      'Brochetas de corazón marinadas en ají panca y especias, a la parrilla, con papa dorada y salsa de ají.',
    price: 24,
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
    tags: ['picante', 'tradicional'],
    pairing: 'Una cerveza cusqueña bien helada.',
  },
  {
    id: 'sopa-de-quinua',
    name: 'Sopa de Quinua',
    category: 'sopas',
    description:
      'Sopa reconfortante de quinua andina con verduras frescas del valle, hierbas aromáticas y un toque de huacatay.',
    price: 22,
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80',
    tags: ['vegetariano', 'recomendado'],
    pairing: 'Perfecta para comenzar, con pan de Oropesa.',
    featured: true,
  },
  {
    id: 'chuno-lawa',
    name: "Ch'uño Lawa",
    category: 'sopas',
    description:
      'Crema espesa tradicional a base de chuño, con huevo, hierbabuena y ají amarillo. Un abrazo andino en cada cucharada.',
    price: 20,
    image:
      'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=900&q=80',
    tags: ['vegetariano', 'tradicional'],
    pairing: 'Acompaña con cancha serrana.',
  },
  {
    id: 'cuy-chactado',
    name: 'Cuy Chactado',
    category: 'fondos',
    description:
      'Cuy crocante dorado a la piedra, acompañado de papas nativas, mote, ensalada criolla y ají criollo.',
    price: 48,
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    tags: ['tradicional', 'recomendado'],
    pairing: 'Maridaje clásico con chicha de jora.',
    featured: true,
  },
  {
    id: 'trucha-urubamba',
    name: 'Trucha Frita del Urubamba',
    category: 'fondos',
    description:
      'Trucha fresca del Valle Sagrado, frita al punto perfecto, servida con papas andinas, arroz y ensalada.',
    price: 36,
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80',
    tags: ['tradicional', 'recomendado'],
    pairing: 'Acompaña con limonada de muña.',
    featured: true,
  },
  {
    id: 'lomo-saltado',
    name: 'Lomo Saltado',
    category: 'fondos',
    description:
      'Clásico salteado al wok con lomo fino, cebolla, tomate y ají amarillo, servido con papas doradas y arroz.',
    price: 38,
    image:
      'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=900&q=80',
    tags: ['recomendado'],
    pairing: 'Marida con un tinto joven o chicha morada.',
  },
  {
    id: 'chicharron-cusqueno',
    name: 'Chicharrón Cusqueño',
    category: 'fondos',
    description:
      'Cerdo confitado y dorado en su punto, con mote, papa nativa, zarza criolla y hierbabuena.',
    price: 34,
    image:
      'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=80',
    tags: ['tradicional'],
    pairing: 'El favorito del domingo con una cerveza helada.',
  },
  {
    id: 'queso-helado',
    name: 'Queso Helado',
    category: 'postres',
    description:
      'Postre tradicional andino de leche especiada con canela, clavo y coco, servido bien frío.',
    price: 16,
    image:
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80',
    tags: ['tradicional', 'recomendado'],
    pairing: 'Cierra la experiencia con un mate de manzanilla.',
  },
  {
    id: 'bunuelos',
    name: 'Buñuelos con Miel',
    category: 'postres',
    description:
      'Buñuelos esponjosos y dorados, bañados en miel de chancaca con anís y canela.',
    price: 14,
    image:
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80',
    tags: ['vegetariano', 'tradicional'],
    pairing: 'Perfectos con un emoliente caliente.',
  },
  {
    id: 'chicha-morada',
    name: 'Chicha Morada',
    category: 'bebidas',
    description:
      'Refresco de maíz morado cocido con piña, manzana, canela y clavo. Servida bien fría.',
    price: 10,
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80',
    tags: ['tradicional', 'vegetariano'],
  },
  {
    id: 'mate-de-coca',
    name: 'Mate de Coca',
    category: 'bebidas',
    description:
      'Infusión ancestral de hojas de coca, ideal para reconfortar y aclimatarse a la altura del Cusco.',
    price: 8,
    image:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80',
    tags: ['tradicional', 'vegetariano'],
  },
]

export const featuredDishes = dishes.filter((d) => d.featured)
