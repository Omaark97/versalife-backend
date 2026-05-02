const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const {addBloodTest,getBloodTests,deleteBloodTest} = require('../controllers/bloodtestController');



router.post('/', auth.protect, upload.single('bloodTest'),auth.restrictTo('Patient','Doctor'), addBloodTest);

router.get('/', auth.protect, auth.restrictTo('Patient','Doctor'), getBloodTests);

router.delete('/:id', auth.protect, auth.restrictTo('Patient','Doctor'), deleteBloodTest);



module.exports = router;
