const mongoose = require('mongoose');

const VaccineSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  dateAdministered: {
    type: Date
  },
  nextDueDate: {
    type: Date
  },
  provider: {
    type: String
  },
  batchNumber: {
    type: String
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Vaccine', VaccineSchema);

