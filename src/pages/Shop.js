import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiX, FiChevronDown, FiChevronUp } from 'react-icons/fi';

// Components
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';

// Data
import products from '../data/products';

const Shop = () => {
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    sortBy: 'newest'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [expandedFilter, setExpandedFilter] = useState(null);

  // Categories from products
  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'running', label: 'Running' },
    { value: 'casual', label: 'Casual' },
    { value: 'hiking', label: 'Hiking' },
    { value: 'performance', label: 'Performance' },
    { value: 'training', label: 'Training' },
    { value: 'fashion', label: 'Fashion' }
  ];

  // Price ranges
  const priceRanges = [
    { value: '', label: 'All Prices' },
    { value: '0-100', label: 'Under $100' },
    { value: '100-150', label: '$100 - $150' },
    { value: '150-200', label: '$150 - $200' },
    { value: '200+', label: 'Over $200' }
  ];

  // Sort options
  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'popular', label: 'Most Popular' }
  ];

  // Toggle filter section on mobile
  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  // Toggle expanded filter section
  const toggleExpandedFilter = (filter) => {
    if (expandedFilter === filter) {
      setExpandedFilter(null);
    } else {
      setExpandedFilter(filter);
    }
  };

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    setFilters({
      ...filters,
      [filterType]: value
    });
  };

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Apply category filter
    if (filters.category) {
      result = result.filter(product => product.category === filters.category);
    }

    // Apply price range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(val => parseInt(val));
      if (max) {
        result = result.filter(product => product.price >= min && product.price <= max);
      } else {
        result = result.filter(product => product.price >= min);
      }
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'newest':
      default:
        // Assuming newer products have higher IDs
        result.sort((a, b) => b.id - a.id);
        break;
    }

    setFilteredProducts(result);
  }, [filters]);

  return (
    <div className="shop-page pt-24 pb-16">
      <div className="container-custom">
        {/* Page Header */}
        <div className="mb-8">
          <SectionTitle 
            title="Shop All Products" 
            subtitle="Find your perfect pair from our collection of premium sneakers"
          />
        </div>

        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-6">
          <button 
            onClick={toggleFilters}
            className="w-full flex items-center justify-between p-3 bg-white border border-gray-300 rounded-md shadow-sm"
          >
            <span className="flex items-center gap-2">
              <FiFilter /> Filters & Sorting
            </span>
            {showFilters ? <FiChevronUp /> : <FiChevronDown />}
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {(showFilters || window.innerWidth >= 768) && (
              <motion.aside 
                className="w-full md:w-64 flex-shrink-0"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center justify-between mb-6 md:hidden">
                    <h3 className="font-bold text-lg">Filters</h3>
                    <button onClick={toggleFilters} className="text-gray-500">
                      <FiX />
                    </button>
                  </div>

                  {/* Category Filter */}
                  <div className="mb-6">
                    <div 
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => toggleExpandedFilter('category')}
                    >
                      <h3 className="font-bold mb-2">Category</h3>
                      {expandedFilter === 'category' ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                    
                    <AnimatePresence>
                      {(expandedFilter === 'category' || window.innerWidth >= 768) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          {categories.map((category) => (
                            <div key={category.value} className="flex items-center mb-2">
                              <input
                                type="radio"
                                id={`category-${category.value}`}
                                name="category"
                                value={category.value}
                                checked={filters.category === category.value}
                                onChange={(e) => handleFilterChange('category', e.target.value)}
                                className="mr-2"
                              />
                              <label htmlFor={`category-${category.value}`}>
                                {category.label}
                              </label>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Price Range Filter */}
                  <div className="mb-6">
                    <div 
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => toggleExpandedFilter('price')}
                    >
                      <h3 className="font-bold mb-2">Price Range</h3>
                      {expandedFilter === 'price' ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                    
                    <AnimatePresence>
                      {(expandedFilter === 'price' || window.innerWidth >= 768) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          {priceRanges.map((range) => (
                            <div key={range.value} className="flex items-center mb-2">
                              <input
                                type="radio"
                                id={`price-${range.value}`}
                                name="priceRange"
                                value={range.value}
                                checked={filters.priceRange === range.value}
                                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                                className="mr-2"
                              />
                              <label htmlFor={`price-${range.value}`}>
                                {range.label}
                              </label>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Sort By */}
                  <div>
                    <div 
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => toggleExpandedFilter('sort')}
                    >
                      <h3 className="font-bold mb-2">Sort By</h3>
                      {expandedFilter === 'sort' ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                    
                    <AnimatePresence>
                      {(expandedFilter === 'sort' || window.innerWidth >= 768) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          {sortOptions.map((option) => (
                            <div key={option.value} className="flex items-center mb-2">
                              <input
                                type="radio"
                                id={`sort-${option.value}`}
                                name="sortBy"
                                value={option.value}
                                checked={filters.sortBy === option.value}
                                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                                className="mr-2"
                              />
                              <label htmlFor={`sort-${option.value}`}>
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Reset Filters Button (Mobile) */}
                  <div className="mt-6 md:hidden">
                    <button 
                      onClick={() => {
                        setFilters({
                          category: '',
                          priceRange: '',
                          sortBy: 'newest'
                        });
                        setShowFilters(false);
                      }}
                      className="w-full py-2 px-4 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-grow">
            {/* Results Count and Reset (Desktop) */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">
                Showing <span className="font-medium">{filteredProducts.length}</span> products
              </p>
              <button 
                onClick={() => {
                  setFilters({
                    category: '',
                    priceRange: '',
                    sortBy: 'newest'
                  });
                }}
                className="hidden md:block text-primary hover:underline"
              >
                Reset Filters
              </button>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredProducts.map((product) => (
                  <motion.div 
                    key={product.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters to find what you're looking for.</p>
                <button 
                  onClick={() => {
                    setFilters({
                      category: '',
                      priceRange: '',
                      sortBy: 'newest'
                    });
                  }}
                  className="btn btn-primary"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;