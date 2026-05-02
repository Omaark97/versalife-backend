const mongoose = require('mongoose');



const bloodtestSchema = new mongoose.Schema({
  patient: {type: mongoose.Schema.Types.ObjectId,ref: 'Patient',required: true},
  
  data: {type: Object, required: true}
  
},{ timestamps: true });
  





module.exports = mongoose.model('BloodTest', bloodtestSchema);