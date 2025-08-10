import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';

import Header from './components/Header';
import Hero from './components/Hero';
import Promos from './components/Promos';
import Contact from './components/Contact';
import UserPanel from './components/UserPanel';
import UserForm from './components/UserForm';
import PromoPanel from './components/PromoPanel';
import AuthForm from './components/AuthForm';

import './styles/light.css';  // 🎨 Tema pastel
import './styles/dark.css';   // 🌙 Tema oscuro

const Home = () => (
  <>
    <Header />
    <Hero />
    <Promos />
    <Contact />
    <UserPanel />
    <UserForm />
    <PromoPanel />
  </>
);

const Auth = () => (
  <>
    <Header />
    <AuthForm />
  </>
);

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;