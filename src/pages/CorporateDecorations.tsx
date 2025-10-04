import React from 'react';
import ProductSection from '../components/ProductSection';

const CorporateDecorations: React.FC = () => {
  return (
    <div className="max-w-6xl m-auto px-2 py-2 sm:py-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#212121] mb-4">
          Corporate Decoration
        </h1>
        <p className="text-gray-600 text-lg">
          Make your corporate events and office celebrations stand out with our professional decoration services. 
          From product launches to company anniversaries, we create impressive setups.
        </p>
      </div>
      
      <ProductSection 
        title="Corporate Event Themes"
        category="corporate"
        viewAllLink="/corporate-decoration"
      />
    </div>
  );
};

export default CorporateDecorations;
