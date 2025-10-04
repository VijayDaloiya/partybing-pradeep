import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
  const categories = [
    {
      name: 'Birthday',
      links: [
        { name: 'All Birthday', href: '/birthday-decorations' },
        { name: 'Bangalore', href: '/birthday-decorations/bangalore' },
        { name: 'Mumbai', href: '/birthday-decorations/mumbai' },
        { name: 'Delhi', href: '/birthday-decorations/delhi' },
        { name: 'Ahmedabad', href: '/birthday-decorations/ahmedabad' },
        { name: 'Kolkata', href: '/birthday-decorations/kolkata' },
        { name: 'Chennai', href: '/birthday-decorations/chennai' },
        { name: 'Hyderabad', href: '/birthday-decorations/hyderabad' },
        { name: 'Pune', href: '/birthday-decorations/pune' },
      ]
    },
    {
      name: 'Anniversary',
      links: [
        { name: 'All Anniversary', href: '/anniversary-decorations' },
        { name: 'Bangalore', href: '/anniversary-decorations/bangalore' },
        { name: 'Mumbai', href: '/anniversary-decorations/mumbai' },
        { name: 'Delhi', href: '/anniversary-decorations/delhi' },
        { name: 'Ahmedabad', href: '/anniversary-decorations/ahmedabad' },
        { name: 'Kolkata', href: '/anniversary-decorations/kolkata' },
        { name: 'Chennai', href: '/anniversary-decorations/chennai' },
        { name: 'Hyderabad', href: '/anniversary-decorations/hyderabad' },
        { name: 'Pune', href: '/anniversary-decorations/pune' },
      ]
    },
    {
      name: 'Baby Shower',
      links: [
        { name: 'All Baby Shower', href: '/baby-shower-decorations' },
        { name: 'Bangalore', href: '/baby-shower-decorations/bangalore' },
        { name: 'Mumbai', href: '/baby-shower-decorations/mumbai' },
        { name: 'Delhi', href: '/baby-shower-decorations/delhi' },
        { name: 'Ahmedabad', href: '/baby-shower-decorations/ahmedabad' },
        { name: 'Kolkata', href: '/baby-shower-decorations/kolkata' },
        { name: 'Chennai', href: '/baby-shower-decorations/chennai' },
        { name: 'Hyderabad', href: '/baby-shower-decorations/hyderabad' },
        { name: 'Pune', href: '/baby-shower-decorations/pune' },
      ]
    },
    {
      name: 'Newborn Welcome',
      links: [
        { name: 'All Newborn Welcome', href: '/newborn-welcome-decoration' },
        { name: 'Bangalore', href: '/newborn-welcome-decoration/bangalore' },
        { name: 'Mumbai', href: '/newborn-welcome-decoration/mumbai' },
        { name: 'Delhi', href: '/newborn-welcome-decoration/delhi' },
        { name: 'Ahmedabad', href: '/newborn-welcome-decoration/ahmedabad' },
        { name: 'Kolkata', href: '/newborn-welcome-decoration/kolkata' },
        { name: 'Chennai', href: '/newborn-welcome-decoration/chennai' },
        { name: 'Hyderabad', href: '/newborn-welcome-decoration/hyderabad' },
        { name: 'Pune', href: '/newborn-welcome-decoration/pune' },
      ]
    },
    {
      name: 'Kids Special',
      links: [
        { name: 'All Kids Decor', href: '/kids-theme-decoration' },
        { name: 'Jungle', href: '/kids-theme-decoration/jungle' },
        { name: 'Frozen', href: '/kids-theme-decoration/frozen' },
        { name: 'Cocomelon', href: '/kids-theme-decoration/cocomelon' },
        { name: 'Mermaid', href: '/kids-theme-decoration/mermaid' },
        { name: 'Baby Shark', href: '/kids-theme-decoration/baby-shark' },
        { name: 'Boss Baby', href: '/kids-theme-decoration/boss-baby' },
      ]
    },
    {
      name: 'Other Categories',
      links: [
        { name: 'Balloon Decoration', href: '/balloon-decorations' },
        { name: 'Bachlorette Decoration', href: '/bachelorette-decorations' },
        { name: 'Canopy Decoration', href: '/canopy-decorations' },
        { name: 'Car Boot Decorations', href: '/car-boot-decoration' },
        { name: 'First Night Decoration', href: '/first-night-decorations' },
        { name: 'Proposal Decoration', href: '/proposal-decorations' },
        { name: 'Room Decoration', href: '/room-decorations' },
        { name: 'Wedding Car', href: '/car-decoration-for-wedding' },
        { name: 'Bride Welcome', href: '/bride-welcome-decoration' },
        { name: 'Baby Ceremony', href: '/baby-ceremony-decorations' },
        { name: 'Premium Decoration', href: '/birthday-decorations/premium' },
      ]
    }
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <div className={styles.desktopNav}>
        {categories.map((category, index) => (
          <div key={index} className={styles.categoryGroup}>
            <button className={styles.categoryButton}>
              {category.name}
              <div className={styles.dropdown}>
                {category.links.map((link, linkIndex) => (
                  <Link
                    key={linkIndex}
                    className={styles.dropdownLink}
                    to={link.href}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </button>
          </div>
        ))}
      </div>
      
      {/* Mobile City Selector */}
      <div className={styles.mobileCitySelector}>
        <button className={styles.mobileCityButton}>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="#ff3e6c"
          >
            <path 
              fillRule="evenodd" 
              clipRule="evenodd"
              d="M20.8103 5.94919C21.5951 4.19841 19.8016 2.40485 18.0508 3.18969L3.64527 9.64735C1.52435 10.5981 1.43336 13.5756 3.49228 14.6541L6.508 16.2337C7.04568 16.5154 7.48464 16.9543 7.76628 17.492L9.34594 20.5077C10.4244 22.5666 13.4019 22.4757 14.3527 20.3547L20.8103 5.94919Z"
              fill="#ff3e6c"
            />
          </svg>
          Select City
          <svg 
            width="11" 
            height="6" 
            viewBox="0 0 11 6" 
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M1.5 1L5.5 5L9.5 1" 
              stroke="#124D64" 
              strokeWidth="1.5" 
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </>
  );
};

export default Navbar;
