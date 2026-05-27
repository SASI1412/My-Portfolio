const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');
const { connectDB } = require('../db');

router.get('/', async (req, res) => {
  try {
    await connectDB();
    const skills = await Skill.find().sort({ category: 1, name: 1 });
    res.json(skills);
  } catch (err) {
    console.error('Failed to fetch skills:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
