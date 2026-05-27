const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { connectDB } = require('../db');

router.get('/', async (req, res) => {
  try {
    await connectDB();
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    console.error('Failed to fetch courses:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
