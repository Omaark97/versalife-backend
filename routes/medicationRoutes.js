const express = require('express');
const router = express.Router();
const { addMedication, getMedication, deleteMedication } = require('../controllers/medicationController');
const auth = require('../middleware/auth');

router.post('/', auth.protect,auth.restrictTo('Patient','Doctor'), addMedication);

router.get('/', auth.protect,auth.restrictTo('Patient','Doctor'), getMedication);

router.delete('/:id', auth.protect,auth.restrictTo('Patient','Doctor'), deleteMedication);


module.exports = router;
