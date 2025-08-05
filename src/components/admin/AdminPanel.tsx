import React, { useState } from 'react';
import {
  Typography,
  Container,
  Box,
  Button,
  Modal,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { motion } from 'framer-motion';

interface Mobile {
  id: string;
  name: string;
  price: number;
  stock: number;
}

const AdminPanel: React.FC = () => {
  const [mobiles, setMobiles] = useState<Mobile[]>([]);
  const [open, setOpen] = useState(false);
  const [newMobile, setNewMobile] = useState({ name: '', price: 0, stock: 0 });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewMobile({ ...newMobile, [e.target.name]: e.target.value });
  };

  const handleAddMobile = () => {
    setMobiles([...mobiles, { ...newMobile, id: Date.now().toString() }]);
    handleClose();
    setNewMobile({ name: '', price: 0, stock: 0 });
  };

  return (
    <Container maxWidth="lg">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Panel
        </Typography>
        <Button variant="contained" color="primary" onClick={handleOpen} sx={{ mb: 2 }}>
          Add New Mobile
        </Button>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Stock</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mobiles.map((mobile) => (
                <TableRow key={mobile.id}>
                  <TableCell>{mobile.name}</TableCell>
                  <TableCell>${mobile.price}</TableCell>
                  <TableCell>{mobile.stock}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Modal open={open} onClose={handleClose}>
          <Box sx={{ p: 4, backgroundColor: 'white', maxWidth: '500px', margin: '50px auto', borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              Add New Mobile
            </Typography>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={newMobile.name}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Price"
              name="price"
              type="number"
              value={newMobile.price}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Stock"
              name="stock"
              type="number"
              value={newMobile.stock}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <Button variant="contained" color="primary" onClick={handleAddMobile}>
              Add Mobile
            </Button>
          </Box>
        </Modal>
      </motion.div>
    </Container>
  );
};

export default AdminPanel;

