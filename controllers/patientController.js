
const Patient = require('../models/Patient');

const updatePatientProfile = async (req, res) => {
    try {
      const userId = req.user._id;
      const updates = req.body; 
  
      const profile = await Patient.findOne({ user: userId });
      if (!profile) {
        return res.status(404).json({ message: 'Profile not found' });
      }
  
      
      Object.keys(updates).forEach((key) => {
        profile[key] = updates[key];
      });
      
  
      await profile.save();
       
      res.status(200).json({ message: 'Profile updated', profile });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };

  const getPatientProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const profile = await Patient.findOne({ user: userId }).populate('user', 'email');

        if (!profile) {
            return res.status(404).json({ message: 'Profile not found' });
        }

        res.status(200).json({ profile });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};


  module.exports = { updatePatientProfile, getPatientProfile };
  