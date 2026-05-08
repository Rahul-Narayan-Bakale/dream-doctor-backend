const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto'); // Built into Node.js, no installation needed

// 1. STRICT REGISTRATION: Only allows exactly ONE account to ever exist
const registerAdmin = async (req, res) => {
    try {
        // Check how many admins exist. If it's 1 or more, lock the door!
        const adminCount = await Admin.countDocuments();
        if (adminCount >= 1) {
            return res.status(403).json({ message: "Registration locked: An admin account already exists." });
        }

        const { username, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newAdmin = new Admin({ username, password: hashedPassword });
        await newAdmin.save();

        res.status(201).json({ message: "Master Admin created successfully! Registration is now permanently locked." });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// 2. SINGLE-SESSION LOGIN
const loginAdmin = async (req, res) => {
    try {
        const { username, password } = req.body;

        const admin = await Admin.findOne({ username });
        if (!admin) return res.status(400).json({ message: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        // Generate a new, random session ID
        const sessionId = crypto.randomBytes(16).toString('hex');
        
        // Save this exact session ID to the database, overwriting any previous one
        admin.activeSession = sessionId;
        await admin.save();

        // Put the session ID inside the JWT VIP ticket
        const token = jwt.sign(
            { id: admin._id, sessionId: sessionId }, 
            process.env.JWT_SECRET, 
            { expiresIn: '2h' }
        );

        res.status(200).json({ token, message: "Logged in successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

module.exports = { registerAdmin, loginAdmin };