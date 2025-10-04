import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logoContainer}>
          <div className={styles.logoWrapper}>
            {/* Mobile menu button */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="35" 
              height="35"
              viewBox="-5 -7 24 24" 
              strokeWidth="1.25" 
              className={styles.mobileMenuButton}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <path 
                fill="#212121"
                d="M1 0h5a1 1 0 1 1 0 2H1a1 1 0 1 1 0-2m7 8h5a1 1 0 0 1 0 2H8a1 1 0 1 1 0-2M1 4h12a1 1 0 0 1 0 2H1a1 1 0 1 1 0-2"
              />
            </svg>
            
            {/* Logo */}
            <Link className={styles.logo} to="/">
              <img 
                alt="logo image"
                loading="lazy" 
                width="240" 
                height="70" 
                className={styles.logoImage} 
                src="/images/1735119832811.webp" 
              />
              <span className={styles.logoText}>
                India ka party expert
              </span>
            </Link>
          </div>
          
          {/* City selector - Desktop only */}
          <div className={styles.citySelector}>
            <button className={styles.cityButton}>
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
        </div>
        
        <div className={styles.actionsContainer}>
          {/* Search icon - Mobile only */}
          <svg
            xmlns="http://www.w3.org/2000/svg" 
            width="22" 
            height="22" 
            viewBox="0 0 24 24" 
            fill="none"
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className={styles.searchIcon}
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          
          {/* Search bar - Desktop only */}
          <div className={styles.searchBar}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="24"
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.25"
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="lucide lucide-search mr-2 opacity-60"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            <div className={styles.searchInput}>
              Search for decorations...
            </div>
          </div>
          
          {/* Action buttons */}
          <div className={styles.actionButtons}>
            {/* Contact */}
            <Link 
              className={styles.contactLink} 
              to="/contact-us"
            >
              <div className={styles.contactIcon}>
                <svg
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24"
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round"
                  strokeLinejoin="round" 
                  className="lucide lucide-headset translate-y-1"
                >
                  <path
                    d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"
                  />
                  <path d="M21 16v2a4 4 0 0 1-4 4h-5"></path>
                </svg>
              </div>
              <p className={styles.contactText}>Contact</p>
            </Link>
            
            {/* Signup */}
            <button 
              className={styles.signupButton} 
              aria-label="signup"
              type="button"
            >
              <div className={styles.signupIcon}>
                <svg
                  xmlns="http://www.w3.org/2000/svg" 
                  width="22" 
                  height="22" 
                  viewBox="0 0 24 24"
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round"
                  strokeLinejoin="round" 
                  className="lucide lucide-user md:mt-auto"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <span className={styles.signupText}>Signup</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
