require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173', 
    'http://127.0.0.1:5173',
    'https://dream-doctor-frontend.vercel.app', // Your Vercel URL
    'https://www.dreamdoctorglobal.com',        // Your custom domain (www)
    'https://dreamdoctorglobal.com'             // Your custom domain (root)
  ], 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], 
  allowedHeaders: ['Content-Type', 'Authorization', 'authorization'], 
  credentials: true
}));

app.use(express.json());

const leadRoutes = require('./routes/leadRoutes'); 
app.use('/api', leadRoutes);

const paymentRoutes = require('./routes/paymentRoutes');
app.use('/api/payments', paymentRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const consultancyRoutes = require('./routes/consultancyRoutes');
app.use('/api/consultancy', consultancyRoutes);

const universityRoutes = require('./routes/universityRoutes');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully.'))
    .catch((err) => console.log('Database Connection Error: ', err));

// Route Middleware
app.use('/api/universities', universityRoutes); // Any request starting with /api/universities goes here

// Basic Test Route
app.get('/', (req, res) => res.send("Welcome to the Dream Doctor API!"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});