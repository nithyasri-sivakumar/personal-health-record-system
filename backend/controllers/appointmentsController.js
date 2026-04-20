const Appointment = require('../models/Appointment');

exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(appointments);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.addAppointment = async (req, res) => {
  try {
    const { doctorName, specialty, hospitalClinic, date, time, reason, status, notes } = req.body;
    const appointment = await Appointment.create({
      userId: req.user.id,
      doctorName,
      specialty,
      hospitalClinic,
      date,
      time,
      reason,
      status,
      notes
    });
    res.json(appointment);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ msg: 'Appointment not found' });
    if (appointment.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    Object.assign(appointment, req.body);
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ msg: 'Appointment not found' });
    if (appointment.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await appointment.deleteOne();
    res.json({ msg: 'Appointment deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

