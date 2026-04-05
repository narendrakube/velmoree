import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './src/routes/auth.routes.js';
import productsRoutes from './src/routes/products.routes.js';
import ordersRoutes from './src/routes/orders.routes.js';
import prisma from './src/lib/prisma.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'Velmoree' });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, company, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  console.log('Contact form submission:', { name, email, company, message, timestamp: new Date().toISOString() });

  res.json({
    success: true,
    message: 'Thank you for reaching out. We will be in touch soon.'
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);

app.listen(PORT, async () => {
  console.log(`Velmoree server running on http://localhost:${PORT}`);
  console.log(`Database: SQLite (Prisma)`);
});
