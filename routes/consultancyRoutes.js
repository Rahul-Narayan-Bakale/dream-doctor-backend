// backend/routes/consultancyRoutes.js
const express = require('express');
const router = express.Router();
const Consultancy = require('../models/Consultancy');
const { protect } = require('../middleware/authMiddleware'); // Import your admin protection!

// POST route to submit a new consultancy request (Public)
router.post('/', async (req, res) => {
  try {
    const newRequest = new Consultancy(req.body);
    await newRequest.save();
    res.status(201).json({ message: 'Counselling request booked successfully!' });
  } catch (error) {
    console.error("Error saving consultancy request:", error);
    res.status(500).json({ message: 'Server error while processing request.', error: error.message });
  }
});

// GET route to fetch all consultancy leads (Protected - Admin Only)
router.get('/', protect, async (req, res) => {
  try {
    // Fetch all leads and sort them by newest first
    const leads = await Consultancy.find().sort({ createdAt: -1 });
    res.status(200).json(leads);
  } catch (error) {
    console.error("Error fetching leads:", error);
    res.status(500).json({ message: 'Server error fetching leads.', error: error.message });
  }
});

module.exports = router;