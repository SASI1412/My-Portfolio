require('dotenv').config();
const dns = require('dns');

// Force DNS resolution to prefer IPv4 (fixes Node 18/20 IPv6 connection issues on Vercel)
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder('ipv4first');
}

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET'],
}));
app.use(express.json());

const { connectDB } = require('./db');

// Connect to DB before handling any routes (vital for Vercel serverless)
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("Database connection error:", err);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

// Routes
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/skills', require('./routes/skillRoutes'));
app.use('/api/certifications', require('./routes/certificationRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/achievements', require('./routes/achievementRoutes'));

app.get('/', (req, res) => res.json({ status: 'VLSI Portfolio API running' }));



// Start server locally (only when not in production / Vercel Serverless environment)
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
