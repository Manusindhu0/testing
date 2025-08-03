import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Components
import SectionTitle from '../components/SectionTitle';

// Data
import collections from '../data/collections';

const Collections = () => {
  return (
    <div className="collections-page pt-24 pb-16">
      <div className="container-custom">
        {/* Page Header */}
        <div className="mb-12">
          <SectionTitle 
            title="Our Collections" 
            subtitle="Explore our curated collections of premium sneakers for every style and occasion"
            center={true}
          />
        </div>
        
        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((collection, index) => (
            <motion.div 
              key={collection.id}
              className="relative overflow-hidden rounded-lg group h-[300px] md:h-[400px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute inset-0 bg-dark opacity-40 z-10 transition-opacity duration-300 group-hover:opacity-30" />
              
              <img 
                src={collection.image} 
                alt={collection.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />
              
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                >
                  <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">{collection.title}</h3>
                  <p className="text-gray-200 mb-4 line-clamp-2">{collection.description}</p>
                  
                  <Link 
                    to={`/collections/${collection.id}`}
                    className="btn btn-primary"
                  >
                    View Collection
                  </Link>
                </motion.div>
              </div>
              
              {collection.featured && (
                <div className="absolute top-4 right-4 z-20 bg-primary text-white text-xs font-bold px-3 py-1 rounded">
                  Featured
                </div>
              )}
            </motion.div>
          ))}
        </div>
        
        {/* Newsletter Section */}
        <motion.div 
          className="mt-20 bg-dark text-white p-8 md:p-12 rounded-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Join Our Community</h2>
              <p className="text-gray-300 mb-4">
                Subscribe to our newsletter for exclusive access to new collections, special offers, and style inspiration.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="input-field bg-gray-800 border-gray-700 text-white flex-grow"
                />
                <button className="btn btn-primary whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-primary opacity-20" />
                <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-primary opacity-10" />
                <div className="relative z-10 text-center">
                  <h3 className="text-4xl font-bold mb-2">20% OFF</h3>
                  <p className="text-xl mb-4">Your First Order</p>
                  <p className="text-gray-300 text-sm">Use code: WELCOME20</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Collections;