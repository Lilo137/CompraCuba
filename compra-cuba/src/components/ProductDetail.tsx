import React, { useState } from 'react';
import '../App.css';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  availability: boolean;
  details?: string;
  specifications?: string[];
}

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
  };

  return (
    <div className="product-detail-container">
      <button className="back-btn" onClick={onBack}>← Volver a productos</button>
      
      <div className="product-detail-content">
        <div className="product-image-large">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div className="product-info-detail">
          <h1>{product.name}</h1>
          <p className="category">{product.category}</p>
          <div className="price">${product.price / 100}</div>
          
          <p className="description">{product.description}</p>
          
          {product.details && (
            <div className="details">
              <h3>Detalles del producto</h3>
              <p>{product.details}</p>
            </div>
          )}
          
          {product.specifications && product.specifications.length > 0 && (
            <div className="specifications">
              <h3>Especificaciones</h3>
              <ul>
                {product.specifications.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="add-to-cart-section">
            <div className="quantity-selector">
              <label>Cantidad:</label>
              <div className="quantity-controls">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span>{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                >
                  +
                </button>
              </div>
            </div>
            
            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={!product.availability}
            >
              {product.availability ? 'Agregar al Carrito' : 'Producto Agotado'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;