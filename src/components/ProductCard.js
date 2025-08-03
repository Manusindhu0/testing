import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiHeart } from 'react-icons/fi';

// Context
import { useShop } from '../context/ShopContext';

const ProductCard = ({ product, isLiked: propIsLiked, onLikeToggle }) => {
  const { id, name, price, images, colors, isNew, isSale, discount } = product;
  
  // Get shop context functions
  const { addToCart, toggleLiked, isLiked } = useShop();
  
  // Use prop value if provided, otherwise use context
  const liked = propIsLiked !== undefined ? propIsLiked : isLiked(id);
  
  const handleAddToCart = () => {
    addToCart(product, 1);
  };
  
  const handleLikeToggle = () => {
    if (onLikeToggle) {
      onLikeToggle();
    } else {
      toggleLiked(id);
    }
  };

  return (
    <motion.div 
      className="card group h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <Link to={`/shop/${id}`}>
          <motion.img 
            src={images[0]} 
            alt={name}
            className="w-full h-64 object-cover object-center transition-transform duration-500 group-hover:scale-105"
            whileHover={{ scale: 1.05 }}
          />
        </Link>
        
        {/* Product Tags */}
        <div className="absolute top-2 left-2 flex flex-col gap-2">
          {isNew && (
            <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">
              NEW
            </span>
          )}
          {isSale && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              {discount}% OFF
            </span>
          )}
        </div>
        
        {/* Quick Actions */}
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.button 
            className={`${liked ? 'bg-red-500 text-white' : 'bg-white text-dark'} p-2 rounded-full shadow-md hover:bg-red-500 hover:text-white transition-colors`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLikeToggle}
            aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <FiHeart />
          </motion.button>
          <motion.button 
            className="bg-white text-dark p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            aria-label="Add to cart"
          >
            <FiShoppingBag />
          </motion.button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-4 flex-grow flex flex-col">
        <Link to={`/shop/${id}`} className="block mb-1 hover:text-primary transition-colors">
          <h3 className="font-medium text-lg">{name}</h3>
        </Link>
        
        <div className="flex items-center mb-3">
          {isSale ? (
            <div className="flex items-center gap-2">
              <span className="text-red-500 font-bold">
                ${(price - (price * discount / 100)).toFixed(2)}
              </span>
              <span className="text-gray-500 text-sm line-through">
                ${price.toFixed(2)}
              </span>
            </div>
          ) : (
            <span className="font-bold">${price.toFixed(2)}</span>
          )}
        </div>
        
        {/* Color Options */}
        <div className="flex items-center gap-1 mb-4">
          {colors.map((color, index) => (
            <div 
              key={index}
              className="w-4 h-4 rounded-full border border-gray-300"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
        
        {/* Add to Cart Button */}
        <motion.button 
          className="mt-auto btn btn-primary w-full"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;