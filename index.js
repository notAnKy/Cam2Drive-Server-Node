require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const cors = require('cors'); // Import CORS
const connectDB = require('./src/config/database');
const userRoutes = require('./src/routes/UserRoutes');

const app = express();

// Enable CORS for frontend
app.use(cors({
  origin: 'http://localhost:5173', // Allow frontend origin
  credentials: true // Allow cookies (if needed)
}));

// Middleware
app.use(express.json());

// Connect to MongoDB 
connectDB();

// Use routes
app.use('/api/users', userRoutes); 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

