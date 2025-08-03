import React, { createContext, useState, useContext, useEffect } from 'react';

// Create context
const ShopContext = createContext();

// Custom hook to use the shop context
export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
  // Initialize state from localStorage if available
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [likedItems, setLikedItems] = useState(() => {
    const savedLikedItems = localStorage.getItem('likedItems');
    return savedLikedItems ? JSON.parse(savedLikedItems) : [];
  });

  // Save to localStorage whenever cart or likedItems change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('likedItems', JSON.stringify(likedItems));
  }, [likedItems]);

  // Cart functions
  const addToCart = (product, quantity = 1, selectedSize = null, selectedColor = null) => {
    setCart(prevCart => {
      // Check if product already exists in cart
      const existingItemIndex = prevCart.findIndex(
        item => item.id === product.id && 
               item.selectedSize === selectedSize && 
               item.selectedColor === selectedColor
      );

      if (existingItemIndex >= 0) {
        // Update quantity of existing item
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      } else {
        // Add new item to cart
        return [...prevCart, { 
          ...product, 
          quantity, 
          selectedSize, 
          selectedColor 
        }];
      }
    });
  };

  const removeFromCart = (itemId, selectedSize = null, selectedColor = null) => {
    setCart(prevCart => 
      prevCart.filter(
        item => !(item.id === itemId && 
                 item.selectedSize === selectedSize && 
                 item.selectedColor === selectedColor)
      )
    );
  };

  const updateCartItemQuantity = (itemId, quantity, selectedSize = null, selectedColor = null) => {
    setCart(prevCart => 
      prevCart.map(item => {
        if (item.id === itemId && 
            item.selectedSize === selectedSize && 
            item.selectedColor === selectedColor) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Liked items functions
  const toggleLiked = (productId) => {
    setLikedItems(prevLikedItems => {
      if (prevLikedItems.includes(productId)) {
        return prevLikedItems.filter(id => id !== productId);
      } else {
        return [...prevLikedItems, productId];
      }
    });
  };

  const isLiked = (productId) => {
    return likedItems.includes(productId);
  };

  // Calculate total items in cart
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  
  // Calculate total price
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <ShopContext.Provider value={{
      cart,
      likedItems,
      cartItemsCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateCartItemQuantity,
      clearCart,
      toggleLiked,
      isLiked
    }}>
      {children}
    </ShopContext.Provider>
  );
};