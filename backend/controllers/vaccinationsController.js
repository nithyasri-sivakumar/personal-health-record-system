const Vaccination = require('../models/Vaccination');

exports.getVaccinations = async (req, res) => {
  try {
    const vaccinations = await Vaccination.find({ userId: req.user.id }).sort({ dateAdministered: -1 });
    res.json(vaccinations);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.addVaccination = async (req, res) => {
  try {
    const { vaccineName, dateAdministered, administeredBy, location, sideEffects, notes } = req.body;
    const vaccination = await Vaccination.create({
      userId: req.user.id,
      vaccineName,
      dateAdministered,
      administeredBy,
      location,
      sideEffects,
      notes
    });
    res.json(vaccination);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateVaccination = async (req, res) => {
  try {
    const vaccination = await Vaccination.findById(req.params.id);
    if (!vaccination) return res.status(404).json({ msg: 'Vaccination not found' });
    if (vaccination.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    Object.assign(vaccination, req.body);
    await vaccination.save();
    res.json(vaccination);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteVaccination = async (req, res) => {
  try {
    const vaccination = await Vaccination.findById(req.params.id);
    if (!vaccination) return res.status(404).json({ msg: 'Vaccination not found' });
    if (vaccination.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await vaccination.deleteOne();
    res.json({ msg: 'Vaccination deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

