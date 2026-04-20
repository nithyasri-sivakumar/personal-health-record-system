const mongoose = require('mongoose');

const HealthMetricSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Blood Pressure', 'Heart Rate', 'Blood Sugar', 'Weight', 'Temperature', 'Oxygen Level']
  },
  value: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('HealthMetric', HealthMetricSchema);

