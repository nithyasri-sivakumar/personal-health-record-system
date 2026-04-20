const Vaccine = require('../models/Vaccine');

exports.getVaccines = async (req, res) => {
  try {
    const vaccines = await Vaccine.find({ userId: req.user.id }).sort({ dateAdministered: -1 });
    res.json(vaccines);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.addVaccine = async (req, res) => {
  try {
    const { name, dateAdministered, nextDueDate, provider, batchNumber, notes } = req.body;
    const vaccine = await Vaccine.create({
      userId: req.user.id,
      name,
      dateAdministered,
      nextDueDate,
      provider,
      batchNumber,
      notes
    });
    res.json(vaccine);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateVaccine = async (req, res) => {
  try {
    const vaccine = await Vaccine.findById(req.params.id);
    if (!vaccine) return res.status(404).json({ msg: 'Vaccine not found' });
    if (vaccine.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    Object.assign(vaccine, req.body);
    await vaccine.save();
    res.json(vaccine);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteVaccine = async (req, res) => {
  try {
    const vaccine = await Vaccine.findById(req.params.id);
    if (!vaccine) return res.status(404).json({ msg: 'Vaccine not found' });
    if (vaccine.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await vaccine.deleteOne();
    res.json({ msg: 'Vaccine deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

