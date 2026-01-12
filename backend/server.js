const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Load environment variables from .env file

const connectDB = require('./config/db'); // Database connection
const app = express();

// Connect to DB
connectDB()
  .then(() => console.log('✅ Connected to database successfully'))
  .catch((err) => {
    console.error('❌ Database connection failed:', err.message);
    process.exit(1);
  });

// Middleware
app.use(cors());
app.use(express.json());

// Debugging
console.log('--- Before requiring routes ---');

// Import Routes
let authRoutes, commuteRoutes, routeHistoryRoutes;
try {
  authRoutes = require('./routes/authRoutes');
  commuteRoutes = require('./routes/commuteRoutes');
  routeHistoryRoutes = require('./routes/routeHistoryRoutes'); // New Route for Saving History
  console.log('✅ Routes loaded successfully.');
} catch (error) {
  console.error('❌ Error loading routes:', error.message);
  process.exit(1);
}

// Route Setup
app.use('/api/auth', authRoutes);
app.use('/api/commute', commuteRoutes);
app.use('/api/routes', routeHistoryRoutes); // New: /api/routes/save etc.

// Handle undefined routes
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err.message);
  res.status(500).json({ message: 'Internal Server Error' });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
