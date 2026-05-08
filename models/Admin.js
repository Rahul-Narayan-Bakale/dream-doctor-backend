const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    activeSession: { type: String, default: null } // This tracks the single allowed session
});

module.exports = mongoose.model('Admin', adminSchema);