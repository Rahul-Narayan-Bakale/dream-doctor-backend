const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  neetMarks: { type: String } // Optional field
}, { timestamps: true });

module.exports = mongoose.model('Enquiry', enquirySchema);