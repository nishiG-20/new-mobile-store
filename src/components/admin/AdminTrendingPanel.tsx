import React, { useState } from 'react';
import {
  Typography,
  Container,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { motion } from 'framer-motion';

interface TrendingMobile {
  id: string;
  name: string;
  rank: number;
}

const AdminTrendingPanel: React.FC = () => {
  const [trendingMobiles, setTrendingMobiles] = useState<TrendingMobile[]>([
    { id: '1', name: 'iPhone 13', rank: 1 },
    { id: '2', name: 'Galaxy S21', rank: 2 },
  ]);

  const handleEdit = (id: string) => {
    // Implement edit logic here
    console.log('Edit trending mobile with id:', id);
  };

  const handleDelete = (id: string) => {
    setTrendingMobiles(trendingMobiles.filter(mobile => mobile.id !== id));
  };

  return (
    <Container maxWidth="lg">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Manage Trending Mobiles
        </Typography>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Rank</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {trendingMobiles.map((mobile) => (
                <TableRow key={mobile.id}>
                  <TableCell>{mobile.name}</TableCell>
                  <TableCell>{mobile.rank}</TableCell>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleEdit(mobile.id)} size="small">
                      <Edit />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(mobile.id)} size="small">
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </motion.div>
    </Container>
  );
};

export default AdminTrendingPanel;

