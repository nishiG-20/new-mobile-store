import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  CardMedia,
  Button,
  IconButton,
  Paper,
  Divider,
  Chip,
  Alert,
} from '@mui/material';
import Grid from '@mui/material/GridLegacy';
import {
  Add,
  Remove,
  Delete,
  ShoppingCart,
  CreditCard,
  LocalShipping,
  Security,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { removeFromCart, updateQuantity, clearCart } from '../store/slices/cartSlice';
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTax,
  selectCartShipping,
  selectCartTotal,
} from '../store/selectors/cartSelectors';


interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name: string;
}

interface CartProps {
  user: User;
}

const Cart: React.FC<CartProps> = ({ user }) => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const tax = useAppSelector(selectCartTax);
  const shipping = useAppSelector(selectCartShipping);
  const total = useAppSelector(selectCartTotal);
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleUpdateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(id));
      return;
    }

    dispatch(updateQuantity({ id, quantity: newQuantity }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    setLoading(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear cart after successful purchase
      dispatch(clearCart());
      setOrderSuccess(true);
      
      // Hide success message after 5 seconds
      setTimeout(() => setOrderSuccess(false), 5000);
    } catch (error) {
      console.error('Checkout failed:', error);
    } finally {
      setLoading(false);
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

  if (orderSuccess) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 6,
              textAlign: 'center',
              background: (theme) => theme.palette.mode === 'dark'
                ? 'linear-gradient(135deg, #1a4d3a 0%, #2d7a2d 100%)'
                : 'linear-gradient(135deg, #4caf50 0%, #81c784 100%)',
              color: 'white',
            }}
          >
            <Box sx={{ mb: 3 }}>
              <ShoppingCart sx={{ fontSize: 80, mb: 2 }} />
              <Typography variant="h3" fontWeight="bold" gutterBottom>
                Order Successful! 🎉
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                Thank you for your purchase, {user.name}!
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, opacity: 0.8 }}>
                Your order has been confirmed and will be shipped soon.
                You'll receive a confirmation email shortly.
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
              href="/mobiles"
            >
              Continue Shopping
            </Button>
          </Paper>
        </motion.div>
      </Container>
    );
  }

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
                : 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              color: 'white',
              textAlign: 'center',
            }}
          >
            <Box display="flex" justifyContent="center" alignItems="center" gap={2} mb={2}>
              <ShoppingCart fontSize="large" />
              <Typography variant="h3" fontWeight="bold">
                Shopping Cart
              </Typography>
            </Box>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
            </Typography>
          </Paper>
        </motion.div>

        {cartItems.length === 0 ? (
          <motion.div variants={itemVariants}>
            <Paper elevation={1} sx={{ p: 6, textAlign: 'center' }}>
              <ShoppingCart sx={{ fontSize: 100, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h5" gutterBottom>
                Your cart is empty
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                Looks like you haven't added any items to your cart yet.
              </Typography>
              <Button
                variant="contained"
                size="large"
                href="/mobiles"
                startIcon={<ShoppingCart />}
              >
                Start Shopping
              </Button>
            </Paper>
          </motion.div>
        ) : (
          <Grid container spacing={3}>
            {/* Cart Items */}
            <Grid item xs={12} md={8}>
              <motion.div variants={itemVariants}>
                <Paper elevation={1} sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Cart Items
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  
                  {cartItems.map((item) => (
                    <Card key={item.id} sx={{ mb: 2, display: 'flex' }}>
                      <CardMedia
                        component="img"
                        sx={{ width: 120, objectFit: 'contain', p: 1 }}
                        image={item.image}
                        alt={item.model}
                      />
                      <CardContent sx={{ flex: 1 }}>
                        <Typography variant="h6" gutterBottom>
                          {item.brand} {item.model}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {item.ram} RAM, {item.storage} Storage
                        </Typography>
                        <Box display="flex" alignItems="center" gap={2} mt={2}>
                          <Typography variant="h6" color="primary" fontWeight="bold">
                            ${item.price}
                          </Typography>
                          <Box display="flex" alignItems="center" gap={1}>
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                            >
                              <Remove />
                            </IconButton>
                            <Chip label={item.quantity} color="primary" />
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            >
                              <Add />
                            </IconButton>
                          </Box>
                          <IconButton
                            color="error"
                            onClick={() => dispatch(removeFromCart(item.id))}
                          >
                            <Delete />
                          </IconButton>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                  
                  <Box textAlign="right" mt={2}>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={handleClearCart}
                      startIcon={<Delete />}
                    >
                      Clear Cart
                    </Button>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>

            {/* Order Summary */}
            <Grid item xs={12} md={4}>
              <motion.div variants={itemVariants}>
                <Paper elevation={2} sx={{ p: 3, position: 'sticky', top: 100 }}>
                  <Typography variant="h6" gutterBottom>
                    Order Summary
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography>Subtotal:</Typography>
                    <Typography>${subtotal.toFixed(2)}</Typography>
                  </Box>
                  
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography>Tax (8%):</Typography>
                    <Typography>${tax.toFixed(2)}</Typography>
                  </Box>
                  
                  <Box display="flex" justifyContent="space-between" mb={2}>
                    <Typography>
                      Shipping: 
                      {shipping === 0 && (
                        <Chip label="FREE" size="small" color="success" sx={{ ml: 1 }} />
                      )}
                    </Typography>
                    <Typography>
                      ${shipping.toFixed(2)}
                    </Typography>
                  </Box>
                  
                  <Divider sx={{ mb: 2 }} />
                  
                  <Box display="flex" justifyContent="space-between" mb={3}>
                    <Typography variant="h6" fontWeight="bold">
                      Total:
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" color="primary">
                      ${total.toFixed(2)}
                    </Typography>
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={handleCheckout}
                    disabled={loading}
                    startIcon={loading ? null : <CreditCard />}
                    sx={{ mb: 2 }}
                  >
                    {loading ? 'Processing...' : 'Proceed to Checkout'}
                  </Button>

                  <Box sx={{ mt: 2 }}>
                    <Alert severity="info" sx={{ mb: 2 }}>
                      <Typography variant="body2">
                        Free shipping on orders over $500!
                      </Typography>
                    </Alert>
                    
                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                      <Security fontSize="small" color="success" />
                      <Typography variant="body2">Secure Payment</Typography>
                    </Box>
                    
                    <Box display="flex" alignItems="center" gap={1}>
                      <LocalShipping fontSize="small" color="primary" />
                      <Typography variant="body2">Fast Delivery</Typography>
                    </Box>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        )}
      </motion.div>
    </Container>
  );
};

export default Cart;
