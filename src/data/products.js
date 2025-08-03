// Mock product data for the StrideX e-commerce store

export const getAllProducts = () => products;

const products = [
  {
    id: 1,
    name: 'StrideX Air Flow',
    price: 129.99,
    description: 'Experience ultimate comfort with the StrideX Air Flow. These lightweight sneakers feature our patented air cushioning technology for a walking-on-clouds sensation. Perfect for everyday wear, the breathable mesh upper keeps your feet cool while the durable rubber outsole provides excellent traction on any surface.',
    features: [
      'Lightweight mesh upper for breathability',
      'Patented air cushioning technology',
      'Durable rubber outsole',
      'Removable foam insole',
      'Reflective details for visibility in low light'
    ],
    specifications: {
      weight: '8.5 oz (size 9)',
      materials: 'Mesh, synthetic leather, rubber',
      cushioning: 'Responsive foam with air pockets',
      closure: 'Traditional lace-up'
    },
    images: [
      '/images/products/airflow-1.svg',
      '/images/products/airflow-2.svg',
      '/images/products/airflow-3.svg',
      '/images/products/airflow-4.svg'
    ],
    colors: ['#000000', '#0070f3', '#ff4500'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: 'running',
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.8,
    reviews: 124,
    stock: 45
  },
  {
    id: 2,
    name: 'StrideX Urban Pulse',
    price: 149.99,
    description: 'The Urban Pulse is designed for the city dweller who values both style and function. With its sleek silhouette and premium materials, this sneaker transitions seamlessly from day to night. The responsive cushioning system adapts to your stride, while the durable construction stands up to daily wear on city streets.',
    features: [
      'Premium leather and suede upper',
      'Adaptive cushioning system',
      'Reinforced heel counter for stability',
      'Antimicrobial lining to prevent odor',
      'Versatile design for multiple occasions'
    ],
    specifications: {
      weight: '10.2 oz (size 9)',
      materials: 'Leather, suede, rubber, EVA',
      cushioning: 'Adaptive foam technology',
      closure: 'Traditional lace-up with metal eyelets'
    },
    images: [
      '/images/products/urbanpulse-1.svg',
      '/images/products/urbanpulse-2.svg',
      '/images/products/urbanpulse-3.svg',
      '/images/products/urbanpulse-4.svg'
    ],
    colors: ['#333333', '#8B4513', '#F5F5DC'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: 'casual',
    isNew: false,
    isSale: true,
    discount: 15,
    rating: 4.6,
    reviews: 89,
    stock: 32
  },
  {
    id: 3,
    name: 'StrideX Trail Blazer',
    price: 159.99,
    description: 'Conquer any terrain with the Trail Blazer. Built for the outdoor enthusiast, these rugged sneakers feature aggressive traction patterns and waterproof construction to keep you moving in all conditions. The supportive ankle design and rock plate protection shield your feet from rough trails.',
    features: [
      'Waterproof membrane keeps feet dry',
      'Aggressive outsole pattern for trail traction',
      'Rock plate for protection against sharp objects',
      'Supportive ankle design prevents rollovers',
      'Quick-pull lacing system for secure fit'
    ],
    specifications: {
      weight: '12.8 oz (size 9)',
      materials: 'Ripstop nylon, synthetic overlays, rubber',
      cushioning: 'Trail-specific impact absorption',
      closure: 'Quick-pull lacing system with toggle'
    },
    images: [
      '/images/products/trailblazer-1.svg',
      '/images/products/trailblazer-2.svg',
      '/images/products/trailblazer-3.svg',
      '/images/products/trailblazer-4.svg'
    ],
    colors: ['#556B2F', '#8B0000', '#000000'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: 'hiking',
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.9,
    reviews: 56,
    stock: 28
  },
  {
    id: 4,
    name: 'StrideX Performance Pro',
    price: 179.99,
    description: 'Engineered for athletes who demand the best, the Performance Pro delivers exceptional responsiveness and energy return. The lightweight construction and carbon fiber plate propel you forward with each stride, while the precision fit ensures your foot stays locked in during intense movements.',
    features: [
      'Carbon fiber plate for energy return',
      'Engineered knit upper for adaptive fit',
      'Zoned cushioning for targeted impact protection',
      'Heel stabilizer for secure lockdown',
      'Traction pattern designed for multi-directional movement'
    ],
    specifications: {
      weight: '8.2 oz (size 9)',
      materials: 'Engineered knit, carbon fiber, rubber',
      cushioning: 'Responsive foam with carbon plate',
      closure: 'Adaptive lacing system'
    },
    images: [
      '/images/products/performancepro-1.svg',
      '/images/products/performancepro-2.svg',
      '/images/products/performancepro-3.svg',
      '/images/products/performancepro-4.svg'
    ],
    colors: ['#FF0000', '#0000FF', '#FFFFFF'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: 'performance',
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.7,
    reviews: 103,
    stock: 15
  },
  {
    id: 5,
    name: 'StrideX Retro Classic',
    price: 119.99,
    description: 'The Retro Classic brings back the iconic style of the 90s with modern comfort technology. These vintage-inspired sneakers feature premium materials and subtle branding for a timeless look that pairs with everything in your wardrobe.',
    features: [
      'Premium suede and leather construction',
      'Vintage-inspired design with modern updates',
      'Memory foam insole for all-day comfort',
      'Durable cupsole construction',
      'Padded collar and tongue'
    ],
    specifications: {
      weight: '11.5 oz (size 9)',
      materials: 'Suede, leather, rubber',
      cushioning: 'Memory foam insole',
      closure: 'Traditional lace-up'
    },
    images: [
      '/images/products/retroclassic-1.svg',
      '/images/products/retroclassic-2.svg',
      '/images/products/retroclassic-3.svg',
      '/images/products/retroclassic-4.svg'
    ],
    colors: ['#F5F5DC', '#000000', '#800000'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: 'casual',
    isNew: false,
    isSale: true,
    discount: 20,
    rating: 4.5,
    reviews: 78,
    stock: 22
  },
  {
    id: 6,
    name: 'StrideX Feather Light',
    price: 139.99,
    description: 'At just 6 ounces, the Feather Light is our most lightweight sneaker ever. Perfect for runners who want to feel like they\'re flying, these minimalist shoes strip away excess while maintaining essential cushioning and support where you need it most.',
    features: [
      'Ultra-lightweight construction at just 6 oz',
      'Minimalist design with strategic support',
      'Breathable single-layer mesh upper',
      'Flexible outsole moves with your foot',
      'Heel-to-toe offset promotes natural stride'
    ],
    specifications: {
      weight: '6.0 oz (size 9)',
      materials: 'Engineered mesh, lightweight foam, rubber',
      cushioning: 'Targeted minimal cushioning',
      closure: 'Lightweight lacing system'
    },
    images: [
      '/images/products/featherlight-1.svg',
      '/images/products/featherlight-2.svg',
      '/images/products/featherlight-3.svg',
      '/images/products/featherlight-4.svg'
    ],
    colors: ['#FFFFFF', '#00FFFF', '#FFA500'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: 'running',
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.7,
    reviews: 42,
    stock: 18
  },
  {
    id: 7,
    name: 'StrideX Bounce Pro',
    price: 149.99,
    description: 'The Bounce Pro features our most responsive cushioning system yet, returning energy with every step. Designed for athletes who want to feel the spring in their step, these versatile sneakers excel in both training sessions and casual wear.',
    features: [
      'High-rebound cushioning system',
      'Supportive midfoot cage for stability',
      'Abrasion-resistant outsole for durability',
      'Padded heel collar prevents chafing',
      'Perforated upper enhances breathability'
    ],
    specifications: {
      weight: '9.8 oz (size 9)',
      materials: 'Synthetic mesh, TPU, rubber',
      cushioning: 'High-rebound foam technology',
      closure: 'Traditional lace-up with reinforced eyelets'
    },
    images: [
      '/images/products/bouncepro-1.svg',
      '/images/products/bouncepro-2.svg',
      '/images/products/bouncepro-3.svg',
      '/images/products/bouncepro-4.svg'
    ],
    colors: ['#0070f3', '#32CD32', '#000000'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: 'training',
    isNew: false,
    isSale: true,
    discount: 10,
    rating: 4.6,
    reviews: 67,
    stock: 25
  },
  {
    id: 8,
    name: 'StrideX Street Style',
    price: 129.99,
    description: 'Make a statement with the Street Style, designed for the fashion-forward individual. These sneakers blend bold design elements with practical comfort features, creating footwear that stands out in any crowd while keeping you comfortable all day long.',
    features: [
      'Bold, fashion-forward design',
      'Chunky platform sole for added height',
      'Mixed material upper with unique textures',
      'Cushioned footbed for all-day comfort',
      'Signature StrideX accents and branding'
    ],
    specifications: {
      weight: '12.0 oz (size 9)',
      materials: 'Mixed materials including leather, mesh, and synthetic overlays',
      cushioning: 'Full-length comfort foam',
      closure: 'Traditional lace-up with decorative elements'
    },
    images: [
      '/images/products/streetstyle-1.svg',
      '/images/products/streetstyle-2.svg',
      '/images/products/streetstyle-3.svg',
      '/images/products/streetstyle-4.svg'
    ],
    colors: ['#000000', '#FF00FF', '#FFFF00'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    category: 'fashion',
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.4,
    reviews: 51,
    stock: 30
  }
];

export default products;

// Helper functions for filtering and sorting products
export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const getNewArrivals = () => {
  return products.filter(product => product.isNew);
};

export const getSaleProducts = () => {
  return products.filter(product => product.isSale);
};

export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

export const getRelatedProducts = (productId, limit = 4) => {
  const currentProduct = getProductById(productId);
  if (!currentProduct) return [];
  
  return products
    .filter(product => 
      product.id !== parseInt(productId) && 
      product.category === currentProduct.category
    )
    .slice(0, limit);
};