const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const Application = require('../models/Application');
const crypto = require('crypto');
const { protect } = require('../middleware/authMiddleware');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 1. Create an Order
router.post('/create-order', async (req, res) => {
    const options = {
        amount: 6000 * 100, // Amount in paisa (6000 INR)
        currency: "INR",
        receipt: "receipt_" + Math.random()
    };
    try {
        const order = await razorpay.orders.create(options);
        res.json(order);
      } catch (err) {
        res.status(500).send(err);
      }
});

// 2. Verify and Save Application
router.post('/verify-and-save', async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, formData } = req.body;

    // Verify signature to prevent fake successful payments
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
    const generated_signature = hmac.digest('hex');

    if (generated_signature === razorpay_signature) {
        const newApp = new Application({
            ...formData,
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id
        });
        await newApp.save();
        res.json({ success: true, message: "Application Submitted!" });
    } else {
        res.status(400).json({ success: false, message: "Payment Verification Failed" });
    }
});

router.get('/applications', protect, async (req, res) => {
    try {
        // .sort({ createdAt: -1 }) brings the newest applications to the top!
        const applications = await Application.find().sort({ createdAt: -1 });
        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch applications", error: error.message });
    }
});

module.exports = router;