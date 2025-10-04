import React, { useState } from 'react';
import styles from './FAQ.module.css';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What kind of events do you provide your decorations for?',
      answer: 'We provide decorations for happy birthdays, anniversaries, baby showers, newborn baby welcomes, baby boy welcomes, baby girl welcome, bachelorette parties, etc.'
    },
    {
      question: 'How do we book a service with you?',
      answer: 'Go to balloondekor.com select your city by entering your PIN code, then select a service you would like to then proceed towards payment.'
    },
    {
      question: 'How much does simple birthday decoration cost?',
      answer: 'Our decoration packages start at ₹999, and the price varies depending on the theme and setup.'
    },
    {
      question: 'In which cities is BalloonDekor available?',
      answer: 'We provide balloon decoration services in 100+ cities across India, including Delhi, Mumbai, Bangalore, Hyderabad, Kolkata, Pune, Chennai, and more.'
    },
    {
      question: 'How to contact you?',
      answer: 'You can email us or contact us through the options given on the official website'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.faqSection}>
      <div className={styles.faqContent}>
        <h2 className={styles.faqTitle}>
          Frequently Asked Questions
        </h2>
        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <button
                className={styles.faqButton}
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <svg
                  className={`${styles.faqIcon} ${openIndex === index ? styles.open : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
