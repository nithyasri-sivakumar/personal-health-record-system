const express = require('express');
const router = express.Router();
const { getRecords, addRecord, updateRecord, deleteRecord, uploadFile } = require('../controllers/recordsController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, getRecords);
router.post('/', auth, uploadFile, addRecord);
router.put('/:id', auth, updateRecord);
router.delete('/:id', auth, deleteRecord);

module.exports = router;
