const mongoose = require('mongoose');

const authorizedDoctorSchema = new mongoose.Schema({
    licenseNumber: {type: String,required: true,unique: true,}
  },{ timestamps: true });

  module.exports = mongoose.model('AuthorizedDoctor', authorizedDoctorSchema);