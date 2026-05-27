const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { connectDB } = require('../db');

router.get('/', async (req, res) => {
  try {
    await connectDB();
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    console.error('Failed to fetch projects:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
