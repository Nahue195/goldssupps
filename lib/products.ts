export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: "proteina" | "creatina" | "preentrenamiento";
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  sizes: string[];
  flavors: string[];
  description: string;
  descriptionLong: string;
  benefits: string[];
  ingredients: string;
  nutrition: {
    label: string;
    value: string;
    highlight?: boolean;
  }[];
};

export const products: Product[] = [
  {
    id: "1",
    slug: "aislado-de-suero",
    name: "Aislado de Suero (Whey Isolate)",
    shortName: "Aislado de Suero",
    category: "proteina",
    price: 54.0,
    rating: 4.9,
    reviewCount: 128,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&q=85&fit=crop",
    sizes: ["907g", "1.8kg", "4.5kg"],
    flavors: ["Chocolate", "Vainilla", "Natural"],
    description: "El estándar de oro de la recuperación.",
    descriptionLong:
      "Nuestro Aislado de Suero fue solo procesado mediante microfiltración de flujo cruzado para eliminar el exceso de grasa, colesterol y lactosa. El resultado es un producto de absorción ultra-rápida que entrega aminoácidos directamente a tus fibras musculares en el momento crítico post-entrenamiento.",
    benefits: [
      "25g de proteína pura por porción",
      "Menos de 1g de carbohidratos y grasas",
      "Perfil completo de aminoácidos esenciales (EAAs)",
    ],
    ingredients:
      "Aislado de proteína de suero de leche, cacao en polvo (chocolate), lecitina de soja, sucralosa.",
    nutrition: [
      { label: "Energía", value: "110 kcal" },
      { label: "Proteína", value: "25 g", highlight: true },
      { label: "Grasas Totales", value: "0.8 g" },
      { label: "Carbohidratos", value: "0.8 g" },
      { label: "Sodio", value: "50 mg" },
      { label: "BCAAs", value: "5.8 g" },
    ],
  },
  {
    id: "2",
    slug: "creatina-monohidratada",
    name: "Creatina Monohidratada",
    shortName: "Creatina Monohidratada",
    category: "creatina",
    price: 35.0,
    rating: 4.8,
    reviewCount: 97,
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=85&fit=crop",
    sizes: ["300g", "500g", "1kg"],
    flavors: ["Sin sabor"],
    description: "Fuerza máxima. Pureza comprobada.",
    descriptionLong:
      "Creatina monohidratada micronizada de grado farmacéutico. Sin aditivos, sin rellenos. Cada dosis de 5g entrega creatina pura para maximizar la fosfocreatina muscular y potenciar tu rendimiento en esfuerzos explosivos.",
    benefits: [
      "5g de creatina pura por porción",
      "Micronizada para mayor solubilidad",
      "Sin sabor — se mezcla con cualquier líquido",
    ],
    ingredients: "Creatina monohidratada micronizada (Creapure®).",
    nutrition: [
      { label: "Energía", value: "0 kcal" },
      { label: "Proteína", value: "0 g" },
      { label: "Grasas Totales", value: "0 g" },
      { label: "Carbohidratos", value: "0 g" },
      { label: "Creatina", value: "5 g", highlight: true },
    ],
  },
  {
    id: "3",
    slug: "proteina-vegana-cruda",
    name: "Proteína Vegana Cruda",
    shortName: "Proteína Vegana",
    category: "proteina",
    price: 48.0,
    rating: 4.7,
    reviewCount: 64,
    image: "https://images.unsplash.com/photo-1622484211366-c0da1c9de6b1?w=800&q=85&fit=crop",
    badge: "LEAFLORK VEGAN",
    sizes: ["750g", "1.5kg"],
    flavors: ["Chocolate", "Vainilla", "Cacao Cru"],
    description: "Planta pura. Rendimiento real.",
    descriptionLong:
      "Blend de proteína de guisante y arroz integral fermentado, certificado orgánico. Sin gluten, sin lactosa, sin soja. Perfil de aminoácidos completo con digestibilidad optimizada para atletas plant-based.",
    benefits: [
      "22g de proteína vegetal por porción",
      "Certificado orgánico y vegano",
      "Alto en hierro y aminoácidos esenciales",
    ],
    ingredients:
      "Proteína de guisante aislada, proteína de arroz integral fermentado, cacao orgánico en polvo, inulina de achicoria, stevia.",
    nutrition: [
      { label: "Energía", value: "130 kcal" },
      { label: "Proteína", value: "22 g", highlight: true },
      { label: "Grasas Totales", value: "2.5 g" },
      { label: "Carbohidratos", value: "5 g" },
      { label: "Fibra", value: "2 g" },
      { label: "Hierro", value: "4 mg" },
    ],
  },
  {
    id: "4",
    slug: "neon-pump-pre",
    name: "Neon Pump Pre-Entrenamiento",
    shortName: "Neon Pump Pre",
    category: "preentrenamiento",
    price: 42.0,
    rating: 4.9,
    reviewCount: 211,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=85&fit=crop",
    sizes: ["300g"],
    flavors: ["Sandía", "Limón", "Frutas del Bosque"],
    description: "Energía extrema. Foco total.",
    descriptionLong:
      "Fórmula pre-entrenamiento de máxima intensidad con 6g de citrulina malato, 3.2g de beta-alanina y 200mg de cafeína anhidra. Diseñado para llevar tu entrenamiento al siguiente nivel con pump brutal y concentración máxima.",
    benefits: [
      "6g de citrulina malato para pump máximo",
      "200mg de cafeína para energía sostenida",
      "3.2g de beta-alanina para resistencia",
    ],
    ingredients:
      "Citrulina malato 2:1, beta-alanina, cafeína anhidra, L-tirosina, extracto de remolacha, vitamina B6.",
    nutrition: [
      { label: "Energía", value: "15 kcal" },
      { label: "Citrulina Malato", value: "6 g", highlight: true },
      { label: "Beta-Alanina", value: "3.2 g" },
      { label: "Cafeína", value: "200 mg", highlight: true },
      { label: "L-Tirosina", value: "1 g" },
    ],
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Marcus Reed",
    role: "Powerlifter de Competición",
    rating: 5,
    text: "El perfil de pureza es inigualable. He probado docenas de marcas, pero Neon Monolith es la única que no me causa malestar digestivo mientras me ofrece la máxima potencia.",
  },
  {
    id: 2,
    name: "Elara Vance",
    role: "Competidora de Hyrox",
    rating: 5,
    text: "Finalmente encontré una proteína vegana que no sabe a tiza. La fórmula de brotes crudos ha cambiado las reglas del juego para mis ciclos de entrenamiento.",
  },
  {
    id: 3,
    name: "Julian Chase",
    role: "Atleta de CrossFit",
    rating: 5,
    text: "Precisión quirúrgica en la dosificación. La creatina monohidratada es notablemente de mejor calidad que las marcas económicas que usaba antes.",
  },
];
