import React from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { Button, TextField, Typography, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Phone, Email, LocationOn, Send } from '@mui/icons-material';

const Contact = () => {
  const StyledButton = styled(Button)({
    padding: '10px 30px',
    textTransform: 'none',
    fontSize: '1rem',
    marginTop: '1rem',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    },
  });

  return (
    <Box sx={{ py: 8, backgroundColor: '#f8f9fa' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={6}>
          <Typography 
            variant="h3" 
            component="h2" 
            gutterBottom 
            sx={{ 
              fontWeight: 'bold',
              color: '#2c3e50',
              position: 'relative',
              display: 'inline-block',
              '&:after': {
                content: '""',
                position: 'absolute',
                width: '80px',
                height: '4px',
                backgroundColor: '#1976d2',
                bottom: '-15px',
                left: '50%',
                transform: 'translateX(-50%)',
                borderRadius: '2px'
              }
            }}
          >
            Contact Us
          </Typography>
          <Typography 
            variant="subtitle1" 
            color="text.secondary" 
            mt={3}
          >
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </Typography>
        </Box>

        <Row className="g-5">
          <Col md={5}>
            <Box 
              sx={{ 
                backgroundColor: 'white', 
                p: 4, 
                borderRadius: 2,
                boxShadow: 3,
                height: '100%'
              }}
            >
              <Typography variant="h5" gutterBottom sx={{ fontWeight: '600', mb: 4, color: '#2c3e50' }}>
                Get in Touch
              </Typography>
              
              <Box mb={4}>
                <Box display="flex" mb={3} alignItems="flex-start">
                  <LocationOn 
                    color="primary" 
                    sx={{ 
                      fontSize: 28, 
                      mr: 2, 
                      mt: 0.5 
                    }} 
                  />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: '600', color: '#2c3e50' }}>
                      Our Location
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      123 Furniture Street<br />
                      Ahmedabad, Gujarat 400001<br />
                      India
                    </Typography>
                  </Box>
                </Box>

                <Box display="flex" mb={3} alignItems="center">
                  <Phone 
                    color="primary" 
                    sx={{ 
                      fontSize: 24, 
                      mr: 2 
                    }} 
                  />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: '600', color: '#2c3e50' }}>
                      Phone Number
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      +91 98765 43210
                    </Typography>
                  </Box>
                </Box>

                <Box display="flex" alignItems="center">
                  <Email 
                    color="primary" 
                    sx={{ 
                      fontSize: 24, 
                      mr: 2 
                    }} 
                  />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: '600', color: '#2c3e50' }}>
                      Email Address
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      info@sofashop.com
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box mt={5}>
                <Typography variant="h6" sx={{ fontWeight: '600', mb: 2, color: '#2c3e50' }}>
                  Business Hours
                </Typography>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="text.secondary">Monday - Friday</Typography>
                  <Typography variant="body2" color="text.secondary">9:00 AM - 8:00 PM</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="text.secondary">Saturday</Typography>
                  <Typography variant="body2" color="text.secondary">10:00 AM - 6:00 PM</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Sunday</Typography>
                  <Typography variant="body2" color="text.secondary">Closed</Typography>
                </Box>
              </Box>
            </Box>
          </Col>

          <Col md={7}>
            <Box 
              sx={{ 
                backgroundColor: 'white', 
                p: 4, 
                borderRadius: 2,
                boxShadow: 3
              }}
            >
              <Typography variant="h5" gutterBottom sx={{ fontWeight: '600', mb: 4, color: '#2c3e50' }}>
                Send us a Message
              </Typography>
              <Form>
                <Row>
                  <Col md={6} className="mb-3">
                    <TextField
                      fullWidth
                      label="Your Name"
                      variant="outlined"
                      size="small"
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <TextField
                      fullWidth
                      label="Your Email"
                      variant="outlined"
                      size="small"
                      type="email"
                    />
                  </Col>
                </Row>
                <div className="mb-3">
                  <TextField
                    fullWidth
                    label="Subject"
                    variant="outlined"
                    size="small"
                  />
                </div>
                <div className="mb-4">
                  <TextField
                    fullWidth
                    label="Your Message"
                    variant="outlined"
                    multiline
                    rows={6}
                  />
                </div>
                <StyledButton
                  variant="contained"
                  color="primary"
                  endIcon={<Send />}
                >
                  Send Message
                </StyledButton>
              </Form>
            </Box>
          </Col>
        </Row>
      </Container>
    </Box>
  );
};

export default Contact;