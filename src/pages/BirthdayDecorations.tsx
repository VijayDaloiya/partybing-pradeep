import React from 'react';
import ProductSection from '../components/ProductSection';

const BirthdayDecorations: React.FC = () => {
  return (
    <div className="max-w-6xl m-auto px-2 py-2 sm:py-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#212121] mb-4">
          Birthday Decoration
        </h1>
        <p className="text-gray-600 text-lg">
          Make your special day unforgettable with our beautiful birthday decorations. 
          From simple home decorations to premium themed parties, we have everything you need.
        </p>
      </div>
      
      <ProductSection 
        title="Popular Birthday Decorations"
        category="birthday"
        viewAllLink="/birthday-decorations"
      />
      
      <ProductSection 
        title="Premium Birthday Themes"
        category="birthday-premium"
        viewAllLink="/birthday-decorations/premium"
      />
    </div>
  );
};

export default BirthdayDecorations;
