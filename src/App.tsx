import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import simbaData from '../simba_products.json';
import type { Product, CartItem } from './types';
import { translations } from './translations';
import type { Language } from './translations';

import Layout from './components/Layout';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';

const allProducts: Product[] = (simbaData as any).products || [];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-RW', {
    style: 'currency',
    currency: 'RWF',
    minimumFractionDigits: 0,
  }).format(amount);
};

const App: React.FC = () => {
  console.log('App is rendering');
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('simba-lang');
    if (saved === 'en' || saved === 'rw' || saved === 'fr' || saved === 'sw') {
      return saved as Language;
    }
    return 'en';
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('simba-lang', language);
  }, [language]);

  const t = (key: keyof typeof translations.en) => translations[language][key];

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === productId) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <Layout
        language={language}
        setLanguage={setLanguage}
        cartCount={cartCount}
        cartTotal={formatCurrency(cartTotal)}
        onOpenCart={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      >
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                language={language}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchTerm={searchTerm}
                allProducts={allProducts}
                addToCart={addToCart}
                formatCurrency={formatCurrency}
              />
            } 
          />
          <Route 
            path="/product/:id" 
            element={
              <ProductDetail 
                language={language}
                allProducts={allProducts}
                addToCart={addToCart}
                formatCurrency={formatCurrency}
              />
            } 
          />
          <Route 
            path="/checkout" 
            element={
              <Checkout 
                language={language}
                cart={cart}
                cartTotal={cartTotal}
                formatCurrency={formatCurrency}
                clearCart={clearCart}
              />
            } 
          />
        </Routes>
      </Layout>

      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3>{t('yourCart')}</h3>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>×</button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p className="empty-cart">{t('emptyCart')}</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-info">
                      <h5>{item.name}</h5>
                      <p>{formatCurrency(item.price)}</p>
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="total">
                  <span>{t('total')}:</span>
                  <span>{formatCurrency(cartTotal)}</span>
                </div>
                <button 
                  className="checkout-btn" 
                  onClick={() => {
                    setIsCartOpen(false);
                    window.location.href = '/checkout';
                  }}
                >
                  {t('checkout')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </Router>
  );
};

export default App;
