import React from 'react';
import ProductSection from '../components/ProductSection';

const AnniversaryDecorations: React.FC = () => {
  return (
    <div className="max-w-6xl m-auto px-2 py-2 sm:py-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#212121] mb-4">
          Anniversary Decoration
        </h1>
        <p className="text-gray-600 text-lg">
          Celebrate your love story with our romantic anniversary decorations. 
          Create magical moments with elegant and beautiful decor arrangements.
        </p>
      </div>
      
      <ProductSection 
        title="Romantic Anniversary Themes"
        category="anniversary"
        viewAllLink="/anniversary-decorations"
      />
    </div>
  );
};

export default AnniversaryDecorations;
