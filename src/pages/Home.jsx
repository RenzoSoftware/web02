import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Promos from '../components/Promos';
import Contact from '../components/Contact';
import UserPanel from '../components/UserPanel';
import UserForm from '../components/UserForm';
import PromoPanel from '../components/PromoPanel';

const Home = () => {
  return (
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
};

export default Home;