const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/database');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'User Management System is running',
    timestamp: new Date().toISOString()
  });
});

// API Documentation route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to User Management System API',
    endpoints: {
      users: {
        create: 'POST /api/users',
        getAll: 'GET /api/users',
        getOne: 'GET /api/users/:id',
        update: 'PUT /api/users/:id',
        delete: 'DELETE /api/users/:id',
        search: 'GET /api/users/search?q=search_term'
      }
    },
    note: 'All endpoints require Basic Authentication'
  });
});

// API Routes
app.use('/api', userRoutes);

// 404 Handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}`);
});