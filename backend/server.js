require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET'],
}));
app.use(express.json());

// Routes
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/skills', require('./routes/skillRoutes'));
app.use('/api/certifications', require('./routes/certificationRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/achievements', require('./routes/achievementRoutes'));

app.get('/', (req, res) => res.json({ status: 'VLSI Portfolio API running' }));

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/vlsi-portfolio';

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }
  await mongoose.connect(MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });
};

// Database connection middleware to ensure connection is alive before every query
app.use(async (req, res, next) => {
  try {
    await connectDB();
    console.log('MongoDB connected');
    next();
  } catch (err) {
    console.error('MongoDB connection error:', err);
    res.status(500).json({ error: 'Failed to connect to database', details: err.message });
  }
});

// Start server locally (only when not in production / Vercel Serverless environment)
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
