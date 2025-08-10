import React from 'react';
import heroImg from '../assets/img/hero.jpg'; // 📁 Asegúrate de tener esta imagen

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <img src={heroImg} alt="Helado principal" className="hero-img" />
      <div className="hero-text">
        <h2>Descubre el sabor del verano</h2>
        <p>Helados artesanales con ingredientes naturales</p>
      </div>
    </section>
  );
};

export default Hero;