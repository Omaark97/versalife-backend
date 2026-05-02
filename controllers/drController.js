const User = require('../models/User');
const Patient = require('../models/Patient');
const Allergy = require('../models/Allergy');
const Medication = require('../models/Medication');
const BloodTest = require('../models/BloodTests'); // if not implemented yet, comment this line


const searchPatients = async (req, res) => {
  try {
    const search = req.query.search;
    if (!search) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const users = await User.find({
      role: 'Patient',
      $or: [
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    }).select('-password');

    res.status(200).json({ patients: users });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};


const getFullPatientProfile = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findOne({ _id: userId, role: 'Patient' }).select('-password');
    if (!user) return res.status(404).json({ message: 'Patient not found' });

    const profile = await Patient.findOne({ user: userId }).select('firstName lastName age ethnicity phoneNumber');


    res.status(200).json({
      user,
      profile, 
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { searchPatients, getFullPatientProfile };
