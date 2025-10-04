import React from 'react';
import ProductSection from '../components/ProductSection';

const NewbornWelcomeDecorations: React.FC = () => {
  return (
    <div className="max-w-6xl m-auto px-2 py-2 sm:py-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#212121] mb-4">
          Newborn Welcome Decoration
        </h1>
        <p className="text-gray-600 text-lg">
          Celebrate the arrival of your little bundle of joy with our beautiful newborn welcome decorations. 
          Create a warm and welcoming atmosphere for the new addition to your family.
        </p>
      </div>
      
      <ProductSection 
        title="Newborn Welcome Themes"
        category="newborn-welcome"
        viewAllLink="/newborn-welcome-decoration"
      />
    </div>
  );
};

export default NewbornWelcomeDecorations;
