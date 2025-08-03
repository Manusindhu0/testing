import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <motion.div 
        className="text-center max-w-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <motion.div 
            className="text-9xl font-bold text-primary mb-4"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ 
              duration: 0.5,
              type: "spring",
              stiffness: 200
            }}
          >
            404
          </motion.div>
          <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>
          <p className="text-gray-600 mb-8">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/" className="btn btn-primary flex items-center justify-center gap-2">
              <FiArrowLeft /> Back to Home
            </Link>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/shop" className="btn btn-outline flex items-center justify-center">
              Continue Shopping
            </Link>
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-12 p-6 bg-white rounded-lg shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-lg font-bold mb-4">Looking for something specific?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <Link to="/" className="text-gray-700 hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/shop" className="text-gray-700 hover:text-primary transition-colors">
              Shop All
            </Link>
            <Link to="/collections" className="text-gray-700 hover:text-primary transition-colors">
              Collections
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary transition-colors">
              About Us
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary transition-colors">
              Contact
            </Link>
            <span className="text-gray-700 hover:text-primary transition-colors cursor-pointer">
              New Arrivals
            </span>
            <span className="text-gray-700 hover:text-primary transition-colors cursor-pointer">
              Best Sellers
            </span>
            <span className="text-gray-700 hover:text-primary transition-colors cursor-pointer">
              Sale
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;