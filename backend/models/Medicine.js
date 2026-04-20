const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  dosage: {
    type: String
  },
  frequency: {
    type: String
  },
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  notes: {
    type: String
  },
  time: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Medicine', MedicineSchema);

