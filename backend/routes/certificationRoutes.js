const express = require('express');
const router = express.Router();
const Certification = require('../models/Certification');

router.get('/', async (req, res) => {
  try {
    const certs = await Certification.find().sort({ createdAt: -1 });
    res.json(certs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch certifications' });
  }
});

module.exports = router;
