const path = require('path');
const fs = require('fs');
const Admin = require('../models/Admin');
const User = require('../models/User');
const Doctor = require('../models/Dr');
const Patient = require('../models/Patient');
const bcrypt = require('bcryptjs');

const approveAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await Admin.findById(id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found.' });
    }

    admin.isApproved = true;
    await admin.save();

    res.status(200).json({ message: 'Admin approved successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

const getPendingAdmins = async (req, res) => {
      try {
    const unapprovedAdmins = await Admin.find({ isApproved: false }).populate('user', 'username email');
    res.status(200).json(unapprovedAdmins);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};


const viewAdminCV = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await Admin.findById(id);
    if (!admin || !admin.uploadedCV) {
      return res.status(404).json({ message: 'CV not found for this admin.' });
    }

    const filePath = path.join(__dirname, '..', admin.uploadedCV);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'CV file does not exist on server.' });
    }

    res.sendFile(filePath);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};


 const getDashboardStats = async (req, res) => {
    try {
      const adminCount = await Admin.countDocuments();
      const doctorCount = await Doctor.countDocuments();
      const patientCount = await Patient.countDocuments();
  
      res.status(200).json({
        admins: adminCount,
        doctors: doctorCount,
        patients: patientCount
      });
    } catch (err) {
      res.status(500).json({ message: 'Server Error', error: err.message });
    }
  };


  
 addAdminByAdmin = async (req, res) => {
    try {
      const {username, email} = req.body;
  
      if (!username || !email || !password || !req.file) {
        return res.status(400).json({ message: 'All fields are required' });
      }
  
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already exists' });
      }
  
      const hashedPassword = await bcrypt.hash('password123', 10);
  
      const user = await User.create({ username, email, password: hashedPassword, role: 'Admin' });
  
      const profile = await Admin.create({
        user: user._id,
        uploadedCV: req.file.path,
        isApproved: true
      });
  
      res.status(201).json({
        message: 'Admin added successfully',
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          profileId: profile._id
        }
      });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };
  
  
  getAllAdmins = async (req, res) => {
    try {
      const search = req.query.search || '';
      const userFilter = {
        role: 'Admin',
        $or: [
          { username: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      };
  
      const users = await User.find(userFilter).select('username email');
      const adminProfiles = await Admin.find({ user: { $in: users.map(u => u._id) } });
  
      const result = users.map(user => {
        const adminProfile = adminProfiles.find(a => a.user.toString() === user._id.toString());
        return {
          id: user._id,
          username: user.username,
          email: user.email,
          cv: adminProfile ? adminProfile.uploadedCV : null
        };
      });
  
      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };
  
  
  deleteAdmin = async (req, res) => {
    try {
      const { id } = req.params;
  
      if (req.user._id.toString() === id) {
        return res.status(403).json({ message: 'You cannot delete yourself' });
      }
  
      const adminProfile = await Admin.findOne({ user: id });
      if (!adminProfile) {
        return res.status(404).json({ message: 'Admin not found' });
      }
  
      // Delete CV file
      if (adminProfile.uploadedCV) {
        const filePath = path.join(__dirname, '..', adminProfile.uploadedCV);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
  
      await Admin.deleteOne({ user: id });
      await User.findByIdAndDelete(id);
  
      res.status(200).json({ message: 'Admin deleted successfully' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };

  const addDoctorByAdmin = async (req, res) => {
    try {
      const { username, email, licenseNumber } = req.body;
  
      if (!username || !email || !password || !licenseNumber) {
        return res.status(400).json({ message: 'All fields are required' });
      }
  
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User with this email already exists' });
      }
  
      const hashedPassword = await bcrypt.hash('password123', 10);

      const user = await User.create({ username, email, password: hashedPassword, role: 'Doctor' });
      await Doctor.create({ user: user._id, licenseNumber });
  
      res.status(201).json({ message: 'Doctor added successfully' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };

 const getAllDoctors = async (req, res) => {
    try {
      const search = req.query.search || '';
  
      const doctors = await Doctor.find()
        .populate({
          path: 'user',
          match: {
            $or: [
              { username: { $regex: search, $options: 'i' } },
              { email: { $regex: search, $options: 'i' } }
            ]
          },
          select: 'username email'
        });
  
      // Filter out null user refs (from search mismatch)
      const filteredDoctors = doctors.filter(doc => doc.user);
  
      res.status(200).json(filteredDoctors);
  
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };

  const deleteDoctorByAdmin = async (req, res) => {
    try {
      const { id } = req.params;
  
      const doctor = await Doctor.findById(id);
      if (!doctor) {
        return res.status(404).json({ message: 'Doctor not found' });
      }
  
      await User.findByIdAndDelete(doctor.user);
      await doctor.deleteOne();
  
      res.status(200).json({ message: 'Doctor deleted successfully' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };


  const addPatientByAdmin = async (req, res) => {
    try {
      const { username, email} = req.body;
  
      if (!username || !email || !password) {
        return res.status(400).json({ message: 'Username, email, and password are required.' });
      }
  
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User with this email already exists.' });
      }
  
      const hashedPassword = await bcrypt.hash('password123', 10);
  
      const user = await User.create({
        username,
        email,
        password: hashedPassword,
        role: 'Patient'
      });
  
      const patient = await Patient.create({ user: user._id });
  
      res.status(201).json({
        message: 'Patient added successfully.',
        patient: {
          id: patient._id,
          username: user.username,
          email: user.email
        }
      });
  
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };



  const getAllPatients = async (req, res) => {
    try {
      const search = req.query.search || '';
  
      const patients = await Patient.find()
        .populate({
          path: 'user',
          match: {
            $or: [
              { username: { $regex: search, $options: 'i' } },
              { email: { $regex: search, $options: 'i' } }
            ]
          },
          select: 'username email'
        });
  
      const filteredPatients = patients.filter(p => p.user !== null);
  
      res.status(200).json(filteredPatients);
  
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };


   const deletePatientByAdmin = async (req, res) => {
    try {
      const { id } = req.params;
  
      const patient = await Patient.findById(id);
      if (!patient) {
        return res.status(404).json({ message: 'Patient not found.' });
      }
  
      await User.findByIdAndDelete(patient.user);
      await Patient.findByIdAndDelete(id);
  
      res.status(200).json({ message: 'Patient deleted successfully.' });
  
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };
  
  

  


module.exports = {approveAdmin,getPendingAdmins, viewAdminCV, getDashboardStats,addAdminByAdmin,getAllAdmins,deleteAdmin,addDoctorByAdmin,getAllDoctors,deleteDoctorByAdmin,addPatientByAdmin,getAllPatients,deletePatientByAdmin};

