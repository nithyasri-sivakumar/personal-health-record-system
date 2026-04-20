const MedicalHistory = require('../models/MedicalHistory');

exports.getMedicalHistory = async (req, res) => {
  try {
    const history = await MedicalHistory.find({ userId: req.user.id }).sort({ diagnosisDate: -1 });
    res.json(history);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.addMedicalHistory = async (req, res) => {
  try {
    const { condition, diagnosisDate, status, notes } = req.body;
    const history = await MedicalHistory.create({
      userId: req.user.id,
      condition,
      diagnosisDate,
      status,
      notes
    });
    res.json(history);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteMedicalHistory = async (req, res) => {
  try {
    const history = await MedicalHistory.findById(req.params.id);
    if (!history) return res.status(404).json({ msg: 'Medical history not found' });
    if (history.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await history.deleteOne();
    res.json({ msg: 'Medical history deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

