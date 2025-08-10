import React, { useEffect, useState } from 'react';
import promosData from '../data/promosData.json'; // 📁 Archivo JSON con promos

const Promos = () => {
  const [promos, setPromos] = useState([]);

  useEffect(() => {
    setPromos(promosData); // Simula fetch local
  }, []);

  return (
    <section id="promos" className="promos">
      <h2>Promociones</h2>
      <div className="promo-grid">
        {promos.map((promo, index) => (
          <div key={index} className="promo-card">
            <img src={promo.image} alt={promo.title} className="promo-img" />
            <h3>{promo.title}</h3>
            <p>{promo.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Promos;