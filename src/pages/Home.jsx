import React from 'react';
import { Carousel } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useMediaQuery } from '@mui/material';

// Import images
import banner1 from '../images/banner1.jpg';
import room1 from '../images/room-1.jpg';
import room2 from '../images/room-2.jpg';

function Home() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <Carousel 
      fade 
      interval={5000} 
      pause={false} 
      style={{ 
        height: isMobile ? '70vh' : '100vh',
        width: '100%',
        overflow: 'hidden'
      }}
    >
      {/* First Slide */}
      <Carousel.Item style={{ height: isMobile ? '70vh' : '100vh' }}>
        <img
          className="d-block w-100 h-100"
          src={banner1}
          alt="Luxury Sofa"
          style={{ 
            objectFit: 'cover',
            filter: 'brightness(0.7)'
          }}
        />
        <Carousel.Caption 
          style={{ 
            bottom: isMobile ? '15%' : '25%',
            left: isMobile ? '5%' : '10%',
            right: isMobile ? '5%' : '50%',
            textAlign: isMobile ? 'center' : 'left',
            padding: isMobile ? '10px' : '20px'
          }}
        >
          <h1 style={{ 
            fontSize: isMobile ? '2rem' : 'clamp(2rem, 5vw, 4rem)',
            fontWeight: '700',
            marginBottom: '1rem',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            Luxury Sofa Collection
          </h1>
          <p style={{ 
            fontSize: isMobile ? '1rem' : 'clamp(1rem, 2vw, 1.5rem)',
            marginBottom: '1.5rem',
            textShadow: '1px 1px 3px rgba(0,0,0,0.7)'
          }}>
            Experience unparalleled comfort and style
          </p>
          <button 
            className="btn btn-primary px-4 py-2" 
            style={{
              fontSize: isMobile ? '0.9rem' : '1.1rem',
              fontWeight: '600',
              borderRadius: '4px',
              border: 'none',
              padding: isMobile ? '8px 20px' : '10px 25px'
            }}
          >
            SHOP NOW
          </button>
        </Carousel.Caption>
      </Carousel.Item>

      {/* Second Slide */}
      <Carousel.Item style={{ height: isMobile ? '70vh' : '100vh' }}>
        <img
          className="d-block w-100 h-100"
          src={room1}
          alt="Modern Living Room"
          style={{ 
            objectFit: 'cover',
            filter: 'brightness(0.7)'
          }}
        />
        <Carousel.Caption 
          style={{ 
            bottom: isMobile ? '15%' : '25%',
            left: isMobile ? '5%' : '10%',
            right: isMobile ? '5%' : '10%',
            textAlign: 'center',
            padding: isMobile ? '10px' : '20px'
          }}
        >
          <h1 style={{ 
            fontSize: isMobile ? '2rem' : 'clamp(2rem, 5vw, 4rem)',
            fontWeight: '700',
            marginBottom: '1rem',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            Modern Living Spaces
          </h1>
          <p style={{ 
            fontSize: isMobile ? '1rem' : 'clamp(1rem, 2vw, 1.5rem)',
            marginBottom: '1.5rem',
            textShadow: '1px 1px 3px rgba(0,0,0,0.7)'
          }}>
            Transform your home with our designs
          </p>
        </Carousel.Caption>
      </Carousel.Item>

      {/* Third Slide */}
      <Carousel.Item style={{ height: isMobile ? '70vh' : '100vh' }}>
        <img
          className="d-block w-100 h-100"
          src={room2}
          alt="Elegant Interior"
          style={{ 
            objectFit: 'cover',
            filter: 'brightness(0.7)'
          }}
        />
        <Carousel.Caption 
          style={{ 
            bottom: isMobile ? '15%' : '25%',
            left: isMobile ? '5%' : '50%',
            right: isMobile ? '5%' : '10%',
            textAlign: isMobile ? 'center' : 'right',
            padding: isMobile ? '10px' : '20px'
          }}
        >
          <h1 style={{ 
            fontSize: isMobile ? '2rem' : 'clamp(2rem, 5vw, 4rem)',
            fontWeight: '700',
            marginBottom: '1rem',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            Elegant Interiors
          </h1>
          <p style={{ 
            fontSize: isMobile ? '1rem' : 'clamp(1rem, 2vw, 1.5rem)',
            marginBottom: '1.5rem',
            textShadow: '1px 1px 3px rgba(0,0,0,0.7)'
          }}>
            Where style meets comfort
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Home;