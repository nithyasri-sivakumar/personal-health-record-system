const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const path = require('path');

// Load .env from the backend directory
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

// Debug: Check if MONGO_URI is loaded
console.log('MONGO_URI:', process.env.MONGO_URI);

// Import MongoDB connection
const connectDB = require('./config/database');

// Import all models to ensure they're registered
require('./models/User');
require('./models/MedicalRecord');
require('./models/MedicalHistory');
require('./models/HealthMetric');
require('./models/Medicine');
require('./models/MedicineTaken');
require('./models/Report');
require('./models/Appointment');
require('./models/Vaccination');
require('./models/Vaccine');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/records', require('./routes/records'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/medicines', require('./routes/medicines'));
app.use('/api/metrics', require('./routes/metrics'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/vaccines', require('./routes/vaccines'));
app.use('/api/medical-history', require('./routes/medicalHistory'));

const PORT = process.env.PORT || 5000;

// Connect to MongoDB and start server
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => {
  console.error('Failed to connect to MongoDB:', err);
  process.exit(1);
});

