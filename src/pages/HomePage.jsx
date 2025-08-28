import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import ProductCategories from '../components/ProductCategories';
import ValuePropositions from '../components/ValuePropositions';

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Services />
      <ProductCategories />
      <ValuePropositions />
    </div>
  );
};

export default HomePage;