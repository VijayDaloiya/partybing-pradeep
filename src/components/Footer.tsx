import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        {/* Company Info */}
        <div className={styles.companyInfo}>
          <div className={styles.logoContainer}>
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
          <p className={styles.companyDescription}>
            BalloonDekor.com offers stunning balloon decoration services for birthdays, baby showers, anniversaries, and special events across India. We make every celebration memorable with professional, hassle-free decor.
          </p>
        </div>
        
        {/* Important Links */}
        <div className={styles.footerSection}>
          <p className={styles.sectionTitle}>Important Links</p>
          <div className={styles.linksList}>
            <Link className={styles.footerLink} to="/pages/terms-and-conditions">
              Terms & Conditions
            </Link>
            <Link className={styles.footerLink} to="/pages/about-us">
              About Us
            </Link>
            <Link className={styles.footerLink} to="/pages/disclaimer">
              Disclaimer
            </Link>
            <Link className={styles.footerLink} to="/pages/privacy-policy">
              Privacy Policy
            </Link>
            <Link className={styles.footerLink} to="/explore/cancellation-policy">
              Cancellation Policy
            </Link>
          </div>
        </div>
        
        {/* Top Categories */}
        <div className={styles.footerSection}>
          <p className={styles.sectionTitle}>Top Categories</p>
          <div className={styles.linksList}>
            <Link className={styles.footerLink} to="/birthday-decorations">
              Birthday
            </Link>
            <Link className={styles.footerLink} to="/anniversary-decorations">
              Anniversary
            </Link>
            <Link className={styles.footerLink} to="/baby-shower-decorations">
              Baby Shower
            </Link>
            <Link className={styles.footerLink} to="/newborn-welcome-decoration">
              Welcome Baby
            </Link>
            <Link className={styles.footerLink} to="/kids-theme-decoration">
              Kids Theme
            </Link>
            <Link className={styles.footerLink} to="/balloon-decorations">
              Balloon Decoration
            </Link>
            <Link className={styles.footerLink} to="/first-night-decorations">
              First Night Decorations
            </Link>
            <Link className={styles.footerLink} to="/baby-ceremony-decorations">
              Baby Ceremony Decorations
            </Link>
          </div>
        </div>
        
        {/* Top Cities */}
        <div className={styles.footerSection}>
          <p className={styles.sectionTitle}>Top Cities</p>
          <div className={styles.linksList}>
            <Link className={styles.footerLink} to="/balloon-decorations/bangalore">
              Bangalore
            </Link>
            <Link className={styles.footerLink} to="/balloon-decorations/mumbai">
              Mumbai
            </Link>
            <Link className={styles.footerLink} to="/balloon-decorations/delhi">
              Delhi
            </Link>
            <Link className={styles.footerLink} to="/balloon-decorations/ahmedabad">
              Ahmedabad
            </Link>
            <Link className={styles.footerLink} to="/balloon-decorations/kolkata">
              Kolkata
            </Link>
            <Link className={styles.footerLink} to="/balloon-decorations/chennai">
              Chennai
            </Link>
            <Link className={styles.footerLink} to="/balloon-decorations/hyderabad">
              Hyderabad
            </Link>
            <Link className={styles.footerLink} to="/balloon-decorations/pune">
              Pune
            </Link>
          </div>
        </div>
        
        {/* Info */}
        <div className={styles.footerSection}>
          <p className={styles.sectionTitle}>Info</p>
          <div className={styles.linksList}>
            <Link className={styles.footerLink} to="/contact-us">
              Contact Us
            </Link>
            <Link className={styles.footerLink} to="/sitemap.xml">
              Sitemap
            </Link>
            <a 
              className={styles.footerLink} 
              href="https://balloondekor.com/our-recent-work"
              target="_blank"
              rel="noopener noreferrer"
            >
              Our Recent Work
            </a>
          </div>
        </div>
      </div>
      
      <hr className={styles.footerDivider} />
      
      {/* Copyright and Social Links */}
      <div className={styles.footerBottom}>
        <p className={styles.copyright}>© 2025 balloondekor.com - All Rights Reserved</p>
        <div className={styles.socialLinks}>
          <a 
            target="_blank" 
            rel="noopener noreferrer"
            href="https://www.facebook.com/people/Balloon-Dekor/61555933685272/"
            className={styles.socialLink}
          >
            <img 
              alt="facebook image"
              loading="lazy" 
              width="20" 
              height="20" 
              src="/images/facebook.webp" 
            />
          </a>
          <a 
            target="_blank" 
            rel="noopener noreferrer"
            href="https://x.com/balloondekor"
            className={styles.socialLink}
          >
            <img 
              alt="x image" 
              loading="lazy" 
              width="18" 
              height="18" 
              src="/images/x.webp" 
            />
          </a>
          <a 
            target="_blank" 
            rel="noopener noreferrer"
            href="https://www.instagram.com/balloondekor.official"
            className={styles.socialLink}
          >
            <img 
              alt="instagram image" 
              loading="lazy"
              width="22" 
              height="22" 
              src="/images/instagram.webp" 
            />
          </a>
          <a 
            target="_blank" 
            rel="noopener noreferrer"
            href="https://www.linkedin.com/company/balloondekor-com"
            className={styles.socialLink}
          >
            <img 
              alt="linkedin image" 
              loading="lazy"
              width="24" 
              height="24" 
              src="/images/linkedin.webp" 
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
