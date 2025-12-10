import React from 'react';
import '../App.css';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  availability: boolean;
}

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="product-card" onClick={onClick}>
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {!product.availability && <div className="out-of-stock">Agotado</div>}
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <p className="description">{product.description}</p>
        <div className="price-cart">
          <span className="price">${product.price / 100}</span>
          <button className="add-to-cart-btn">Agregar</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;