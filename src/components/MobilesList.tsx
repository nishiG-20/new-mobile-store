import React, { useState, useEffect } from 'react';
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Rating,
  IconButton,
  Paper,
  Divider,
} from '@mui/material';
import Grid from '@mui/material/GridLegacy';
import { Favorite, FavoriteBorder, ShoppingCart, Share, CompareArrows } from '@mui/icons-material';
import { motion } from 'framer-motion';

interface Mobile {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
}

const MobilesList = () => {
  const [mobiles, setMobiles] = useState<Mobile[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Mock data for all mobiles
  useEffect(() => {
    const mockMobilesData: Mobile[] = [
      {
        id: '1',
        name: 'iPhone 15 Pro Max',
        brand: 'Apple',
        price: 1199,
        originalPrice: 1299,
        image: 'https://via.placeholder.com/300x400?text=iPhone+15+Pro+Max',
        rating: 4.8,
        reviews: 2847,
      },
      {
        id: '2',
        name: 'Samsung Galaxy S24 Ultra',
        brand: 'Samsung',
        price: 1099,
        image: 'https://via.placeholder.com/300x400?text=Galaxy+S24+Ultra',
        rating: 4.7,
        reviews: 1923,
      },
      {
        id: '3',
        name: 'Google Pixel 8 Pro',
        brand: 'Google',
        price: 899,
        originalPrice: 999,
        image: 'https://via.placeholder.com/300x400?text=Pixel+8+Pro',
        rating: 4.6,
        reviews: 1456,
      },
      {
        id: '4',
        name: 'OnePlus 12',
        brand: 'OnePlus',
        price: 799,
        image: 'https://via.placeholder.com/300x400?text=OnePlus+12',
        rating: 4.5,
        reviews: 987,
      },
      {
        id: '5',
        name: 'Xiaomi 14 Ultra',
        brand: 'Xiaomi',
        price: 699,
        image: 'https://via.placeholder.com/300x400?text=Xiaomi+14+Ultra',
        rating: 4.4,
        reviews: 743,
      },
      {
        id: '6',
        name: 'iPhone 14',
        brand: 'Apple',
        price: 599,
        originalPrice: 799,
        image: 'https://via.placeholder.com/300x400?text=iPhone+14',
        rating: 4.3,
        reviews: 3421,
      },
    ];

    setMobiles(mockMobilesData);
  }, []);

  const toggleFavorite = (mobileId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(mobileId)) {
        newFavorites.delete(mobileId);
      } else {
        newFavorites.add(mobileId);
      }
      return newFavorites;
    });
  };

  const handleAddToCart = (mobile: Mobile) => {
    // Add to cart logic here
    console.log('Added to cart:', mobile.name);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <Paper
            elevation={2}
            sx={{
              p: 4,
              mb: 4,
              background: 'linear-gradient(135deg, #3f51b5 0%, #1a237e 100%)',
              color: 'white',
              textAlign: 'center',
            }}
          >
            <Box display="flex" justifyContent="center" alignItems="center" gap={2} mb={2}>
              <Typography variant="h3" fontWeight="bold">
                All Mobile Phones
              </Typography>
            </Box>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Browse our entire collection of smartphones
            </Typography>
          </Paper>
        </motion.div>

        {/* Mobile Cards */}
        <Grid container spacing={3}>
          {mobiles.map((mobile, index) => (
            <Grid item xs={12} sm={6} md={4} key={mobile.id}>
              <motion.div variants={itemVariants}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 8,
                    },
                    position: 'relative',
                  }}
                >
                  {/* Mobile Image */}
                  <CardMedia
                    component="img"
                    sx={{
                      height: 250,
                      objectFit: 'cover',
                    }}
                    image={mobile.image}
                    alt={mobile.name}
                  />

                  <CardContent sx={{ flexGrow: 1, p: 2 }}>
                    <Typography gutterBottom variant="h6" component="h2" fontWeight="bold">
                      {mobile.name}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {mobile.brand}
                    </Typography>

                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                      <Rating value={mobile.rating} precision={0.1} size="small" readOnly />
                      <Typography variant="body2" color="text.secondary">
                        ({mobile.reviews} reviews)
                      </Typography>
                    </Box>

                    <Box display="flex" alignItems="center" gap={1} mb={2}>
                      <Typography variant="h6" color="primary" fontWeight="bold">
                        ${mobile.price}
                      </Typography>
                      {mobile.originalPrice && (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ textDecoration: 'line-through' }}
                        >
                          ${mobile.originalPrice}
                        </Typography>
                      )}
                    </Box>

                    <Divider sx={{ my: 1 }} />

                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Box>
                        <IconButton
                          size="small"
                          onClick={() => toggleFavorite(mobile.id)}
                          color={favorites.has(mobile.id) ? 'error' : 'default'}
                        >
                          {favorites.has(mobile.id) ? <Favorite /> : <FavoriteBorder />}
                        </IconButton>
                        <IconButton size="small">
                          <Share />
                        </IconButton>
                        <IconButton size="small">
                          <CompareArrows />
                        </IconButton>
                      </Box>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<ShoppingCart />}
                        onClick={() => handleAddToCart(mobile)}
                      >
                        Add to Cart
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Load More Button */}
        <motion.div variants={itemVariants}>
          <Box textAlign="center" mt={4}>
            <Button variant="outlined" size="large">
              Load More Phones
            </Button>
          </Box>
        </motion.div>
      </motion.div>
    </Container>
  );
};

export default MobilesList;

