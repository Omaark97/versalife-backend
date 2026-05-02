const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' ,required:true},

  uploadedCV:{ type:String,required: true},

  isApproved: {
    type: Boolean,
    default: false, // until the super admin approves
  },
}, {timestamps: true});


module.exports = mongoose.model('Admin', adminSchema);


