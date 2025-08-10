import React, { useState } from 'react';

const PromoPanel = () => {
  const [promo, setPromo] = useState({ title: '', description: '', image: '' });

  const handleChange = e => {
    setPromo({ ...promo, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Promo agregada:', promo); // 🔧 Aquí podrías guardar en localStorage o backend
    setPromo({ title: '', description: '', image: '' });
  };

  return (
    <form className="promo-panel" onSubmit={handleSubmit}>
      <input name="title" value={promo.title} onChange={handleChange} placeholder="Título" required />
      <input name="description" value={promo.description} onChange={handleChange} placeholder="Descripción" required />
      <input name="image" value={promo.image} onChange={handleChange} placeholder="URL de imagen" required />
      <button type="submit">Agregar Promo</button>
    </form>
  );
};

export default PromoPanel;