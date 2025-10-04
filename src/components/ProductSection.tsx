import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ProductSection.module.css';

interface Product {
  id: string;
  name: string;
  image: string;
  price: string;
  rating: number;
  reviewCount: number;
  link: string;
}

interface ProductSectionProps {
  title: string;
  category?: string;
  viewAllLink: string;
}

const ProductSection: React.FC<ProductSectionProps> = ({ title, viewAllLink }) => {
  // Sample product data - in a real app, this would come from an API
  const products: Product[] = [
    {
      id: '1',
      name: 'Simple Balloon Decor for Home',
      image: '/images/1744461848882.webp',
      price: '₹999',
      rating: 4.9,
      reviewCount: 487,
      link: '/product/simple-balloon-decor-for-home'
    },
    {
      id: '2',
      name: 'Premium Birthday Decoration',
      image: '/images/1744628934532.webp',
      price: '₹1,999',
      rating: 4.8,
      reviewCount: 234,
      link: '/product/premium-birthday-decoration'
    },
    {
      id: '3',
      name: 'Kids Theme Decoration',
      image: '/images/1744644785613.webp',
      price: '₹1,499',
      rating: 4.7,
      reviewCount: 156,
      link: '/product/kids-theme-decoration'
    },
    {
      id: '4',
      name: 'Anniversary Special Decoration',
      image: '/images/1744707961794.webp',
      price: '₹2,499',
      rating: 4.9,
      reviewCount: 89,
      link: '/product/anniversary-special-decoration'
    }
  ];

  const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    const fullStars = Math.floor(rating);
    
    return (
      <div className={styles.starRating}>
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            width="16"
            height="16"
            viewBox="0 0 10 10"
            fill={i < fullStars ? "#F59E0B" : "#E5E7EB"}
            xmlns="http://www.w3.org/2000/svg"
            className={styles.starIcon}
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4.99916 8.38808L2.45018 9.68873C2.08251 9.87634 1.65872 9.56283 1.73055 9.15636L2.21345 6.42368L0.181743 4.50152C-0.122514 4.21367 0.0408026 3.7017 0.455544 3.64321L3.2775 3.24522L4.55347 0.735874C4.73881 0.371379 5.25951 0.371378 5.44485 0.735874L6.72083 3.24522L9.54278 3.64321C9.95752 3.7017 10.1208 4.21367 9.81658 4.50152L7.78488 6.42368L8.26777 9.15636C8.3396 9.56283 7.91581 9.87634 7.54815 9.68873L4.99916 8.38808Z"
            />
          </svg>
        ))}
        <span className={styles.ratingValue}>({rating})</span>
      </div>
    );
  };

  return (
    <div className={styles.productSection}>
      <div>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{title}</h2>
          <Link
            className={styles.viewAllLink}
            to={viewAllLink}
          >
            View All
          </Link>
        </div>
        <div className={styles.productsGrid}>
          {products.map((product) => (
            <Link key={product.id} className={styles.productCard} to={product.link}>
              <div className={styles.productImageContainer}>
                <div className={styles.productImageWrapper}>
                  <img
                    alt={product.name}
                    width="400"
                    height="200"
                    className={styles.productImage}
                    src={product.image}
                  />
                </div>
                <div className={styles.ratingBadge}>
                  <p className={styles.ratingText}>
                    {product.rating}
                    <svg width="12" height="12" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M4.99916 8.38808L2.45018 9.68873C2.08251 9.87634 1.65872 9.56283 1.73055 9.15636L2.21345 6.42368L0.181743 4.50152C-0.122514 4.21367 0.0408026 3.7017 0.455544 3.64321L3.2775 3.24522L4.55347 0.735874C4.73881 0.371379 5.25951 0.371378 5.44485 0.735874L6.72083 3.24522L9.54278 3.64321C9.95752 3.7017 10.1208 4.21367 9.81658 4.50152L7.78488 6.42368L8.26777 9.15636C8.3396 9.56283 7.91581 9.87634 7.54815 9.68873L4.99916 8.38808Z"
                        fill="#E3B100"
                      />
                    </svg>
                  </p>
                  <p className={styles.ratingCount}>({product.reviewCount})</p>
                </div>
              </div>
              <div className={styles.productInfo}>
                <h3 className={styles.productName}>{product.name}</h3>
                <div className={styles.productFooter}>
                  <span className={styles.productPrice}>{product.price}</span>
                  <StarRating rating={product.rating} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductSection;
