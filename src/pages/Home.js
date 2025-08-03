import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { FiArrowRight, FiShoppingBag, FiStar, FiTruck, FiRefreshCw } from 'react-icons/fi';

// Components
import ShoeModelScene from '../components/ShoeModel';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';

// Data
import { getNewArrivals } from '../data/products';
import { getFeaturedCollections } from '../data/collections';

const Home = () => {
  const featuredCollections = getFeaturedCollections();
  const newArrivals = getNewArrivals();
  
  // Refs for scroll animations
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  
  // Scroll animations
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0]);
  const heroY = useTransform(heroScroll, [0, 1], [0, 100]);
  
  // Features for the features section
  const features = [
    {
      icon: <FiStar className="text-primary text-2xl" />,
      title: 'Premium Quality',
      description: 'Crafted with the finest materials for durability and comfort'
    },
    {
      icon: <FiTruck className="text-primary text-2xl" />,
      title: 'Free Shipping',
      description: 'Free shipping on all orders over $100'
    },
    {
      icon: <FiRefreshCw className="text-primary text-2xl" />,
      title: 'Easy Returns',
      description: '30-day hassle-free return policy'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative h-screen flex items-center overflow-hidden bg-gradient-to-r from-gray-100 to-gray-200"
      >
        <motion.div 
          className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          <div className="z-10">
            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Step Into <span className="text-primary">The Future</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Experience premium comfort and style with StrideX's innovative sneaker collection.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link to="/shop" className="btn btn-primary flex items-center gap-2">
                Shop Now <FiShoppingBag />
              </Link>
              
              <Link to="/collections" className="btn btn-outline flex items-center gap-2">
                Explore Collections <FiArrowRight />
              </Link>
            </motion.div>
          </div>
          
          <motion.div 
            className="h-[400px] lg:h-[500px] w-full relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Canvas>
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <ShoeModelScene autoRotate={true} color="#0070f3" />
            </Canvas>
          </motion.div>
        </motion.div>
        
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden z-0">
          <motion.div 
            className="absolute top-[20%] right-[10%] w-64 h-64 rounded-full bg-primary opacity-10"
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 20, 0],
              y: [0, -20, 0]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
          />
          <motion.div 
            className="absolute bottom-[30%] left-[5%] w-40 h-40 rounded-full bg-primary opacity-10"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, -20, 0],
              y: [0, 20, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
          />
        </div>
      </section>

      {/* Featured Collections */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle 
            title="Featured Collections" 
            subtitle="Explore our curated collections of premium sneakers"
            center={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCollections.slice(0, 3).map((collection, index) => (
              <motion.div 
                key={collection.id}
                className="relative overflow-hidden rounded-lg group h-[300px]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="absolute inset-0 bg-dark opacity-40 z-10 transition-opacity duration-300 group-hover:opacity-50" />
                
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
                  <h3 className="text-white text-2xl font-bold mb-2">{collection.title}</h3>
                  <p className="text-gray-200 mb-4 line-clamp-2">{collection.description}</p>
                  
                  <Link 
                    to={`/collections/${collection.id}`}
                    className="btn btn-primary self-start"
                  >
                    View Collection
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/collections" className="btn btn-outline">
              View All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section-padding bg-gray-100">
        <div className="container-custom">
          <SectionTitle 
            title="New Arrivals" 
            subtitle="Be the first to try our latest innovations"
            center={true}
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/shop" className="btn btn-primary">
              Shop All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle 
            title="Why Choose StrideX" 
            subtitle="We're committed to providing the best experience for our customers"
            center={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                className="text-center p-6 rounded-lg border border-gray-200 hover:border-primary hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the StrideX Community</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for exclusive offers, early access to new releases, and style inspiration.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="input-field bg-gray-800 border-gray-700 text-white"
              />
              <button className="btn btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;