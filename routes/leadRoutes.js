const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const Popup = require('../models/Popup');

// 1. POST route for Enquire Now form
router.post('/enquiry', async (req, res) => {
  try {
    const newEnquiry = new Enquiry(req.body);
    await newEnquiry.save();
    res.status(201).json({ message: 'Enquiry saved successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Error saving enquiry', error: error.message });
  }
});

// 2. GET route to fetch all Enquiries for the dashboard
router.get('/enquiry', async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.status(200).json(enquiries);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching enquiries' });
  }
});

// 3. POST route for Popup form
router.post('/popup', async (req, res) => {
  try {
    const newPopup = new Popup(req.body);
    await newPopup.save();
    res.status(201).json({ message: 'Popup lead saved successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Error saving popup lead', error: error.message });
  }
});

// 4. GET route to fetch all Popup leads for the dashboard
router.get('/popup', async (req, res) => {
  try {
    const popups = await Popup.find().sort({ createdAt: -1 });
    res.status(200).json(popups);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching popups' });
  }
});

module.exports = router;