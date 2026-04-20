const express = require('express');
const router = express.Router();
const { getVaccinations, addVaccination, updateVaccination, deleteVaccination } = require('../controllers/vaccinationsController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, getVaccinations);
router.post('/', auth, addVaccination);
router.put('/:id', auth, updateVaccination);
router.delete('/:id', auth, deleteVaccination);

module.exports = router;
