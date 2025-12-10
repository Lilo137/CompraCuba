import React from 'react';
import '../App.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h2>Plataforma de Comercio Electrónico para MIPYMES Cubanas</h2>
          <p>CompraCuba conecta a las pequeñas y medianas empresas cubanas con clientes en todo el país, facilitando el acceso al comercio digital y promoviendo el crecimiento económico local.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Explorar Productos</button>
            <button className="btn btn-secondary">Para Empresas</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;