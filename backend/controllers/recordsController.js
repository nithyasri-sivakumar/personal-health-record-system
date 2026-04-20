const multer = require('multer');
const path = require('path');
const MedicalRecord = require('../models/MedicalRecord');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

exports.uploadFile = upload.single('file');

exports.getRecords = async (req, res) => {
  try {
    const records = await MedicalRecord.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(records);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.addRecord = async (req, res) => {
  try {
    const { title, recordType, hospitalClinic, doctorName, date, description } = req.body;
    const file = req.file ? req.file.path : null;
    
    const record = await MedicalRecord.create({
      userId: req.user.id,
      title,
      recordType,
      hospitalClinic,
      doctorName,
      date,
      description,
      file
    });
    
    res.json(record);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateRecord = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ msg: 'Record not found' });
    if (record.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    Object.assign(record, req.body);
    await record.save();
    res.json(record);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteRecord = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ msg: 'Record not found' });
    if (record.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await record.deleteOne();
    res.json({ msg: 'Record deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

