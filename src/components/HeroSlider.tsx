import React from 'react';
import { Link } from 'react-router-dom';
import styles from './HeroSlider.module.css';

const HeroSlider: React.FC = () => {
  const slides = [
    {
      id: 1,
      title: 'Balloon Decoration',
      image: '/images/1747048045829.webp',
      link: '/balloon-decorations',
      alt: 'Balloon Decoration'
    },
    {
      id: 2,
      title: 'Corporate Decoration',
      image: '/images/1746625084591.webp',
      link: '/corporate-decoration',
      alt: 'Corporate Decoration'
    },
    {
      id: 3,
      title: 'Wedding Car Decoration',
      image: '/images/1744893222395.webp',
      link: '/car-boot-decoration',
      alt: 'Wedding Car Decoration'
    }
  ];

  return (
    <div className={styles.sliderContainer}>
      <div className={styles.sliderWrapper}>
        <div className={styles.carousel} role="region" aria-roledescription="carousel">
          <div className={styles.carouselContent}>
            <div className={styles.slidesContainer}>
              {slides.map((slide) => (
                <div 
                  key={slide.id}
                  role="group" 
                  aria-roledescription="slide"
                  className={styles.slide}
                >
                  <Link className={styles.slideLink} to={slide.link}>
                    <img
                      alt={slide.alt}
                      width="300"
                      height="200"
                      className={styles.slideImage}
                      src={slide.image}
                    />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
