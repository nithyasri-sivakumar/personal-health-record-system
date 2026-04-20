const express = require('express');
const router = express.Router();
const { getMetrics, addMetric, updateMetric, deleteMetric } = require('../controllers/metricsController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, getMetrics);
router.post('/', auth, addMetric);
router.put('/:id', auth, updateMetric);
router.delete('/:id', auth, deleteMetric);

module.exports = router;
