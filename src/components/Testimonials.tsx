import React from 'react';
import styles from './Testimonials.module.css';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sreeram Rangan',
      location: 'Jamshedpur',
      rating: 4.8,
      review: 'Amazing experience, loved the decoration that was done by them. It was timely done and everything looked beautiful. I would highly recommend using their service for any kind of decoration.',
      initial: 'S'
    },
    {
      id: 2,
      name: 'Diya Wagh',
      location: 'Hyderabad',
      rating: 5.0,
      review: 'We had a good experience they helped me a lot and in short span they managed me a good decorations thank you once again.',
      initial: 'D'
    },
    {
      id: 3,
      name: 'Reema Surana',
      location: 'Kolkata',
      rating: 4.7,
      review: 'We had ordered for balloons and the normal ones as per red and black theme. They were amazing in delivering it promptly and good quality ones. Will surely contact them for future events.',
      initial: 'R'
    },
    {
      id: 4,
      name: 'Aaradhya Karnik',
      location: 'Mumbai',
      rating: 4.7,
      review: 'Birthday Decor was done so wonderfully..There team come on time & finish the work with alloted time',
      initial: 'A'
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
    <div className={styles.testimonialsSection}>
      <div className={styles.testimonialsContent}>
        <h2 className={styles.testimonialsTitle}>
          What Our Customers Say
        </h2>
        <div className={styles.testimonialsContainer}>
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={styles.testimonialCard}
            >
              <div>
                <StarRating rating={testimonial.rating} />
                <p className={styles.testimonialText}>
                  {testimonial.review}
                </p>
              </div>
              <div className={styles.testimonialFooter}>
                <div className={styles.avatar}>
                  {testimonial.initial}
                </div>
                <div className={styles.customerInfo}>
                  <p className={styles.customerName}>{testimonial.name}</p>
                  <div className={styles.locationInfo}>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="14"
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="#6B7280" 
                      strokeWidth="2"
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className={styles.locationIcon}
                    >
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span className={styles.locationText}>{testimonial.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
