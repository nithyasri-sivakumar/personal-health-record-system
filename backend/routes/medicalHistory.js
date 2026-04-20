const express = require('express');
const router = express.Router();
const { getMedicalHistory, addMedicalHistory, deleteMedicalHistory } = require('../controllers/medicalHistoryController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, getMedicalHistory);
router.post('/', auth, addMedicalHistory);
router.delete('/:id', auth, deleteMedicalHistory);

module.exports = router;

