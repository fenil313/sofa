import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Rating } from '@mui/material';

// Import product images
import product1 from '../images/product1.jpg';
import product2 from '../images/product2.jpg';
import product3 from '../images/product3.jpg';

const Products = () => {
  return (
    <div style={{ padding: '60px 0', backgroundColor: '#f8f9fa' }}>
      <Container>
        <h2 
          className="text-center mb-5" 
          style={{ 
            fontWeight: 'bold',
            color: '#2c3e50',
            position: 'relative',
            paddingBottom: '15px'
          }}
        >
          Our Products
          <div style={{ 
            width: '80px',
            height: '4px',
            backgroundColor: '#1976d2',
            margin: '15px auto 0',
            borderRadius: '2px'
          }} />
        </h2>
        
        <Row className="g-4">
          {/* Product 1 */}
          <Col xs={12} sm={6} lg={4}>
            <Card className="h-100" style={{ 
              border: 'none',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                width: '100%', 
                paddingTop: '75%', 
                position: 'relative',
                overflow: 'hidden'
              }}>
                <Card.Img 
                  variant="top" 
                  src={product1} 
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }} 
                />
              </div>
              <Card.Body className="d-flex flex-column">
                <span className="badge mb-2" style={{ 
                  backgroundColor: '#e8f4fd',
                  color: '#1976d2',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  width: 'fit-content'
                }}>
                  Sofas
                </span>
                <Card.Title style={{ 
                  fontWeight: '600',
                  color: '#2c3e50'
                }}>
                  Modern Sofa
                </Card.Title>
                <div className="d-flex align-items-center mb-3">
                  <Rating 
                    value={4.5} 
                    precision={0.5} 
                    readOnly 
                    size="small"
                    style={{ color: '#f1c40f' }}
                  />
                  <span className="ms-2" style={{ 
                    color: '#7f8c8d',
                    fontSize: '14px'
                  }}>
                    (4.5)
                  </span>
                </div>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <h5 className="mb-0" style={{ 
                    color: '#2c3e50',
                    fontWeight: '700'
                  }}>
                    ₹74,999
                  </h5>
                  <Button 
                    variant="primary" 
                    style={{ 
                      backgroundColor: '#1976d2',
                      border: 'none',
                      padding: '6px 16px',
                      borderRadius: '6px'
                    }}
                  >
                    Add to Cart
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Product 2 */}
          <Col xs={12} sm={6} lg={4}>
            <Card className="h-100" style={{ 
              border: 'none',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                width: '100%', 
                paddingTop: '75%', 
                position: 'relative',
                overflow: 'hidden'
              }}>
                <Card.Img 
                  variant="top" 
                  src={product2} 
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }} 
                />
              </div>
              <Card.Body className="d-flex flex-column">
                <span className="badge mb-2" style={{ 
                  backgroundColor: '#e8f4fd',
                  color: '#1976d2',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  width: 'fit-content'
                }}>
                  Chairs
                </span>
                <Card.Title style={{ 
                  fontWeight: '600',
                  color: '#2c3e50'
                }}>
                  Leather Armchair
                </Card.Title>
                <div className="d-flex align-items-center mb-3">
                  <Rating 
                    value={4.8} 
                    precision={0.5} 
                    readOnly 
                    size="small"
                    style={{ color: '#f1c40f' }}
                  />
                  <span className="ms-2" style={{ 
                    color: '#7f8c8d',
                    fontSize: '14px'
                  }}>
                    (4.8)
                  </span>
                </div>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <h5 className="mb-0" style={{ 
                    color: '#2c3e50',
                    fontWeight: '700'
                  }}>
                    ₹49,999
                  </h5>
                  <Button 
                    variant="primary" 
                    style={{ 
                      backgroundColor: '#1976d2',
                      border: 'none',
                      padding: '6px 16px',
                      borderRadius: '6px'
                    }}
                  >
                    Add to Cart
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Product 3 */}
          <Col xs={12} sm={6} lg={4}>
            <Card className="h-100" style={{ 
              border: 'none',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                width: '100%', 
                paddingTop: '75%', 
                position: 'relative',
                overflow: 'hidden'
              }}>
                <Card.Img 
                  variant="top" 
                  src={product3} 
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }} 
                />
                <span className="badge bg-danger" style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  padding: '4px 10px'
                }}>
                  
                </span>
              </div>
              <Card.Body className="d-flex flex-column">
                <span className="badge mb-2" style={{ 
                  backgroundColor: '#e8f4fd',
                  color: '#1976d2',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  width: 'fit-content'
                }}>
                  Tables
                </span>
                <Card.Title style={{ 
                  fontWeight: '600',
                  color: '#2c3e50'
                }}>
                  Coffee Table
                </Card.Title>
                <div className="d-flex align-items-center mb-3">
                  <Rating 
                    value={4.2} 
                    precision={0.5} 
                    readOnly 
                    size="small"
                    style={{ color: '#f1c40f' }}
                  />
                  <span className="ms-2" style={{ 
                    color: '#7f8c8d',
                    fontSize: '14px'
                  }}>
                    (4.2)
                  </span>
                </div>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <div>
                    <span style={{ 
                      textDecoration: 'line-through',
                      color: '#95a5a6',
                      marginRight: '10px'
                    }}>
                      ₹32,999
                    </span>
                    <span style={{ 
                      color: '#e74c3c',
                      fontWeight: 'bold'
                    }}>
                      ₹28,999
                    </span>
                  </div>
                  <Button 
                    variant="primary" 
                    style={{ 
                      backgroundColor: '#1976d2',
                      border: 'none',
                      padding: '6px 16px',
                      borderRadius: '6px'
                    }}
                  >
                    Add to Cart
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Products;