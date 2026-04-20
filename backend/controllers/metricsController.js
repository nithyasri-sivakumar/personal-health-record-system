const HealthMetric = require('../models/HealthMetric');

exports.getMetrics = async (req, res) => {
  try {
    const metrics = await HealthMetric.find({ userId: req.user.id }).sort({ date: 1 });
    res.json(metrics);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.addMetric = async (req, res) => {
  try {
    const { type, value, date } = req.body;
    const metric = await HealthMetric.create({
      userId: req.user.id,
      type,
      value,
      date
    });
    res.json(metric);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateMetric = async (req, res) => {
  try {
    const metric = await HealthMetric.findById(req.params.id);
    if (!metric) return res.status(404).json({ msg: 'Metric not found' });
    if (metric.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    Object.assign(metric, req.body);
    await metric.save();
    res.json(metric);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteMetric = async (req, res) => {
  try {
    const metric = await HealthMetric.findById(req.params.id);
    if (!metric) return res.status(404).json({ msg: 'Metric not found' });
    if (metric.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await metric.deleteOne();
    res.json({ msg: 'Metric deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

