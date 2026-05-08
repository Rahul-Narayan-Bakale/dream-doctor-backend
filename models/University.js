const mongoose = require('mongoose');

// This defines the strict structure of a University in our database
const universitySchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    fee: { type: String, required: true },
    duration: { type: String, default: "6 Years" }, // Default value
    badge: { type: String, default: "" },          // Optional
    badgeColor: { type: String, default: "" },     // Optional
    image: { type: String, required: true },
    showOnHome: { type: Boolean, default: true },
    overview: { type: String },
    eligibility: { type: String },
    hostelFacilities: { type: String },
    feeDetails: { type: String },
    highlights: { type: [String], default: ["NMC & WHO Recognized", "100% English Medium"] } // Array of bullet points
}, { 
    timestamps: true // Automatically adds createdAt and updatedAt dates!
});

module.exports = mongoose.model('University', universitySchema);