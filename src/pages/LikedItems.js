import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiArrowLeft } from 'react-icons/fi';

// Context
import { useShop } from '../context/ShopContext';

// Components
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';

// Data
import { getAllProducts } from '../data/products';

const LikedItems = () => {
  const { likedItems, toggleLiked } = useShop();
  const allProducts = getAllProducts();
  
  // Filter products to only show liked items
  const likedProducts = allProducts.filter(product => likedItems.includes(product.id));

  // Page transition variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <motion.div 
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={{ duration: 0.4 }}
    >
      <SectionTitle 
        title="Your Liked Items" 
        subtitle={likedItems.length > 0 ? `You have ${likedItems.length} liked item${likedItems.length > 1 ? 's' : ''}` : 'You haven\'t liked any items yet'}
        center={true}
      />

      {likedItems.length === 0 ? (
        <div className="text-center mt-12">
          <FiHeart className="mx-auto text-gray-400 text-6xl mb-6" />
          <p className="text-xl text-gray-600 mb-8">You haven't liked any items yet</p>
          <Link to="/shop" className="btn btn-primary inline-flex items-center">
            <FiArrowLeft className="mr-2" /> Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {likedProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                isLiked={true}
                onLikeToggle={() => toggleLiked(product.id)}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/shop" className="btn btn-outline inline-flex items-center">
              <FiArrowLeft className="mr-2" /> Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default LikedItems;