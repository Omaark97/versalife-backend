const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const uploadCV = require('../middleware/uploadCV');
const { registerUser, loginUser } = require('../controllers/authController');
const Admin = require('../models/Admin');
const { getDashboardStats } = require('../controllers/adminController');
const { addAdminByAdmin, getAllAdmins, deleteAdmin,approveAdmin,getPendingAdmins,viewAdminCV } = require('../controllers/adminController');
const { addDoctorByAdmin, getAllDoctors, deleteDoctorByAdmin } = require('../controllers/adminController');
const { addPatientByAdmin,getAllPatients,deletePatientByAdmin } = require('../controllers/adminController');


router.post('/register',uploadCV.single('uploadedCV'),(req, res, next) => {
    if (req.file) req.body.uploadedCV = req.file.path;
    next();
  },
  registerUser(Admin, 'Admin')
);
router.post('/login', loginUser(Admin));
router.get('/dashboard-stats', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'),getDashboardStats);


router.get('/pending', auth.protect, auth.restrictTo('SuperAdmin','Admin'),getPendingAdmins);


router.get('/cv/:id', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'),viewAdminCV);
router.put('/approve/:id',auth.protect,auth.restrictTo('Admin', 'SuperAdmin'),approveAdmin);
router.post('/admin', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'), uploadCV.single('uploadedCV'), (req, res, next) => {
    if (req.file) req.body.uploadedCV = req.file.path;
    next();
  }, addAdminByAdmin); 
router.get('/admin', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'), getAllAdmins);
router.delete('/admin/:id', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'), deleteAdmin);

  

router.get('/dr', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'), getAllDoctors);
router.post('/dr', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'), addDoctorByAdmin);
router.delete('/dr/:id', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'), deleteDoctorByAdmin);


router.get('/patient', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'),getAllPatients);
router.post('/patient', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'),addPatientByAdmin);
router.delete('/patient/:id', auth.protect, auth.restrictTo('Admin', 'SuperAdmin'),deletePatientByAdmin);


module.exports = router;








