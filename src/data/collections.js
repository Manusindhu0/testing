// Mock collections data for the StrideX e-commerce store

const collections = [
  {
    id: 'new-arrivals',
    title: 'New Arrivals',
    description: 'Discover our latest styles and innovations. Stay ahead of the curve with StrideX\'s newest releases.',
    image: '/images/collections/new-arrivals.svg',
    featured: true,
    products: [1, 3, 6, 8] // IDs of products in this collection
  },
  {
    id: 'best-sellers',
    title: 'Best Sellers',
    description: 'Our most popular styles that customers love. Quality, comfort, and style that stand the test of time.',
    image: '/images/collections/best-sellers.svg',
    featured: true,
    products: [2, 4, 7, 5]
  },
  {
    id: 'running',
    title: 'Running Collection',
    description: 'Engineered for speed and endurance. Our running shoes combine lightweight design with responsive cushioning.',
    image: '/images/collections/running.svg',
    featured: true,
    products: [1, 6]
  },
  {
    id: 'casual',
    title: 'Casual Everyday',
    description: 'Effortless style meets all-day comfort. Perfect for your daily adventures and relaxed weekends.',
    image: '/images/collections/casual.svg',
    featured: false,
    products: [2, 5]
  },
  {
    id: 'performance',
    title: 'Performance Series',
    description: 'Designed for athletes who demand the best. Advanced technology for superior performance.',
    image: '/images/collections/performance.svg',
    featured: true,
    products: [4, 7]
  },
  {
    id: 'outdoor',
    title: 'Outdoor & Trail',
    description: 'Conquer any terrain with confidence. Durable, supportive, and ready for adventure.',
    image: '/images/collections/outdoor.svg',
    featured: false,
    products: [3]
  },
  {
    id: 'fashion',
    title: 'Fashion Forward',
    description: 'Make a statement with our most stylish designs. Bold looks that stand out from the crowd.',
    image: '/images/collections/fashion.svg',
    featured: false,
    products: [8, 5]
  },
  {
    id: 'sale',
    title: 'Sale Collection',
    description: 'Premium quality at special prices. Limited-time offers on select styles.',
    image: '/images/collections/sale.svg',
    featured: true,
    products: [2, 5, 7]
  }
];

export default collections;

// Helper functions
export const getFeaturedCollections = () => {
  return collections.filter(collection => collection.featured);
};

export const getCollectionById = (id) => {
  return collections.find(collection => collection.id === id);
};