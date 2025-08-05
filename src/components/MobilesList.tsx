import React, { useState } from 'react';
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
import { useAppDispatch } from '../store/hooks';
import { addToCart } from '../store/slices/cartSlice';

interface Mobile {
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
}

interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name: string;
}

interface MobilesListProps {
  user?: User;
}

const MobilesList = ({ user }: MobilesListProps) => {
  const dispatch = useAppDispatch();
  const [mobiles] = useState<Mobile[]>([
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
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/0/q/d/-original-imagtc4hzawdcp4g.jpeg?q=70"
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
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/y/e/8/-original-imahyvntxfrpuw6g.jpeg?q=70"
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
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/v/s/q/12-cph2573-oneplus-original-imahf4hgzskrnmz2.jpeg?q=70"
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
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/p/8/i/-original-imagwu89u7fgsq4b.jpeg?q=70"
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
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/e/y/x/-original-imagtwh5zrcy9hfj.jpeg?q=70"
    },
    {
        "id": 6,
        "brand": "Realme",
        "model": "Realme 12 Pro+",
        "price": 399,
        "ram": "8GB",
        "storage": "256GB",
        "camera": {
            "rear": "200MP + 8MP + 2MP",
            "front": "32MP"
        },
        "battery": "5000mAh",
        "display": "6.7-inch AMOLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 6", "Bluetooth 5.2", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/b/v/c/12-pro-5g-rmx3840-realme-original-imagxgnkafjjhpmk.jpeg?q=70"
    },
    {
        "id": 7,
        "brand": "Oppo",
        "model": "Oppo Find X7",
        "price": 899,
        "ram": "12GB",
        "storage": "512GB",
        "camera": {
            "rear": "50MP + 50MP + 64MP",
            "front": "32MP"
        },
        "battery": "4800mAh",
        "display": "6.82-inch AMOLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 7", "Bluetooth 5.3", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/d/v/i/-original-imah6zxc9492ahqs.jpeg?q=70"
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
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/f/m/s/-original-imagwyhjdvhyujhg.jpeg?q=70"
    },
    {
        "id": 9,
        "brand": "Motorola",
        "model": "Moto Edge 50 Pro",
        "price": 599,
        "ram": "12GB",
        "storage": "256GB",
        "camera": {
            "rear": "50MP + 13MP + 10MP",
            "front": "32MP"
        },
        "battery": "4600mAh",
        "display": "6.7-inch OLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 6", "Bluetooth 5.2", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/g/i/n/-original-imagzhspjy5g8nh3.jpeg?q=70"
    },
    {
        "id": 10,
        "brand": "Nokia",
        "model": "Nokia X30",
        "price": 449,
        "ram": "8GB",
        "storage": "256GB",
        "camera": {
            "rear": "50MP + 13MP",
            "front": "16MP"
        },
        "battery": "4200mAh",
        "display": "6.43-inch AMOLED",
        "os": "Android 13",
        "connectivity": ["5G", "WiFi 6", "Bluetooth 5.1", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/s/g/h/c-30-ta-1345-ds-nokia-original-imah53fm6cujvgmj.jpeg?q=70"
    },
    {
        "id": 11,
        "brand": "Sony",
        "model": "Xperia 1 V",
        "price": 1199,
        "ram": "12GB",
        "storage": "256GB",
        "camera": {
            "rear": "48MP + 12MP + 12MP",
            "front": "12MP"
        },
        "battery": "5000mAh",
        "display": "6.5-inch OLED",
        "os": "Android 13",
        "connectivity": ["5G", "WiFi 6E", "Bluetooth 5.3", "NFC"],
        "image": "https://images-cdn.ubuy.co.in/6652fbb743763220705f329c-xperia-1-vi-xq-ec72-5g-dual-512gb-12gb.jpg"
    },
    {
        "id": 12,
        "brand": "Asus",
        "model": "ROG Phone 8",
        "price": 999,
        "ram": "16GB",
        "storage": "512GB",
        "camera": {
            "rear": "50MP + 13MP + 5MP",
            "front": "32MP"
        },
        "battery": "6000mAh",
        "display": "6.78-inch AMOLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 6E", "Bluetooth 5.3", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/joynde80/mobile/b/r/s/asus-rog-zs602kl-1a002in-original-imafbb7yxwncqppd.jpeg?q=70"
    },
    {
        "id": 13,
        "brand": "Poco",
        "model": "Poco F6 Pro",
        "price": 499,
        "ram": "12GB",
        "storage": "256GB",
        "camera": {
            "rear": "64MP + 8MP + 2MP",
            "front": "16MP"
        },
        "battery": "5000mAh",
        "display": "6.67-inch AMOLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 6", "Bluetooth 5.2", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/g/g/h/-original-imah4gzvtfcbtbyg.jpeg?q=70"
    },
    {
        "id": 14,
        "brand": "Infinix",
        "model": "Infinix Note 40 Pro",
        "price": 299,
        "ram": "8GB",
        "storage": "128GB",
        "camera": {
            "rear": "108MP + 2MP + 2MP",
            "front": "32MP"
        },
        "battery": "5000mAh",
        "display": "6.78-inch AMOLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 5", "Bluetooth 5.0", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/b/p/0/-original-imahfsy3hwrqavwf.jpeg?q=700"
    },
    {
        "id": 15,
        "brand": "Tecno",
        "model": "Tecno Phantom X2",
        "price": 399,
        "ram": "8GB",
        "storage": "256GB",
        "camera": {
            "rear": "64MP + 13MP + 2MP",
            "front": "32MP"
        },
        "battery": "5160mAh",
        "display": "6.8-inch AMOLED",
        "os": "Android 13",
        "connectivity": ["5G", "WiFi 6", "Bluetooth 5.1", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/n/h/2/phantom-x2-ad8-tecno-original-imah29ufvhud3hyy.jpeg?q=70"
    },
    {
        "id": 16,
        "brand": "Honor",
        "model": "Honor Magic6 Pro",
        "price": 1099,
        "ram": "12GB",
        "storage": "512GB",
        "camera": {
            "rear": "50MP + 180MP + 40MP",
            "front": "50MP"
        },
        "battery": "5600mAh",
        "display": "6.8-inch OLED",
        "os": "Android 14",
        "connectivity": ["5G", "WiFi 7", "Bluetooth 5.3", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/j70sccw0/mobile/z/g/j/honor-8-pro-duke-l09-v100r001-original-imaexdy3pcegz3df.jpeg?q=70"
    },
    {
        "id": 17,
        "brand": "Lenovo",
        "model": "Lenovo Legion Y90",
        "price": 799,
        "ram": "18GB",
        "storage": "512GB",
        "camera": {
            "rear": "64MP + 13MP",
            "front": "16MP"
        },
        "battery": "5600mAh",
        "display": "6.92-inch AMOLED",
        "os": "Android 12",
        "connectivity": ["5G", "WiFi 6", "Bluetooth 5.2", "NFC"],
        "image": "https://fdn2.gsmarena.com/vv/bigpic/lenovo-legion-y90.jpg"
    },
    {
        "id": 18,
        "brand": "Huawei",
        "model": "Huawei P60 Pro",
        "price": 999,
        "ram": "12GB",
        "storage": "512GB",
        "camera": {
            "rear": "48MP + 13MP + 48MP",
            "front": "13MP"
        },
        "battery": "4815mAh",
        "display": "6.67-inch OLED",
        "os": "HarmonyOS 3.1",
        "connectivity": ["4G", "WiFi 6", "Bluetooth 5.2", "NFC"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/m/k/i/200-pro-5g-elp-nx9-honor-original-imah3cgu3nyhy2uz.jpeg?q=70"
    },
    {
        "id": 19,
        "brand": "Micromax",
        "model": "Micromax IN Note 2",
        "price": 199,
        "ram": "4GB",
        "storage": "64GB",
        "camera": {
            "rear": "48MP + 5MP + 2MP + 2MP",
            "front": "16MP"
        },
        "battery": "5000mAh",
        "display": "6.43-inch AMOLED",
        "os": "Android 11",
        "connectivity": ["4G", "WiFi 5", "Bluetooth 5.0"],
        "image": "https://rukminim2.flixcart.com/image/312/312/ku04o7k0/mobile/r/p/j/in-note-2-e7446-micromax-original-imag787zp9hqgk7b.jpeg?q=70"
    },
    {
        "id": 20,
        "brand": "Lava",
        "model": "Lava Agni 2",
        "price": 249,
        "ram": "8GB",
        "storage": "256GB",
        "camera": {
            "rear": "50MP + 8MP + 2MP + 2MP",
            "front": "16MP"
        },
        "battery": "4700mAh",
        "display": "6.78-inch AMOLED",
        "os": "Android 13",
        "connectivity": ["5G", "WiFi 6", "Bluetooth 5.1"],
        "image": "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/h/n/z/agni-2-5g-agni-2-5g-lava-original-imahyutbv2sy6v9r.jpeg?q=70"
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

  const handleAddToCart = (mobile: Mobile) => {
    if (user?.role === 'user') {
      dispatch(addToCart(mobile));
      console.log('Added to cart:', mobile.model);
    }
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
                : 'linear-gradient(135deg, #3f51b5 0%, #1a237e 100%)',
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
                      objectFit: 'contain',
                      backgroundColor: '#f5f5f5',
                      padding: 1,
                    }}
                    image={mobile.image}
                    alt={mobile.model}
                  />

                  <CardContent sx={{ flexGrow: 1, p: 2 }}>
                    <Typography gutterBottom variant="h6" component="h2" fontWeight="bold">
                      {mobile.model}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {mobile.brand}
                    </Typography>

                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                      <Typography variant="body2" color="text.secondary">
                        {mobile.ram} • {mobile.storage}
                      </Typography>
                    </Box>

                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                      <Typography variant="body2" color="text.secondary">
                        📷 {mobile.camera.rear} | 🔋 {mobile.battery}
                      </Typography>
                    </Box>

                    {mobile.rating && (
                      <Box display="flex" alignItems="center" gap={1} mb={1}>
                        <Rating value={mobile.rating} precision={0.1} size="small" readOnly />
                        <Typography variant="body2" color="text.secondary">
                          ({mobile.reviews} reviews)
                        </Typography>
                      </Box>
                    )}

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
              Load More Phones
            </Button>
          </Box>
        </motion.div>
      </motion.div>
    </Container>
  );
};

export default MobilesList;

