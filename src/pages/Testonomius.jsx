import React, { useState } from 'react';

const Testonomius = () => {
  const [activeStep, setActiveStep] = useState(0);

  const reviews = [
    {
      name: 'Sarah Patel',
      rating: 5,
      comment: 'Absolutely love my new sofa! The quality is exceptional.',
      date: '2024-01-15'
    },
    {
      name: 'Meet Patel',
      rating: 4,
      comment: 'Beautiful design and very comfortable.',
      date: '2024-01-10'
    },
    {
      name: 'shashank Patel',
      rating: 5,
      comment: 'Perfect addition to our living room.',
      date: '2024-01-05'
    }
  ];

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % reviews.length);
  };

  const handleBack = () => {
    setActiveStep((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div style={{ padding: '60px 20px', backgroundColor: '#f9f9f9' }}>
      <h2 style={{
        textAlign: 'center',
        color: '#1976d2',
        marginBottom: '30px',
        fontSize: '2rem',
        fontWeight: 'bold'
      }}>
        What Our Customers Say
      </h2>

      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        backgroundColor: '#fff',
        padding: '35px',
        borderRadius: '12px',
        boxShadow: '0 6px 25px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>
          {reviews[activeStep].name}
        </h3>

        <div style={{ marginBottom: '15px' }}>
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              style={{
                color: i < reviews[activeStep].rating ? '#f1c40f' : '#ddd',
                fontSize: '22px'
              }}
            >
              ★
            </span>
          ))}
        </div>

        <p style={{
          fontStyle: 'italic',
          fontSize: '1.05rem',
          lineHeight: '1.6',
          color: '#555',
          marginBottom: '15px'
        }}>
          “{reviews[activeStep].comment}”
        </p>

        <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: '25px' }}>
          {reviews[activeStep].date}
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <button
            onClick={handleBack}
            style={buttonStyle}
          >
            ← Previous
          </button>

          <span style={{ color: '#666', fontSize: '14px' }}>
            {activeStep + 1} / {reviews.length}
          </span>

          <button
            onClick={handleNext}
            style={buttonStyle}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

const buttonStyle = {
  backgroundColor: '#1976d2',
  color: '#fff',
  border: 'none',
  padding: '8px 18px',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '14px'
};

export default Testonomius;
