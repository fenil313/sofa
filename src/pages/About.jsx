import React from 'react';
import { 
  Typography, 
  Button, 
  Box,
  Container
} from '@mui/material';

// Import local image
import aboutImage from '../images/about.jpg';

const About = () => {
  return (
    <Box 
      component="section" 
      sx={{ 
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        backgroundColor: '#f9f9f9'
      }}
    >
      <Box 
        sx={{ 
          width: '100%',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' }
        }}
      >
        {/* Image Section - Full Height */}
        <Box
          component="div"
          sx={{
            width: { xs: '100%', md: '50%' },
            minHeight: { xs: '50vh', md: '100vh' },
            backgroundImage: `url(${aboutImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        
        {/* Content Section - Full Height */}
        <Box
          sx={{
            width: { xs: '100%', md: '50%' },
            minHeight: { xs: 'auto', md: '100vh' },
            p: { xs: 4, md: 8 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: 'white',
            overflowY: 'auto'
          }}
        >
          <Typography 
            variant="h3" 
            component="h1" 
            sx={{ 
              fontWeight: 'bold',
              color: '#1976d2',
              mb: 3,
              fontSize: { xs: '1.8rem', md: '2.2rem' }
            }}
          >
            About Our Company
            <Box 
              component="span" 
              sx={{ 
                display: 'block',
                width: '60px',
                height: '4px',
                backgroundColor: '#1976d2',
                mt: 2
              }} 
            />
          </Typography>
          
          <Typography 
            variant="body1" 
            sx={{ 
              mb: 3,
              lineHeight: 1.8,
              color: 'rgba(0, 0, 0, 0.7)',
              fontSize: '1.1rem'
            }}
          >
            Welcome to our world of exquisite furniture design. We create pieces that blend timeless elegance with modern functionality.
          </Typography>

          <Box sx={{ mt: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: '4px',
                textTransform: 'uppercase',
                fontWeight: 'bold',
                backgroundColor: '#1976d2',
                '&:hover': {
                  backgroundColor: '#1565c0',
                  transform: 'translateY(-2px)',
                  boxShadow: 2
                },
                transition: 'all 0.3s ease'
              }}
            >
              Learn More
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default About;