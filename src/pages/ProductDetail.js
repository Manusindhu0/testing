import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { FiShoppingBag, FiHeart, FiShare2, FiChevronLeft, FiChevronRight, FiStar, FiCheck } from 'react-icons/fi';

// Context
import { useShop } from '../context/ShopContext';

// Components
import ShoeModelScene from '../components/ShoeModel';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';

// Data
import { getProductById, getRelatedProducts } from '../data/products';

const ProductDetail = () => {
  const { productId } = useParams();
  const product = getProductById(productId);
  const relatedProducts = getRelatedProducts(productId);
  
  // Get shop context functions
  const { addToCart, toggleLiked, isLiked } = useShop();
  const liked = isLiked(productId);
  
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showModel, setShowModel] = useState(false);
  
  // Set initial selected color
  useEffect(() => {
    if (product && product.colors.length > 0) {
      setSelectedColor(product.colors[0]);
    }
  }, [product]);
  
  if (!product) {
    return (
      <div className="container-custom py-32 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <p className="mb-8">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }
  
  const { 
    name, price, description, features, specifications, 
    images, colors, sizes, category, isNew, isSale, discount, 
    rating, reviews, stock 
  } = product;
  
  // Calculate sale price if on sale
  const salePrice = isSale ? price - (price * discount / 100) : price;
  
  // Handle quantity change
  const handleQuantityChange = (amount) => {
    const newQuantity = quantity + amount;
    if (newQuantity > 0 && newQuantity <= stock) {
      setQuantity(newQuantity);
    }
  };
  
  // Handle image navigation
  const handleImageNav = (direction) => {
    if (direction === 'next') {
      setActiveImageIndex((prev) => (prev + 1) % images.length);
    } else {
      setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };
  
  return (
    <div className="product-detail-page pt-24 pb-16">
      <div className="container-custom">
        {/* Breadcrumb */}
        <nav className="flex mb-8 text-sm">
          <Link to="/" className="text-gray-500 hover:text-primary">Home</Link>
          <span className="mx-2 text-gray-500">/</span>
          <Link to="/shop" className="text-gray-500 hover:text-primary">Shop</Link>
          <span className="mx-2 text-gray-500">/</span>
          <span className="text-gray-800">{name}</span>
        </nav>
        
        {/* Product Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div>
            <div className="relative bg-gray-100 rounded-lg overflow-hidden mb-4 h-[400px] md:h-[500px]">
              {/* 3D Model View Toggle */}
              <button 
                onClick={() => setShowModel(!showModel)}
                className="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition-colors"
                aria-label={showModel ? "Show Image" : "Show 3D Model"}
              >
                {showModel ? "2D" : "3D"}
              </button>
              
              {/* Product Tags */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                {isNew && (
                  <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded">
                    NEW
                  </span>
                )}
                {isSale && (
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded">
                    {discount}% OFF
                  </span>
                )}
              </div>
              
              <AnimatePresence mode="wait">
                {showModel ? (
                  <motion.div 
                    key="model"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full"
                  >
                    <Canvas>
                      <ambientLight intensity={0.5} />
                      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                      <ShoeModelScene autoRotate={true} color={selectedColor} />
                    </Canvas>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="image"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <img 
                      src={images[activeImageIndex]} 
                      alt={`${name} - View ${activeImageIndex + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Image Navigation Arrows */}
              {!showModel && (
                <>
                  <button 
                    onClick={() => handleImageNav('prev')}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition-colors"
                    aria-label="Previous image"
                  >
                    <FiChevronLeft className="text-xl" />
                  </button>
                  <button 
                    onClick={() => handleImageNav('next')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition-colors"
                    aria-label="Next image"
                  >
                    <FiChevronRight className="text-xl" />
                  </button>
                </>
              )}
            </div>
            
            {/* Thumbnail Images */}
            {!showModel && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((image, index) => (
                  <button 
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`rounded-md overflow-hidden border-2 ${activeImageIndex === index ? 'border-primary' : 'border-transparent'}`}
                  >
                    <img 
                      src={image} 
                      alt={`${name} thumbnail ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Product Info */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <FiStar 
                    key={i} 
                    className={`${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <span className="text-gray-600">{rating} ({reviews} reviews)</span>
            </div>
            
            {/* Price */}
            <div className="mb-6">
              {isSale ? (
                <div className="flex items-center gap-3">
                  <span className="text-2xl md:text-3xl font-bold text-red-500">
                    ${salePrice.toFixed(2)}
                  </span>
                  <span className="text-xl text-gray-500 line-through">
                    ${price.toFixed(2)}
                  </span>
                </div>
              ) : (
                <span className="text-2xl md:text-3xl font-bold">
                  ${price.toFixed(2)}
                </span>
              )}
            </div>
            
            {/* Short Description */}
            <p className="text-gray-600 mb-6">
              {description.split('.')[0]}.
            </p>
            
            {/* Color Selection */}
            <div className="mb-6">
              <h3 className="font-medium mb-2">Color</h3>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border ${selectedColor === color ? 'ring-2 ring-primary ring-offset-2' : 'border-gray-300'}`}
                    style={{ backgroundColor: color }}
                    aria-label={`Select ${color} color`}
                  />
                ))}
              </div>
            </div>
            
            {/* Size Selection */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium">Size</h3>
                <button className="text-primary text-sm hover:underline">Size Guide</button>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
                {sizes.map((size) => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 border rounded-md transition-colors ${selectedSize === size ? 'bg-primary text-white border-primary' : 'border-gray-300 hover:border-primary'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Quantity */}
            <div className="mb-6">
              <h3 className="font-medium mb-2">Quantity</h3>
              <div className="flex items-center">
                <button 
                  onClick={() => handleQuantityChange(-1)}
                  className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-l-md hover:bg-gray-100"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <input 
                  type="number" 
                  value={quantity} 
                  readOnly
                  className="w-16 h-10 border-t border-b border-gray-300 text-center"
                />
                <button 
                  onClick={() => handleQuantityChange(1)}
                  className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-r-md hover:bg-gray-100"
                  disabled={quantity >= stock}
                >
                  +
                </button>
                <span className="ml-4 text-gray-600">{stock} available</span>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <motion.button 
                className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={!selectedSize || stock === 0}
                onClick={() => addToCart(product, quantity, selectedSize, selectedColor)}
              >
                <FiShoppingBag /> Add to Cart
              </motion.button>
              <motion.button 
                  className={`btn ${liked ? 'btn-red' : 'btn-outline'} flex-1 flex items-center justify-center gap-2`}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => toggleLiked(productId)}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiHeart /> {liked ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </motion.button>
            </div>
            
            {/* Additional Actions */}
            <div className="flex gap-6 mb-8">
              <button className="flex items-center gap-2 text-gray-600 hover:text-primary">
                <FiHeart /> Add to Wishlist
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-primary">
                <FiShare2 /> Share
              </button>
            </div>
            
            {/* Product Metadata */}
            <div className="border-t border-gray-200 pt-4">
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Category:</span> {category.charAt(0).toUpperCase() + category.slice(1)}
              </p>
              <p className="text-gray-600 mb-1">
                <span className="font-medium">SKU:</span> STX-{productId.toString().padStart(4, '0')}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Availability:</span> {stock > 0 ? 'In Stock' : 'Out of Stock'}
              </p>
            </div>
          </div>
        </div>
        
        {/* Product Details Tabs */}
        <div className="mb-16">
          <div className="border-b border-gray-200 mb-8">
            <div className="flex flex-wrap -mb-px">
              <button 
                onClick={() => setActiveTab('description')}
                className={`inline-block py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'description' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Description
              </button>
              <button 
                onClick={() => setActiveTab('features')}
                className={`inline-block py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'features' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Features
              </button>
              <button 
                onClick={() => setActiveTab('specifications')}
                className={`inline-block py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'specifications' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Specifications
              </button>
              <button 
                onClick={() => setActiveTab('reviews')}
                className={`inline-block py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'reviews' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Reviews ({reviews})
              </button>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <AnimatePresence mode="wait">
              {activeTab === 'description' && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-gray-700 leading-relaxed">{description}</p>
                </motion.div>
              )}
              
              {activeTab === 'features' && (
                <motion.div
                  key="features"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ul className="space-y-3">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <FiCheck className="text-primary mt-1 mr-2 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
              
              {activeTab === 'specifications' && (
                <motion.div
                  key="specifications"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(specifications).map(([key, value]) => (
                      <div key={key} className="border-b border-gray-100 pb-3">
                        <span className="font-medium text-gray-800 capitalize">{key}: </span>
                        <span className="text-gray-700">{value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {activeTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-center py-8">
                    <p className="text-gray-600 mb-4">Reviews will be implemented in a future update.</p>
                    <button className="btn btn-primary">Write a Review</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <SectionTitle 
              title="You May Also Like" 
              subtitle="Similar products you might be interested in"
              center={true}
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;