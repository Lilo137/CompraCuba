import React, { useState, createContext, useContext } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import Cart from './components/Cart';
import UserAuth from './components/UserAuth';
import Payment from './components/Payment';
import UserProfile from './components/UserProfile';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  availability: boolean;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  showCart: boolean;
  setShowCart: (show: boolean) => void;
  showAuth: boolean;
  setShowAuth: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const addToCart = (product: Product, quantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      } else {
        return [
          ...prevCart,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity,
            image: product.image
          }
        ];
      }
    });
    setShowCart(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    setCart(prevCart =>
      prevCart.map(item => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const contextValue: AppContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    showCart,
    setShowCart,
    showAuth,
    setShowAuth
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="app">
        <Header 
          onCartClick={() => setShowCart(true)} 
          onAuthClick={() => setShowAuth(true)}
        />
        
        {showCart && (
          <div className="cart-overlay">
            <Cart />
            <div className="overlay-backdrop" onClick={() => setShowCart(false)}></div>
          </div>
        )}
        
        {showAuth && (
          <div className="auth-overlay">
            <UserAuth />
            <div className="overlay-backdrop" onClick={() => setShowAuth(false)}></div>
          </div>
        )}
        
        <main className="main-content">
          <Hero />
          <ProductGrid />
        </main>
        
        <Footer />
      </div>
    </AppContext.Provider>
  );
}

export default App;
