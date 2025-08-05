import React, { useState } from 'react';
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
  id: number;
  brand: string;
  model: string;
  price: number;
  ram: string;
  storage: string;
  camera: {
    rear: string;
    front: string;
  };
  battery: string;
  display: string;
  os: string;
  connectivity: string[];
  image: string;
  rating?: number;
  reviews?: number;
  originalPrice?: number;
  trendingRank: number;
  features: string[];
  isNew?: boolean;
  isOnSale?: boolean;
}

interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name: string;
}

interface TrendingSectionProps {
  user?: User;
}

const TrendingSection = ({ user }: TrendingSectionProps) => {
  const [trendingMobiles] = useState<TrendingMobile[]>([
    {
        "id": 1,
        "brand": "Apple",
        "model": "iPhone 15 Pro",
        "price": 999,
        "ram": "8GB",
        "storage": "256GB",
        "camera": {
            "rear": "48MP + 12MP + 12MP",
            "front": "12MP"
        },
        "battery": "3274mAh",
        "display": "6.1-inch OLED",
        "os": "iOS 17",
        "connectivity": ["5G", "WiFi 6E", "Bluetooth 5.3", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/0/q/d/-original-imagtc4hzawdcp4g.jpeg?q=70",
        "rating": 4.8,
        "reviews": 2847,
        "originalPrice": 1199,
        "trendingRank": 1,
        "features": ["A17 Pro Chip", "48MP Camera", "5G", "Titanium Build"],
        "isNew": true,
        "isOnSale": true
    },
    {
        "id": 2,
        "brand": "Samsung",
        "model": "Galaxy S24 Ultra",
        "price": 1199,
        "ram": "12GB",
        "storage": "512GB",
        "camera": {
            "rear": "200MP + 12MP + 10MP + 10MP",
            "front": "40MP"
        },
        "battery": "5000mAh",
        "display": "6.8-inch AMOLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 7", "Bluetooth 5.3", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/y/e/8/-original-imahyvntxfrpuw6g.jpeg?q=70",
        "rating": 4.7,
        "reviews": 1923,
        "trendingRank": 2,
        "features": ["S Pen", "200MP Camera", "120Hz AMOLED", "AI Features"],
        "isNew": false
    },
    {
        "id": 5,
        "brand": "Google",
        "model": "Pixel 8",
        "price": 699,
        "ram": "8GB",
        "storage": "128GB",
        "camera": {
            "rear": "50MP + 12MP",
            "front": "10.5MP"
        },
        "battery": "4575mAh",
        "display": "6.2-inch OLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 6E", "Bluetooth 5.3", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/e/y/x/-original-imagtwh5zrcy9hfj.jpeg?q=70",
        "rating": 4.6,
        "reviews": 1456,
        "originalPrice": 799,
        "trendingRank": 3,
        "features": ["Tensor G3", "Magic Eraser", "Pure Android", "50MP Camera"],
        "isOnSale": true
    },
    {
        "id": 3,
        "brand": "OnePlus",
        "model": "OnePlus 12",
        "price": 799,
        "ram": "16GB",
        "storage": "256GB",
        "camera": {
            "rear": "50MP + 48MP + 32MP",
            "front": "32MP"
        },
        "battery": "5400mAh",
        "display": "6.7-inch AMOLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 6", "Bluetooth 5.2", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/v/s/q/12-cph2573-oneplus-original-imahf4hgzskrnmz2.jpeg?q=70",
        "rating": 4.5,
        "reviews": 987,
        "trendingRank": 4,
        "features": ["Snapdragon 8 Gen 3", "100W Charging", "Hasselblad Camera", "120Hz"]
    },
    {
        "id": 4,
        "brand": "Xiaomi",
        "model": "Redmi Note 13 Pro",
        "price": 349,
        "ram": "8GB",
        "storage": "128GB",
        "camera": {
            "rear": "200MP + 8MP + 2MP",
            "front": "16MP"
        },
        "battery": "5000mAh",
        "display": "6.67-inch AMOLED",
        "os": "Android 13",
        "connectivity": ["5G", "WiFi 5", "Bluetooth 5.1", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/p/8/i/-original-imagwu89u7fgsq4b.jpeg?q=70",
        "rating": 4.4,
        "reviews": 743,
        "trendingRank": 5,
        "features": ["200MP Camera", "120Hz AMOLED", "5000mAh Battery", "Fast Charging"],
        "isNew": true
    },
    {
        "id": 8,
        "brand": "Vivo",
        "model": "Vivo X100 Pro",
        "price": 1099,
        "ram": "16GB",
        "storage": "512GB",
        "camera": {
            "rear": "50MP + 50MP + 64MP",
            "front": "32MP"
        },
        "battery": "5400mAh",
        "display": "6.78-inch AMOLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 6E", "Bluetooth 5.3", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/f/m/s/-original-imagwyhjdvhyujhg.jpeg?q=70",
        "rating": 4.3,
        "reviews": 3421,
        "originalPrice": 1199,
        "trendingRank": 6,
        "features": ["Professional Photography", "Zeiss Optics", "120Hz Display", "Fast Charging"],
        "isOnSale": true
    }
  ]);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const toggleFavorite = (mobileId: number) => {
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
    console.log('Added to cart:', `${mobile.brand} ${mobile.model}`);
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
              background: (theme) => theme.palette.mode === 'dark'
                ? 'linear-gradient(135deg, #bb86fc 0%, #03dac6 100%)'
                : 'linear-gradient(135deg, #ff6b6b 0%, #ffa726 100%)',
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
                      objectFit: 'contain',
                      backgroundColor: '#f5f5f5',
                      p: 1,
                    }}
                    image={mobile.image}
                    alt={`${mobile.brand} ${mobile.model}`}
                  />

                  <CardContent sx={{ flexGrow: 1, p: 2 }}>
                    <Typography gutterBottom variant="h6" component="h2" fontWeight="bold">
                      {mobile.brand} {mobile.model}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {mobile.ram} RAM, {mobile.storage} Storage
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
                      {user?.role !== 'admin' && (
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<ShoppingCart />}
                          onClick={() => handleAddToCart(mobile)}
                        >
                          Add to Cart
                        </Button>
                      )}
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
