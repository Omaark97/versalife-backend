const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { registerUser, loginUser } = require('../controllers/authController');
const Patient = require('../models/Patient');
const { updatePatientProfile,getPatientProfile } = require('../controllers/patientController');




router.post('/register', registerUser(Patient, 'Patient'));
router.post('/login', loginUser(Patient));

router.patch('/profile', auth.protect,auth.restrictTo('Patient'), updatePatientProfile);

router.get('/profile', auth.protect,auth.restrictTo('Patient'), getPatientProfile);


module.exports = router;

