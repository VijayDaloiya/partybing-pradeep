import React from 'react';
import ProductSection from '../components/ProductSection';

const BabyShowerDecorations: React.FC = () => {
  return (
    <div className="max-w-6xl m-auto px-2 py-2 sm:py-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#212121] mb-4">
          Baby Shower Decoration
        </h1>
        <p className="text-gray-600 text-lg">
          Welcome the little one with our adorable baby shower decorations. 
          From cute themes to elegant setups, make this special day memorable.
        </p>
      </div>
      
      <ProductSection 
        title="Baby Shower Themes"
        category="baby-shower"
        viewAllLink="/baby-shower-decorations"
      />
    </div>
  );
};

export default BabyShowerDecorations;
