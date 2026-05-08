// backend/models/Consultancy.js
const mongoose = require('mongoose');

// 1. Define the structure of the data
const consultancySchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  dob: { type: Date, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  guardianName: { type: String, required: true },
  guardianOccupation: { type: String, required: true },
  pcbPercentage: { type: String }, // Optional field
  neetMarks: { type: String },     // Optional field
  state: { type: String, required: true },
  city: { type: String, required: true },
  country: { type: String, required: true, default: 'India' },
  address: { type: String }        // Optional field
}, { 
  timestamps: true // Automatically adds createdAt and updatedAt dates
});

// 2. Export the model so our routes can use it
module.exports = mongoose.model('Consultancy', consultancySchema);