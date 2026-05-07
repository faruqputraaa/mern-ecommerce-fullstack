import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

import connectDB from './config/db.js';

import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import authRoutes from './routes/authRoutes.js';

// Config env
dotenv.config();

// Connect MongoDB
connectDB();

const app = express();
const port = process.env.PORT || 6001;

// Middleware
app.use(express.json());

app.use(cors());

// Test Route
app.get('/', (req, res) => {
  res.send('MERN API Running...');
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/auth', authRoutes);

//uploads folder for product images
app.use('/uploads', express.static('uploads'));

// Start Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});