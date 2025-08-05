import React, { useState } from 'react';
import { Box, Container, TextField, Button, IconButton, Typography, Paper } from '@mui/material';
import { Mic } from '@mui/icons-material';
import { motion } from 'framer-motion';
import axios from 'axios';

const SearchPage= () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      const response = await axios.post('http://your-backend-api.com/search', { query }); // Update with your backend API
      setResult(response.data);
    } catch (err) {
      console.error('Search failed:', err);
    }
  };

  const handleVoiceInput = () => {
    // Placeholder for voice input; can be integrated with Web Speech API or a third-party service
    alert('Voice input functionality coming soon!');
  };

  return (
    <Container maxWidth="md">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Paper elevation={6} sx={{ 
          p: 4, 
          borderRadius: 3,
          background: (theme) => theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" fontWeight="bold" sx={{ 
              background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1
            }}>
              🔍 Smart Mobile Search
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Find your perfect phone using our intelligent search or voice assistant
            </Typography>
          </Box>
          
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            p: 2,
            backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#2a2a2a' : '#f5f5f5',
            borderRadius: 2,
            mb: 3
          }}>
            <TextField
              fullWidth
              variant="outlined"
              label="Search for phones, brands, features..."
              value={query}
              onChange={(e:any) => setQuery(e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#1a1a1a' : 'white',
                  borderRadius: 2
                }
              }}
            />
            <IconButton 
              color="primary" 
              onClick={handleVoiceInput}
              sx={{
                backgroundColor: 'primary.main',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'primary.dark'
                }
              }}
            >
              <Mic />
            </IconButton>
            <Button 
              variant="contained" 
              color="primary" 
              onClick={handleSearch}
              size="large"
              sx={{ px: 4 }}
            >
              Search
            </Button>
          </Box>

          {result && (
            <Box mt={4}>
              <Typography variant="h6">Results:</Typography>
              <Typography variant="body2" color="textSecondary">
                {JSON.stringify(result, null, 2)}
              </Typography>
            </Box>
          )}
        </Paper>
      </motion.div>
    </Container>
  );
};

export default SearchPage;
