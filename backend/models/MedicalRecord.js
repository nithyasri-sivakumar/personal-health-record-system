const mongoose = require('mongoose');

const MedicalRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  recordType: {
    type: String,
    required: true,
    enum: ['X-ray', 'Scan', 'Blood Test', 'Prescription', 'Other']
  },
  hospitalClinic: {
    type: String
  },
  doctorName: {
    type: String
  },
  date: {
    type: Date,
    required: true
  },
  description: {
    type: String
  },
  file: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('MedicalRecord', MedicalRecordSchema);

