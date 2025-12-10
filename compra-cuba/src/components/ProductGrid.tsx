import React, { useState } from 'react';
import { useAppContext } from '../App';
import ProductCard from './ProductCard';
import ProductDetail from './ProductDetail';
import '../App.css';

// Sample product data based on the requirements
const products = [
  {
    id: 1,
    name: "Laptop Básica",
    description: "Laptop ideal para tareas básicas de oficina y navegación web",
    price: 15000,
    image: "https://via.placeholder.com/300x200?text=Laptop",
    category: "Electrónica",
    availability: true,
    details: "Laptop de última generación con procesador rápido y buena capacidad de almacenamiento. Ideal para trabajo remoto y estudio.",
    specifications: [
      "Pantalla de 14 pulgadas",
      "8GB RAM",
      "256GB SSD",
      "Procesador Intel i5"
    ]
  },
  {
    id: 2,
    name: "Teléfono Móvil",
    description: "Teléfono móvil con buenas prestaciones para uso diario",
    price: 8000,
    image: "https://via.placeholder.com/300x200?text=Teléfono",
    category: "Electrónica",
    availability: true,
    details: "Teléfono con cámara de alta resolución, batería de larga duración y sistema operativo actualizado.",
    specifications: [
      "Pantalla de 6.1 pulgadas",
      "Cámara de 48MP",
      "Batería de 4000mAh",
      "64GB de almacenamiento"
    ]
  },
  {
    id: 3,
    name: "Artículo de Ropa",
    description: "Prenda de vestir de alta calidad y diseño cubano",
    price: 2500,
    image: "https://via.placeholder.com/300x200?text=Ropa",
    category: "Ropa",
    availability: true,
    details: "Camisa de tela natural con bordados artesanales típicos de la cultura cubana.",
    specifications: [
      "Tela 100% algodón",
      "Diseño exclusivo",
      "Tallas: S, M, L, XL",
      "Lavado a mano recomendado"
    ]
  },
  {
    id: 4,
    name: "Libro Nacional",
    description: "Libro de autor cubano con envío nacional",
    price: 800,
    image: "https://via.placeholder.com/300x200?text=Libro",
    category: "Libros",
    availability: true,
    details: "Obra literaria de un reconocido autor cubano, con temática de la identidad nacional.",
    specifications: [
      "150 páginas",
      "Tapa blanda",
      "Idioma: Español",
      "Año de publicación: 2023"
    ]
  }
];

const ProductGrid: React.FC = () => {
  const { addToCart } = useAppContext();
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const handleProductClick = (product: typeof products[0]) => {
    setSelectedProduct(product);
  };

  const handleBackToGrid = () => {
    setSelectedProduct(null);
  };

  const handleAddToCart = (product: typeof products[0], quantity: number) => {
    addToCart(product, quantity);
  };

  if (selectedProduct) {
    return <ProductDetail 
      product={selectedProduct} 
      onBack={handleBackToGrid} 
      onAddToCart={handleAddToCart} 
    />;
  }

  return (
    <section className="product-grid-section">
      <div className="container">
        <h2>Productos Destacados</h2>
        <div className="filters">
          <select>
            <option>Todas las categorías</option>
            <option>Electrónica</option>
            <option>Ropa</option>
            <option>Libros</option>
            <option>Hogar</option>
          </select>
          <input type="text" placeholder="Buscar productos..." />
        </div>
        <div className="product-grid">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => handleProductClick(product)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;