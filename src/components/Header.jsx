import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  return (
    <header className="header">
      <nav className="nav">
        <h1 className="logo">🍦 Helados</h1>
        <ul className="nav-links">
          <li><a href="#hero">Inicio</a></li>
          <li><a href="#promos">Promos</a></li>
          <li><a href="#contact">Contacto</a></li>
          <li><Link to="/auth">Login</Link></li> {/* 🔐 Enlace a /auth */}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
};

export default Header;