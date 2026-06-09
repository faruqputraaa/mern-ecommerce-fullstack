import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import connectDB from './config/db.js';
import { verifyToken, verifyAdmin } from './middleware/auth.js';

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

// Public Routes (tanpa token)
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/admin', adminRoutes);

// Protected Routes (butuh token)
app.use('/api/cart', verifyToken, cartRoutes);
app.use('/api/orders', verifyToken, orderRoutes);

// Admin Only Routes (butuh token + admin)
app.use('/api/users', verifyToken, verifyAdmin, userRoutes);

// Uploads folder for product images
app.use('/uploads', express.static('uploads')); 

// Start Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
