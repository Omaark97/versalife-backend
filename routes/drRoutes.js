const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const { registerUser, loginUser } = require('../controllers/authController');
const { searchPatients, getFullPatientProfile } = require('../controllers/drController');
const {addAllergyForPatient,getAllergiesForPatient,deleteAllergyForPatient} = require('../controllers/allergyController');
const {addMedicationForPatient,getMedicationsForPatient,deleteMedicationForPatient} = require('../controllers/medicationController');
const {addBloodTestForPatient,getBloodTestsForPatient,deleteBloodTestForPatient} = require('../controllers/bloodtestController');
const Dr = require('../models/Dr');


router.post('/register', registerUser(Dr, 'Doctor'));
router.post('/login', loginUser(Dr));



router.get('/search', auth.protect, auth.restrictTo('Doctor'), searchPatients);

router.get('/patient/:id', auth.protect, auth.restrictTo('Doctor'), getFullPatientProfile);



router.post('/patient/:id/allergy', auth.protect, auth.restrictTo('Doctor'), addAllergyForPatient);
router.get('/patient/:id/allergy', auth.protect, auth.restrictTo('Doctor'), getAllergiesForPatient);
router.delete('/patient/:id/allergy/:allergyId', auth.protect, auth.restrictTo('Doctor'), deleteAllergyForPatient);


router.post('/patient/:id/medication', auth.protect, auth.restrictTo('Doctor'), addMedicationForPatient);
router.get('/patient/:id/medication', auth.protect, auth.restrictTo('Doctor'), getMedicationsForPatient);
router.delete('/patient/:id/medication/:medicationId', auth.protect, auth.restrictTo('Doctor'), deleteMedicationForPatient);




router.post('/patient/:id/bloodtest',auth.protect,auth.restrictTo('Doctor'),upload.single('bloodTest'),addBloodTestForPatient);
router.get('/patient/:id/bloodtest',auth.protect,auth.restrictTo('Doctor'),getBloodTestsForPatient);
router.delete('/patient/:id/bloodtest/:bloodTestId',auth.protect,auth.restrictTo('Doctor'),deleteBloodTestForPatient);

module.exports = router;


  

  
  
  


