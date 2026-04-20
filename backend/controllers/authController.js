const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1h' });
};

exports.register = async (req, res) => {
  try {
    const { fullName, email, password, age, gender, bloodGroup } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: 'User already exists' });

    const user = await User.create({
      fullName,
      email,
      password,
      age,
      gender,
      bloodGroup
    });

    const token = generateToken(user._id);
    res.json({ token });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = generateToken(user._id);
    res.json({ token });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, email, age, gender, bloodGroup, allergies, emergencyContact, emergencyContactName, currentMedications } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    if (fullName) user.fullName = fullName;
    if (email) user.email = email;
    if (age) user.age = age;
    if (gender) user.gender = gender;
    if (bloodGroup) user.bloodGroup = bloodGroup;
    if (allergies !== undefined) user.allergies = allergies;
    if (emergencyContact !== undefined) user.emergencyContact = emergencyContact;
    if (emergencyContactName !== undefined) user.emergencyContactName = emergencyContactName;
    if (currentMedications !== undefined) user.currentMedications = currentMedications;

    await user.save();
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) return res.status(400).json({ msg: 'Current password is incorrect' });

    user.password = newPassword;
    await user.save();

    res.json({ msg: 'Password updated successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteAccount = async (req, res) => {
  try {
    // Import models to delete related data
    const HealthMetric = require('../models/HealthMetric');
    const MedicalRecord = require('../models/MedicalRecord');
    const Report = require('../models/Report');
    const Medicine = require('../models/Medicine');
    const MedicineTaken = require('../models/MedicineTaken');
    const Appointment = require('../models/Appointment');
    const Vaccination = require('../models/Vaccination');
    const Vaccine = require('../models/Vaccine');
    const MedicalHistory = require('../models/MedicalHistory');

    const userId = req.user.id;

    // Delete all user data
    await HealthMetric.deleteMany({ userId });
    await MedicalRecord.deleteMany({ userId });
    await Report.deleteMany({ userId });
    await Medicine.deleteMany({ userId });
    await MedicineTaken.deleteMany({ userId });
    await Appointment.deleteMany({ userId });
    await Vaccination.deleteMany({ userId });
    await Vaccine.deleteMany({ userId });
    await MedicalHistory.deleteMany({ userId });

    // Delete user account
    await User.findByIdAndDelete(userId);
    res.json({ msg: 'Account deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

