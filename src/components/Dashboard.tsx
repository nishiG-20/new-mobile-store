import React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/GridLegacy';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import {
  Search,
  Smartphone,
  TrendingUp,
  AdminPanelSettings,
  ShoppingCart,
  Inventory,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name: string;
}

interface DashboardProps {
  user: User;
}

const Dashboard = ({ user }: DashboardProps) => {
  const navigate = useNavigate();

  const adminFeatures = [
    {
      title: 'Manage Inventory',
      description: 'Add, update, and remove mobile phones from your inventory',
      icon: <Inventory fontSize="large" />,
      path: '/admin',
      color: '#1976d2',
    },
    {
      title: 'Search & Voice Assistant',
      description: 'Advanced search and voice commands',
      icon: <Search fontSize="large" />,
      path: '/search',
      color: '#2e7d32',
    },
    {
      title: 'Control Trending',
      description: 'Manage trending sections and featured products',
      icon: <TrendingUp fontSize="large" />,
      path: '/trending',
      color: '#ed6c02',
    },
    {
      title: 'All Mobiles',
      description: 'View and manage all mobile phones in the system',
      icon: <Smartphone fontSize="large" />,
      path: '/mobiles',
      color: '#9c27b0',
    },
  ];

  const userFeatures = [
    {
      title: 'Search Phones',
      description: 'Smart search and voice assistant',
      icon: <Search fontSize="large" />,
      path: '/search',
      color: '#1976d2',
    },
    {
      title: 'Browse All Mobiles',
      description: 'Explore our complete collection of smartphones',
      icon: <Smartphone fontSize="large" />,
      path: '/mobiles',
      color: '#2e7d32',
    },
    {
      title: 'Trending Items',
      description: 'Discover the most popular phones right now',
      icon: <TrendingUp fontSize="large" />,
      path: '/trending',
      color: '#ed6c02',
    },
    {
      title: 'Shopping Cart',
      description: 'View and manage your selected items',
      icon: <ShoppingCart fontSize="large" />,
      path: '/cart',
      color: '#d32f2f',
    },
  ];

  const features = user.role === 'admin' ? adminFeatures : userFeatures;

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
        {/* Welcome Section */}
        <motion.div variants={itemVariants}>
          <Paper
            elevation={3}
            sx={{
              p: 4,
              mb: 4,
              background: (theme) => theme.palette.mode === 'dark' 
                ? 'linear-gradient(135deg, #bb86fc 0%, #03dac6 100%)'
                : 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              color: 'white',
            }}
          >
            <Box display="flex" alignItems="center" gap={3}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                  fontSize: '2rem',
                }}
              >
                {user.name.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  Welcome back, {user.name}!
                </Typography>
                <Box display="flex" alignItems="center" gap={2}>
                  <Chip
                    icon={user.role === 'admin' ? <AdminPanelSettings /> : <ShoppingCart />}
                    label={user.role === 'admin' ? 'Administrator' : 'Customer'}
                    variant="outlined"
                    sx={{ color: 'white', borderColor: 'white' }}
                  />
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    {user.email}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Paper>
        </motion.div>

        {/* Quick Stats */}
        <motion.div variants={itemVariants}>
          <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
            {user.role === 'admin' ? 'Admin Dashboard' : 'Your Mobile Store'}
          </Typography>
        </motion.div>

        {/* Feature Cards */}
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={feature.title}>
              <motion.div variants={itemVariants}>
                <Card
                  sx={{
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 6,
                    },
                  }}
                  onClick={() => navigate(feature.path)}
                >
                  <CardContent sx={{ textAlign: 'center', p: 3 }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        bgcolor: feature.color,
                        color: 'white',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {feature.description}
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{
                        borderColor: feature.color,
                        color: feature.color,
                        '&:hover': {
                          bgcolor: feature.color,
                          color: 'white',
                        },
                      }}
                    >
                      {user.role === 'admin' ? 'Manage' : 'Explore'}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Recent Activity */}
        <motion.div variants={itemVariants}>
          <Paper elevation={2} sx={{ p: 3, mt: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              {user.role === 'admin' ? 'System Overview' : 'Recent Activity'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user.role === 'admin'
                ? 'Monitor your inventory, sales, and user interactions from this dashboard.'
                : 'Keep track of your searches, favorites, and purchases here.'}
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Button
                variant="text"
                color="primary"
                onClick={() => navigate(user.role === 'admin' ? '/admin' : '/search')}
              >
                {user.role === 'admin' ? 'Go to Admin Panel' : 'Start Shopping'}
              </Button>
            </Box>
          </Paper>
        </motion.div>
      </motion.div>
    </Container>
  );
};

export default Dashboard;
