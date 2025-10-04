import React from 'react';
import HeroSlider from '../components/HeroSlider';
import CategoryGrid from '../components/CategoryGrid';
import ProductSection from '../components/ProductSection';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import styles from './Home.module.css';

const Home: React.FC = () => {
  return (
    <div className={styles.homeContainer}>
      <HeroSlider />
      <CategoryGrid />
      <ProductSection 
        title="Birthday Decoration"
        category="birthday"
        viewAllLink="/birthday-decorations"
      />
      <ProductSection 
        title="Anniversary Decoration"
        category="anniversary"
        viewAllLink="/anniversary-decorations"
      />
      <ProductSection 
        title="Baby Shower"
        category="baby-shower"
        viewAllLink="/baby-shower-decorations"
      />
      <Testimonials />
      <FAQ />
    </div>
  );
};

export default Home;
