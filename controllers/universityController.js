const University = require('../models/University');

// 1. GET ALL UNIVERSITIES
const getUniversities = async (req, res) => {
    try {
        const universities = await University.find(); 
        res.status(200).json(universities);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// 2. GET A SINGLE UNIVERSITY BY ID
const getUniversityById = async (req, res) => {
    try {
        // req.params.id grabs the ID right out of the URL!
        const university = await University.findById(req.params.id);
        
        if (!university) {
            return res.status(404).json({ message: "University not found" });
        }
        
        res.status(200).json(university);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// 3. ADD A NEW UNIVERSITY 
const addUniversity = async (req, res) => {
    try {
        const newUniversity = new University(req.body);
        const savedUniversity = await newUniversity.save(); 
        res.status(201).json(savedUniversity);
    } catch (error) {
        res.status(400).json({ message: "Failed to add university", error: error.message });
    }
};

// Make sure to export the new function!
module.exports = { getUniversities, getUniversityById, addUniversity };