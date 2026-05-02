const mongoose = require('mongoose');

const userShema = new mongoose.Schema({

username: { type: String,required: true,unique:true},

email: { type: String,required: true,unique:true,match: /.+\@.+\..+/ },

password: { type: String,required: true},

role: {
    type: String,
    enum: ['Patient' , 'Doctor' , 'Admin','SuperAdmin'],
    required:true
},

}, {timestamps: true});

module.exports = mongoose.model('User', userShema);