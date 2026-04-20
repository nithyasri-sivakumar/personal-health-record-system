const multer = require('multer');
const path = require('path');
const Report = require('../models/Report');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

exports.uploadReport = upload.single('file');

exports.uploadReportHandler = async (req, res) => {
  try {
    const { title, reportType, labName, date, notes } = req.body;
    const file = req.file ? req.file.path : null;
    
    const report = await Report.create({
      userId: req.user.id,
      title,
      reportType,
      labName,
      date,
      file,
      notes
    });
    res.json(report);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(reports);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ msg: 'Report not found' });
    if (report.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await report.deleteOne();
    res.json({ msg: 'Report deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

