const mongoose = require('mongoose');

const patientShema = new mongoose.Schema({

user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true,unique:true },
firstName: { type: String, minlength:2,maxlength:35},
lastName: { type: String, minlength:2,maxlength:35},
age: { type: Number , min:0,max:123},
ethnicity: { type: String},
phone: { type: String},
profilePhoto: { type: String},



}, { timestamps: true });


module.exports = mongoose.model('Patient', patientShema);