const mongoose = require('mongoose');

const medicationShema = new mongoose.Schema({

patient: {type: mongoose.Schema.ObjectId, ref : 'Patient' , required: true},

name: {type: String, required: true}
}, { timestamps: true });

module.exports = mongoose.model('Medication',medicationShema);