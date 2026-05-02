const express = require('express');
const router = express.Router();
const { addAllergy,getAllergies,deleteAllergy } = require('../controllers/allergyController');
const auth = require('../middleware/auth');

router.post('/', auth.protect,auth.restrictTo('Patient','Doctor'), addAllergy);

router.get('/', auth.protect,auth.restrictTo('Patient','Doctor'), getAllergies);

router.delete('/:id', auth.protect,auth.restrictTo('Patient','Doctor'), deleteAllergy);


module.exports = router;

