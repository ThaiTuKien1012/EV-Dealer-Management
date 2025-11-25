import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';
import { config } from './src/config/env.js';
import { errorHandler } from './src/middleware/errorHandler.js';

// Import routes
import authRoutes from './src/routes/authRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import dealershipRoutes from './src/routes/dealershipRoutes.js';
import vehicleRoutes from './src/routes/vehicleRoutes.js';
import customerRoutes from './src/routes/customerRoutes.js';
import orderRoutes from './src/routes/orderRoutes.js';
import quotationRoutes from './src/routes/quotationRoutes.js';
import contractRoutes from './src/routes/contractRoutes.js';
import testDriveRoutes from './src/routes/testDriveRoutes.js';
import feedbackRoutes from './src/routes/feedbackRoutes.js';
import deliveryRoutes from './src/routes/deliveryRoutes.js';
import inventoryRoutes from './src/routes/inventoryRoutes.js';
import salesTargetRoutes from './src/routes/salesTargetRoutes.js';
import promotionRoutes from './src/routes/promotionRoutes.js';
import reportRoutes from './src/routes/reportRoutes.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Create Express app
const app = express();

// Middleware
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dealerships', dealershipRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/quotations', quotationRoutes);
app.use('/api/contracts', contractRoutes);
app.use('/api/test-drives', testDriveRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/deliveries', deliveryRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/sales-targets', salesTargetRoutes);
app.use('/api/promotions', promotionRoutes);
app.use('/api/reports', reportRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: {
      message: 'Route not found',
      details: [`${req.method} ${req.path} is not a valid endpoint`],
    },
  });
});

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${config.nodeEnv}`);
  console.log(`MongoDB URI: ${config.mongodbUri}`);
});

export default app;

