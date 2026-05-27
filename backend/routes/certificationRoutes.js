const express = require('express');
const router = express.Router();
const Certification = require('../models/Certification');
const { connectDB } = require('../db');

router.get('/', async (req, res) => {
  try {
    await connectDB();
    const certs = await Certification.find().sort({ createdAt: -1 });
    res.json(certs);
  } catch (err) {
    console.error('Failed to fetch certifications:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
