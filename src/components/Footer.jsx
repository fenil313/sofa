import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Link,
  IconButton,
  Divider
} from '@mui/material';
import {
  Facebook,
  Instagram,
  Phone,
  Email,
  LocationOn
} from '@mui/icons-material';
import { useTheme, useMediaQuery } from '@mui/material';
import logo from '../images/logo.png';

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const quickLinks = ['Home', 'Products', 'About', 'Contact'];
  const contactInfo = [
    { icon: <LocationOn />, text: '123 Furniture St, Mumbai' },
    { icon: <Phone />, text: '+91 98765 43210' },
    { icon: <Email />, text: 'info@sofashop.com' }
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#2c3e50',
        color: '#ecf0f1',
        padding: { xs: '40px 0 20px', md: '60px 0 20px' },
        marginTop: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 3 }}>
              <img 
                src={logo} 
                alt="Sofa Shop" 
                style={{ 
                  height: isMobile ? '40px' : '50px',
                  width: 'auto',
                  marginBottom: '20px'
                }} 
              />
              <Typography 
                variant="body1" 
                sx={{ 
                  color: '#bdc3c7',
                  mb: 2,
                  lineHeight: 1.6
                }}
              >
                We provide high-quality, comfortable, and stylish furniture to transform your living spaces.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                <IconButton 
                  href="#" 
                  sx={{ 
                    color: '#bdc3c7',
                    '&:hover': { 
                      color: '#1976d2',
                      backgroundColor: 'rgba(255,255,255,0.1)'
                    }
                  }}
                >
                  <Facebook />
                </IconButton>
                <IconButton 
                  href="#"
                  sx={{ 
                    color: '#bdc3c7',
                    '&:hover': { 
                      color: '#e4405f',
                      backgroundColor: 'rgba(255,255,255,0.1)'
                    }
                  }}
                >
                  <Instagram />
                </IconButton>
              </Box>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} md={2}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#fff', 
                mb: 3,
                fontWeight: 600,
                fontSize: '1.1rem'
              }}
            >
              Quick Links
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {quickLinks.map((item) => (
                <li key={item} style={{ marginBottom: '12px' }}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    sx={{ 
                      color: '#bdc3c7',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'color 0.3s ease',
                      '&:hover': { 
                        color: '#7cb342',
                        textDecoration: 'none'
                      }
                    }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={6} md={3}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#fff', 
                mb: 3,
                fontWeight: 600,
                fontSize: '1.1rem'
              }}
            >
              Contact Us
            </Typography>
            <Box>
              {contactInfo.map((item, index) => (
                <Box 
                  key={index} 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'flex-start',
                    mb: 2.5,
                    color: '#bdc3c7'
                  }}
                >
                  <Box sx={{ 
                    color: '#7cb342', 
                    mr: 1.5,
                    mt: '2px',
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    {item.icon}
                  </Box>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      fontSize: '0.95rem',
                      lineHeight: 1.5
                    }}
                  >
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Newsletter */}
          <Grid item xs={12} md={3}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#fff', 
                mb: 3,
                fontWeight: 600,
                fontSize: '1.1rem'
              }}
            >
              Newsletter
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                color: '#bdc3c7',
                mb: 2,
                fontSize: '0.95rem'
              }}
            >
              Subscribe for updates and offers.
            </Typography>
            <Box component="form" sx={{ display: 'flex', mt: 2 }}>
              <TextField
                size="small"
                placeholder="Your email"
                variant="outlined"
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#fff',
                    '& fieldset': {
                      borderColor: 'transparent',
                      borderRadius: '4px 0 0 4px'
                    },
                    '&:hover fieldset': {
                      borderColor: 'transparent'
                    }
                  }
                }}
              />
              <Button
                variant="contained"
                sx={{
                  backgroundColor: '#7cb342',
                  color: '#fff',
                  borderRadius: '0 4px 4px 0',
                  px: 3,
                  minWidth: 'auto',
                  '&:hover': {
                    backgroundColor: '#689f38'
                  }
                }}
              >
                Go
              </Button>
            </Box>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Divider 
          sx={{ 
            borderColor: 'rgba(255,255,255,0.1)', 
            mt: 5,
            mb: 3 
          }} 
        />
        <Box sx={{ textAlign: 'center' }}>
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#7f8c8d',
              fontSize: '0.9rem'
            }}
          >
            &copy; {new Date().getFullYear()} Sofa Shop. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;