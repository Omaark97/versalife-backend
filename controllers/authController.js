const User = require('../models/User');
const Patient = require('../models/Patient');
const Doctor = require('../models/Dr');
const Admin = require('../models/Admin');
const generateToken = require('../utils.js/generateToken');
const bcrypt = require('bcryptjs');
const AuthorizedDoctor = require('../models/AuthorizedDoctor');


registerUser = (Model, role) => async (req, res) => {
  try {
    const { username, email, password, licenseNumber, uploadedCV } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({ username, email, password: hashedPassword, role });

    let profile;

    if (role === 'Patient') {
      profile = await Patient.create({ user: user._id });

    } else if (role === 'Doctor') {
      if (!licenseNumber) {
        return res.status(400).json({ message: 'License number required' });
      }

      const isAuthorized = await AuthorizedDoctor.findOne({ licenseNumber });
      if (!isAuthorized) {
        return res.status(403).json({ message: 'This license number is not authorized.' });
      }

      profile = await Doctor.create({ user: user._id, licenseNumber });

    } else if (role === 'Admin') {
      if (!uploadedCV) {
        return res.status(400).json({ message: 'CV required' });
      }
    
      
      const existingAdmin = await Admin.findOne({ user: user._id });
      if (existingAdmin) {
        return res.status(403).json({ message: 'CV already uploaded. You cannot register multiple times.' });
      }
    
      profile = await Admin.create({ user: user._id, uploadedCV, isApproved: false }); 
    }
    

    const token = generateToken(user._id);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        profileId: profile._id,
      },
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


loginUser = (Model) => async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const profile = await Model.findOne({ user: user._id });

    
    if (user.role === 'Admin') {
      if (!profile || !profile.isApproved) {
        return res.status(403).json({ message: 'Admin account is pending approval.' });
      }
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        profileId: profile ? profile._id : null,
      },
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser
};





