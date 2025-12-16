import React, { useState, useEffect } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Container, 
  Box, 
  IconButton, 
  Drawer, 
  List, 
  ListItem, 
  ListItemText, 
  Button 
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Logo from "../images/logo.png";

// All pages in the application - Simple string format
const pages = ['Home', 'About', 'Product', 'Testonomius', 'Contact' ];

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <AppBar 
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
        color: scrolled ? '#154225' : '#fff',
        transition: 'all 0.3s ease',
        boxShadow: scrolled ? '0 2px 10px rgba(0,0,0,0.1)' : 'none',
        py: 1
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          {/* Logo */}
          <Box 
            onClick={() => scrollToSection('home')}
            sx={{ 
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: 'inherit',
              flexGrow: { xs: 1, md: 0 },
              cursor: 'pointer'
            }}
          >
            <img 
              src={Logo}
              alt="Logo"
              style={{ 
                height: '40px', 
                width: 'auto',
                filter: scrolled ? 'none' : 'brightness(0) invert(1)'
              }}
            />
          </Box>

          {/* Desktop Navigation */}
          <Box sx={{ 
            display: { xs: 'none', md: 'flex' }, 
            ml: 'auto',
            gap: 2,
            alignItems: 'center'
          }}>
            {pages.map((page) => (
              <Button
                key={page}
                onClick={() => scrollToSection(page)}
                sx={{
                  color: 'inherit',
                  textTransform: 'none',
                  fontSize: '1rem',
                  fontWeight: 500,
                  position: 'relative',
                  '&:after': {
                    content: '""',
                    position: 'absolute',
                    width: '0%',
                    height: '2px',
                    bottom: 0,
                    left: '50%',
                    backgroundColor: 'currentColor',
                    transition: 'all 0.3s ease',
                    transform: 'translateX(-50%)'
                  },
                  '&:hover:after': {
                    width: '100%'
                  }
                }}
              >
                {page}
              </Button>
            ))}
            <Button
              variant="contained"
              onClick={() => scrollToSection('contact')}
              sx={{
                ml: 2,
                backgroundColor: '#154225',
                color: '#fff',
                px: 3,
                py: 1,
                borderRadius: '30px',
                textTransform: 'none',
                fontWeight: 500,
                '&:hover': {
                  backgroundColor: '#0d2e1a',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 12px rgba(21, 66, 37, 0.2)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Contact Us
            </Button>
          </Box>

          {/* Mobile menu button */}
          <IconButton
            color="inherit"
            onClick={toggleDrawer}
            sx={{ 
              ml: 'auto',
              display: { md: 'none' },
              color: scrolled ? '#154225' : '#fff'
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer}
        PaperProps={{
          sx: {
            width: '280px',
            backgroundColor: '#154225',
            color: '#fff'
          }
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={toggleDrawer} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ px: 2 }}>
          {pages.map((page) => (
            <ListItem 
              key={page}
              onClick={() => scrollToSection(page)}
              sx={{
                color: '#fff',
                py: 1.5,
                borderRadius: 1,
                mb: 0.5,
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              <ListItemText 
                primary={page} 
                primaryTypographyProps={{ 
                  fontWeight: 500,
                  fontSize: '1.1rem'
                }} 
              />
            </ListItem>
          ))}
          <Button
            variant="contained"
            fullWidth
            onClick={() => scrollToSection('contact')}
            sx={{
              mt: 2,
              backgroundColor: '#fff',
              color: '#154225',
              py: 1.5,
              borderRadius: '30px',
              fontWeight: 500,
              '&:hover': {
                backgroundColor: '#f5f5f5'
              }
            }}
          >
            Contact Us
          </Button> 
        </List>
      </Drawer>
    </AppBar>
  );
}

export default Header;