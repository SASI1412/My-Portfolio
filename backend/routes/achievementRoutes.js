const express = require('express');
const router = express.Router();
const Achievement = require('../models/Achievement');
const { connectDB } = require('../db');

router.get('/', async (req, res) => {
  try {
    await connectDB();
    const achievements = await Achievement.find().sort({ createdAt: -1 });
    res.json(achievements);
  } catch (err) {
    console.error('Failed to fetch achievements:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
