import React from 'react';
import { Link } from 'react-router-dom';
import styles from './CategoryGrid.module.css';

const CategoryGrid: React.FC = () => {
  const categories = [
    {
      name: 'Birthday Decoration',
      image: 'https://balloondekor.com/_next/image?url=https%3A%2F%2Fcdn.balloondekor.com%2F14%2F1744900642752.webp&w=1080&q=75',
      link: '/birthday-decorations',
      alt: 'Birthday Decoration image'
    },
    {
      name: 'Kids Decoration',
      image: 'https://balloondekor.com/_next/image?url=https%3A%2F%2Fcdn.balloondekor.com%2F30%2F1744264914796.webp&w=1080&q=75',
      link: '/kids-theme-decoration',
      alt: 'Kids Decoration image'
    },
    {
      name: 'Newborn Welcome',
      image: 'https://balloondekor.com/_next/image?url=https%3A%2F%2Fcdn.balloondekor.com%2F30%2F1744264915041.webp&w=1080&q=75',
      link: '/newborn-welcome-decoration',
      alt: 'Newborn Welcome image'
    },
    {
      name: 'Anniversary Decoration',
      image: 'https://balloondekor.com/_next/image?url=https%3A%2F%2Fcdn.balloondekor.com%2F33%2F1744900327453.webp&w=1080&q=75',
      link: '/anniversary-decorations',
      alt: 'Anniversary Decoration image'
    },
    {
      name: 'Baby Shower',
      image: 'https://balloondekor.com/_next/image?url=https%3A%2F%2Fcdn.balloondekor.com%2F30%2F1744264914965.webp&w=1080&q=75',
      link: '/baby-shower-decorations',
      alt: 'Baby Shower image'
    },
    {
      name: 'Corporate Events',
      image: 'https://balloondekor.com/_next/image?url=https%3A%2F%2Fcdn.balloondekor.com%2F22%2F1746604892541.webp&w=1080&q=75',
      link: '/corporate-decoration',
      alt: 'Corporate Events image'
    }
  ];

  return (
    <div className={styles.categorySection}>
      <div className={styles.categoryContent}>
        <div className={styles.heading}>
          Explore
        </div>
        <h1 className={styles.subheading}>Wide Range of Options</h1>
        <div className={styles.categoriesGrid}>
          {categories.map((category, index) => (
            <Link key={index} className={styles.categoryItem} to={category.link}>
              <div className={styles.categoryImageContainer}>
                <img 
                  alt={category.alt} 
                  width="500" 
                  height="100" 
                  className={styles.categoryImage}
                  src={category.image}
                />
              </div>
              <p className={styles.categoryName}>
                {category.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryGrid;
