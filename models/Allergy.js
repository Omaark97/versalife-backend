const mongoose = require('mongoose');

const allergyShema = new mongoose.Schema({
patient:{type:mongoose.Schema.Types.ObjectId, ref: 'Patient', required:true},

name:{ type: String, required:true}

}, { timestamps: true });

module.exports = mongoose.model('Allergy', allergyShema);

