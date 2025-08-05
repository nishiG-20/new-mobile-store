import React, { useState, useEffect } from 'react';
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  Rating,
  IconButton,
  Paper,
  Divider,
} from '@mui/material';
import Grid from '@mui/material/GridLegacy';
import {
  TrendingUp,
  Favorite,
  FavoriteBorder,
  ShoppingCart,
  Share,
  CompareArrows,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

interface TrendingMobile {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  trendingRank: number;
  features: string[];
  isNew?: boolean;
  isOnSale?: boolean;
  isFavorite?: boolean;
}

const TrendingSection = ()=> {
  const [trendingMobiles, setTrendingMobiles] = useState<TrendingMobile[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Mock data for trending mobiles
  useEffect(() => {
    const mockTrendingData: TrendingMobile[] = [
      {
        id: '1',
        name: 'iPhone 15 Pro Max',
        brand: 'Apple',
        price: 1199,
        originalPrice: 1299,
        image: 'https://via.placeholder.com/300x400?text=iPhone+15+Pro+Max',
        rating: 4.8,
        reviews: 2847,
        trendingRank: 1,
        features: ['A17 Pro Chip', '48MP Camera', '5G', 'Titanium Build'],
        isNew: true,
        isOnSale: true,
      },
      {
        id: '2',
        name: 'Samsung Galaxy S24 Ultra',
        brand: 'Samsung',
        price: 1099,
        image: 'https://via.placeholder.com/300x400?text=Galaxy+S24+Ultra',
        rating: 4.7,
        reviews: 1923,
        trendingRank: 2,
        features: ['S Pen', '200MP Camera', '120Hz AMOLED', 'AI Features'],
        isNew: false,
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
        trendingRank: 3,
        features: ['Tensor G3', 'Magic Eraser', 'Pure Android', '50MP Camera'],
        isOnSale: true,
      },
      {
        id: '4',
        name: 'OnePlus 12',
        brand: 'OnePlus',
        price: 799,
        image: 'https://via.placeholder.com/300x400?text=OnePlus+12',
        rating: 4.5,
        reviews: 987,
        trendingRank: 4,
        features: ['Snapdragon 8 Gen 3', '100W Charging', 'Hasselblad Camera', '120Hz'],
      },
      {
        id: '5',
        name: 'Xiaomi 14 Ultra',
        brand: 'Xiaomi',
        price: 699,
        image: 'https://via.placeholder.com/300x400?text=Xiaomi+14+Ultra',
        rating: 4.4,
        reviews: 743,
        trendingRank: 5,
        features: ['Leica Camera', 'Snapdragon 8 Gen 3', '90W Charging', 'MIUI 15'],
        isNew: true,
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
        trendingRank: 6,
        features: ['A15 Bionic', 'Dual Camera', 'Face ID', 'iOS 17'],
        isOnSale: true,
      },
    ];

    setTrendingMobiles(mockTrendingData);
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

  const handleAddToCart = (mobile: TrendingMobile) => {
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
              background: 'linear-gradient(135deg, #ff6b6b 0%, #ffa726 100%)',
              color: 'white',
              textAlign: 'center',
            }}
          >
            <Box display="flex" justifyContent="center" alignItems="center" gap={2} mb={2}>
              <TrendingUp fontSize="large" />
              <Typography variant="h3" fontWeight="bold">
                Trending Mobile Phones
              </Typography>
            </Box>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Discover the most popular smartphones based on customer reviews and sales
            </Typography>
          </Paper>
        </motion.div>

        {/* Trending Stats */}
        <motion.div variants={itemVariants}>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={4}>
              <Paper elevation={1} sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h4" color="primary" fontWeight="bold">
                  {trendingMobiles.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Trending Models
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Paper elevation={1} sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h4" color="success.main" fontWeight="bold">
                  {trendingMobiles.filter(m => m.isOnSale).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  On Sale
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Paper elevation={1} sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h4" color="warning.main" fontWeight="bold">
                  {trendingMobiles.filter(m => m.isNew).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  New Arrivals
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </motion.div>

        {/* Trending Mobile Cards */}
        <Grid container spacing={3}>
          {trendingMobiles.map((mobile, index) => (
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
                  {/* Trending Rank Badge */}
                  <Chip
                    label={`#${mobile.trendingRank}`}
                    color="primary"
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      zIndex: 1,
                      fontWeight: 'bold',
                    }}
                  />

                  {/* Status Badges */}
                  <Box sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}>
                    {mobile.isNew && (
                      <Chip
                        label="NEW"
                        color="success"
                        size="small"
                        sx={{ mb: 0.5, display: 'block' }}
                      />
                    )}
                    {mobile.isOnSale && (
                      <Chip
                        label="SALE"
                        color="error"
                        size="small"
                        sx={{ display: 'block' }}
                      />
                    )}
                  </Box>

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

                    <Box mb={2}>
                      {mobile.features.slice(0, 2).map((feature, idx) => (
                        <Chip
                          key={idx}
                          label={feature}
                          size="small"
                          variant="outlined"
                          sx={{ mr: 0.5, mb: 0.5 }}
                        />
                      ))}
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
              Load More Trending Phones
            </Button>
          </Box>
        </motion.div>
      </motion.div>
    </Container>
  );
};

export default TrendingSection;
