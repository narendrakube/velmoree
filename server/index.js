import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { products } from './data/products.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173'
}));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'Velmoree' });
});

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Get single product by ID
app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, company, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  // Log the contact submission
  console.log('Contact form submission:', { name, email, company, message, timestamp: new Date().toISOString() });

  res.json({
    success: true,
    message: 'Thank you for reaching out. We will be in touch soon.'
  });
});

app.listen(PORT, () => {
  console.log(`Velmoree server running on http://localhost:${PORT}`);
});
