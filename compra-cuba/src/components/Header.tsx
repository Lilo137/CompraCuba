import React from 'react';
import { useAppContext } from '../App';
import '../App.css';

interface HeaderProps {
  onCartClick: () => void;
  onAuthClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick, onAuthClick }) => {
  const { cart } = useAppContext();
  
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h1>CompraCuba</h1>
        </div>
        <nav className="nav">
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#productos">Productos</a></li>
            <li><a href="#servicios">Servicios</a></li>
            <li><a href="#contacto">Contacto</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onAuthClick(); }}>Mi Cuenta</a></li>
          </ul>
        </nav>
        <div className="cart-icon" onClick={onCartClick}>
          <span role="img" aria-label="cart">🛒</span>
          <span className="badge">{cartItemCount}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;