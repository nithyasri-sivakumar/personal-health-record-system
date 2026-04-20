const Medicine = require('../models/Medicine');
const MedicineTaken = require('../models/MedicineTaken');

exports.getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({ userId: req.user.id }).sort({ startDate: -1 });
    res.json(medicines);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.addMedicine = async (req, res) => {
  try {
    const { name, dosage, frequency, startDate, endDate, notes, time } = req.body;
    const medicine = await Medicine.create({
      userId: req.user.id,
      name,
      dosage,
      frequency,
      startDate,
      endDate,
      notes,
      time
    });
    res.json(medicine);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ msg: 'Medicine not found' });
    if (medicine.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    Object.assign(medicine, req.body);
    await medicine.save();
    res.json(medicine);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ msg: 'Medicine not found' });
    if (medicine.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await medicine.deleteOne();
    res.json({ msg: 'Medicine deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getTakenByDate = async (req, res) => {
  try {
    const { date } = req.params;
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const medicines = await Medicine.find({
      userId: req.user.id,
      startDate: { $lte: endDate },
      $or: [
        { endDate: { $gte: startDate } },
        { endDate: null }
      ]
    });

    const takenRecords = await MedicineTaken.find({
      userId: req.user.id,
      date: { $gte: startDate, $lte: endDate }
    });

    const result = medicines.map(med => {
      const taken = takenRecords.find(t => t.medicineId.toString() === med._id.toString());
      return {
        ...med.toObject(),
        taken: taken ? taken.taken : false,
        notes: taken ? taken.notes : '',
        takenId: taken ? taken._id : null,
      };
    });

    res.json(result);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.markTaken = async (req, res) => {
  try {
    const { medicineId, date, taken, notes } = req.body;
    const dateStart = new Date(date);
    dateStart.setHours(0, 0, 0, 0);
    const dateEnd = new Date(date);
    dateEnd.setHours(23, 59, 59, 999);

    const existing = await MedicineTaken.findOne({
      userId: req.user.id,
      medicineId,
      date: { $gte: dateStart, $lte: dateEnd }
    });

    if (existing) {
      existing.taken = taken;
      existing.notes = notes;
      await existing.save();
      res.json(existing);
    } else {
      const newTaken = await MedicineTaken.create({
        userId: req.user.id,
        medicineId,
        date: new Date(date),
        taken,
        notes
      });
      res.json(newTaken);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

