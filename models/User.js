// schema representing users in our finance project


const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true 
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true //unique email
  },

  password: {
    type: String,
    required: true 
  },

  role: {
    type: String,
    enum: ['viewer', 'analyst', 'admin'],
    default: 'viewer' //role assigned
  },

  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active' // helps in disabling users 
  }

}, {
  timestamps: true // use to track when user is created and updated
});

module.exports = mongoose.model('User', userSchema);