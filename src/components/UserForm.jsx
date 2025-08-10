import React, { useState } from 'react';

const UserForm = () => {
  const [form, setForm] = useState({ name: '', email: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Usuario registrado:', form); // 🔧 Aquí podrías guardar en localStorage o backend
    setForm({ name: '', email: '' });
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" required />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Correo" required />
      <button type="submit">Registrar</button>
    </form>
  );
};

export default UserForm;