const express = require('express');
const router = express.Router();
const { uploadReport, uploadReportHandler, getReports, deleteReport } = require('../controllers/reportsController');
const auth = require('../middleware/authMiddleware');

router.post('/upload', auth, uploadReport, uploadReportHandler);
router.get('/', auth, getReports);
router.delete('/:id', auth, deleteReport);

module.exports = router;
