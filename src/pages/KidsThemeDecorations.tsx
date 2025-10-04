import React from 'react';
import ProductSection from '../components/ProductSection';

const KidsThemeDecorations: React.FC = () => {
  return (
    <div className="max-w-6xl m-auto px-2 py-2 sm:py-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#212121] mb-4">
          Kids Theme Decoration
        </h1>
        <p className="text-gray-600 text-lg">
          Bring your child's favorite characters and themes to life with our amazing kids decorations. 
          From Disney themes to superhero parties, we make every celebration magical.
        </p>
      </div>
      
      <ProductSection 
        title="Popular Kids Themes"
        category="kids-theme"
        viewAllLink="/kids-theme-decoration"
      />
    </div>
  );
};

export default KidsThemeDecorations;
