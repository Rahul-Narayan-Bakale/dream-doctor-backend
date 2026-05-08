const express = require('express');
const router = express.Router();
const { getUniversities, getUniversityById, addUniversity } = require('../controllers/universityController');
const { protect } = require('../middleware/authMiddleware');
const University = require('../models/University');

// Anyone can GET universities (public)
router.get('/', getUniversities);
router.get('/:id', getUniversityById);

// ONLY logged-in admins with a valid session can POST a new university
router.post('/', protect, addUniversity); 

// DELETE a university
router.delete('/:id', protect, async (req, res) => {
    try {
        const university = await University.findByIdAndDelete(req.params.id);
        if (!university) {
            return res.status(404).json({ message: 'University not found' });
        }
        res.status(200).json({ message: 'University deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting university', error: error.message });
    }
});

// UPDATE a university
router.put('/:id', protect, async (req, res) => {
    try {
        const updatedUniversity = await University.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedUniversity) {
            return res.status(404).json({ message: 'University not found' });
        }
        res.status(200).json(updatedUniversity);
    } catch (error) {
        res.status(500).json({ message: 'Error updating university', error: error.message });
    }
});

module.exports = router;