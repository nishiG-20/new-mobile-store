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
  IconButton,
} from '@mui/material';
import { Edit, Delete, UploadFile } from '@mui/icons-material';
import { motion } from 'framer-motion';

interface Mobile {
  id: string;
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
  stock: number;
}

const AdminPanel: React.FC = () => {
  const [mobiles, setMobiles] = useState<Mobile[]>([]);
  const [open, setOpen] = useState(false);
  const [newMobile, setNewMobile] = useState({
    brand: '',
    model: '',
    price: 0,
    ram: '',
    storage: '',
    camera: { rear: '', front: '' },
    battery: '',
    display: '',
    os: '',
    connectivity: [] as string[],
    image: '',
    stock: 0
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewMobile({ ...newMobile, [e.target.name]: e.target.value });
  };

  const handleAddMobile = () => {
    const mobileToAdd = {
      ...newMobile,
      id: Date.now().toString(),
      connectivity: typeof newMobile.connectivity === 'string' 
        ? (newMobile.connectivity as string).split(',').map(s => s.trim())
        : newMobile.connectivity
    };
    setMobiles([...mobiles, mobileToAdd]);
    handleClose();
    setNewMobile({
      brand: '',
      model: '',
      price: 0,
      ram: '',
      storage: '',
      camera: { rear: '', front: '' },
      battery: '',
      display: '',
      os: '',
      connectivity: [],
      image: '',
      stock: 0
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;
    // TODO: Parse CSV/Excel file and add mobile data
    console.log('File uploaded:', selectedFile.name);
    // Mock processing - in real app, you'd parse the file
    alert(`File ${selectedFile.name} processed! Implement CSV/Excel parsing here.`);
    setSelectedFile(null);
  };

  const handleEdit = (id: string) => {
    // TODO: Implement edit functionality
    console.log('Edit mobile with id:', id);
    alert(`Edit functionality for mobile ${id} - implement modal with current data`);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this mobile?')) {
      setMobiles(mobiles.filter(mobile => mobile.id !== id));
    }
  };

  return (
    <Container maxWidth="lg">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Panel
        </Typography>
        <Box sx={{ mb: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button variant="contained" color="primary" onClick={handleOpen}>
            Add New Mobile
          </Button>
          <Button
            variant="outlined"
            component="label"
            startIcon={<UploadFile />}
          >
            Upload CSV/Excel
            <input
              type="file"
              hidden
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
            />
          </Button>
          {selectedFile && (
            <Button
              variant="contained"
              color="secondary"
              onClick={handleUpload}
            >
              Process {selectedFile.name}
            </Button>
          )}
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Brand</TableCell>
                <TableCell>Model</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mobiles.map((mobile) => (
                <TableRow key={mobile.id}>
                  <TableCell>{mobile.brand}</TableCell>
                  <TableCell>{mobile.model}</TableCell>
                  <TableCell>${mobile.price}</TableCell>
                  <TableCell>{mobile.stock}</TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleEdit(mobile.id)}
                      size="small"
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(mobile.id)}
                      size="small"
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Modal open={open} onClose={handleClose}>
          <Box sx={{ 
            p: 4, 
            backgroundColor: (theme) => theme.palette.background.paper,
            maxWidth: '600px', 
            maxHeight: '80vh',
            margin: '50px auto', 
            borderRadius: 2,
            overflow: 'auto',
            border: (theme) => theme.palette.mode === 'dark' ? '1px solid #333' : 'none'
          }}>
            <Typography variant="h6" gutterBottom>
              Add New Mobile
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2 }}>
              <TextField
                fullWidth
                label="Brand"
                name="brand"
                value={newMobile.brand}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                label="Model"
                name="model"
                value={newMobile.model}
                onChange={handleChange}
              />
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2 }}>
              <TextField
                fullWidth
                label="Price"
                name="price"
                type="number"
                value={newMobile.price}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                label="Stock"
                name="stock"
                type="number"
                value={newMobile.stock}
                onChange={handleChange}
              />
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2 }}>
              <TextField
                fullWidth
                label="RAM"
                name="ram"
                value={newMobile.ram}
                onChange={handleChange}
                placeholder="e.g., 8GB"
              />
              <TextField
                fullWidth
                label="Storage"
                name="storage"
                value={newMobile.storage}
                onChange={handleChange}
                placeholder="e.g., 256GB"
              />
            </Box>
            <TextField
              fullWidth
              label="Rear Camera"
              name="camera.rear"
              value={newMobile.camera.rear}
              onChange={(e) => setNewMobile({
                ...newMobile,
                camera: { ...newMobile.camera, rear: e.target.value }
              })}
              placeholder="e.g., 48MP + 12MP + 12MP"
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Front Camera"
              name="camera.front"
              value={newMobile.camera.front}
              onChange={(e) => setNewMobile({
                ...newMobile,
                camera: { ...newMobile.camera, front: e.target.value }
              })}
              placeholder="e.g., 12MP"
              sx={{ mb: 2 }}
            />
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2 }}>
              <TextField
                fullWidth
                label="Battery"
                name="battery"
                value={newMobile.battery}
                onChange={handleChange}
                placeholder="e.g., 5000mAh"
              />
              <TextField
                fullWidth
                label="Display"
                name="display"
                value={newMobile.display}
                onChange={handleChange}
                placeholder="e.g., 6.1-inch OLED"
              />
            </Box>
            <TextField
              fullWidth
              label="Operating System"
              name="os"
              value={newMobile.os}
              onChange={handleChange}
              placeholder="e.g., Android 14"
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Connectivity"
              name="connectivity"
              value={Array.isArray(newMobile.connectivity) ? newMobile.connectivity.join(', ') : newMobile.connectivity}
              onChange={(e) => setNewMobile({
                ...newMobile,
                connectivity: e.target.value.split(',').map(s => s.trim())
              })}
              placeholder="e.g., 5G, WiFi 6E, Bluetooth 5.3, NFC"
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Image URL"
              name="image"
              value={newMobile.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              sx={{ mb: 3 }}
            />
            <Button variant="contained" color="primary" onClick={handleAddMobile} fullWidth>
              Add Mobile
            </Button>
          </Box>
        </Modal>
      </motion.div>
    </Container>
  );
};

export default AdminPanel;

