const express = require('express');
const router = express.Router();
const { getMedicines, addMedicine, updateMedicine, deleteMedicine, getTakenByDate, markTaken } = require('../controllers/medicinesController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, getMedicines);
router.post('/', auth, addMedicine);
router.put('/:id', auth, updateMedicine);
router.delete('/:id', auth, deleteMedicine);

router.get('/taken/:date', auth, getTakenByDate);
router.post('/taken', auth, markTaken);

module.exports = router;
