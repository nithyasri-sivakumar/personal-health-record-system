const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  reportType: {
    type: String,
    required: true,
    enum: ['Blood Test', 'Urine Test', 'X-Ray', 'Scan', 'Other']
  },
  labName: {
    type: String
  },
  date: {
    type: Date,
    required: true
  },
  file: {
    type: String
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Report', ReportSchema);

