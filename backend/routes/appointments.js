const express = require('express');
const router = express.Router();
const { getAppointments, addAppointment, updateAppointment, deleteAppointment } = require('../controllers/appointmentsController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, getAppointments);
router.post('/', auth, addAppointment);
router.put('/:id', auth, updateAppointment);
router.delete('/:id', auth, deleteAppointment);

module.exports = router;
