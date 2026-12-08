import React,{ createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopnest-cart')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('shopnest-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(product) {
    setCartItems(current => {
      const existing = current.find(item => item.id === product.id);
      if (existing) {
        return current.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function increaseQuantity(id) {
    setCartItems(current =>
      current.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
    );
  }

  function decreaseQuantity(id) {
    setCartItems(current =>
      current
        .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
        .filter(item => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCartItems(current => current.filter(item => item.id !== id));
  }

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = useMemo(() => ({
    cartItems, itemCount, total, addToCart,
    increaseQuantity, decreaseQuantity, removeFromCart
  }), [cartItems, itemCount, total]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
