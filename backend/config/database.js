const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Use the original connection string with +srv from .env
    const mongoURI = process.env.MONGO_URI;
    
    console.log('Trying connection to:', mongoURI);
    
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    console.log('Trying local MongoDB instead...');
    try {
      const conn = await mongoose.connect('mongodb://127.0.0.1:27017/health_records', {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log(`MongoDB Connected (local): ${conn.connection.host}`);
    } catch (localErr) {
      console.error(`Local connection failed: ${localErr.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
