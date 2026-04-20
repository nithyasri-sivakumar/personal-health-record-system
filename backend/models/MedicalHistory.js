const mongoose = require('mongoose');

const MedicalHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  condition: {
    type: String,
    required: true
  },
  diagnosisDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['Active', 'Resolved', 'Monitoring']
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('MedicalHistory', MedicalHistorySchema);

