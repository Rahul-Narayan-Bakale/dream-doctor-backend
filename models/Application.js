const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    address: String,
    neetMarks: String,
    preferenceCollege: String,
    paymentId: { type: String, required: true },
    orderId: { type: String, required: true },
    status: { type: String, default: 'Paid' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);