import React from 'react';
import { useAppContext } from '../App';
import '../App.css';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity } = useAppContext();

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Carrito de Compras</h2>
      </div>
      
      <div className="cart-items">
        {cart.length === 0 ? (
          <p>El carrito está vacío</p>
        ) : (
          cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="item-details">
                <h3>{item.name}</h3>
                <div className="quantity-controls">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="item-price">
                ${(item.price * item.quantity / 100).toFixed(2)}
                <button 
                  className="remove-item"
                  onClick={() => removeFromCart(item.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="cart-summary">
        <div className="total">
          <strong>Total: ${getTotalPrice() / 100}</strong>
        </div>
        <button className="checkout-btn">Proceder al Pago</button>
      </div>
    </div>
  );
};

export default Cart;