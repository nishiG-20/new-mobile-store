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
        <Paper elevation={3} style={{ padding: '20px', marginTop: '20px' }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Search for Mobiles
          </Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <TextField
              fullWidth
              variant="outlined"
              label="Type your query or ask"
              value={query}
              onChange={(e:any) => setQuery(e.target.value)}
            />
            <IconButton color="primary" onClick={handleVoiceInput}>
              <Mic />
            </IconButton>
            <Button variant="contained" color="primary" onClick={handleSearch}>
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
