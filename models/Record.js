// structure for storing financial entries (income/expense)

const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true
  },

  type: {
    type: String,
    enum: ['income', 'expense'],
    required: true
  },

  category: {
    type: String,
    required: true
  },

  date: {
    type: Date,
    default: Date.now
  },

  note: {
    type: String
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true // linking record to a user
  }

}, {
  timestamps: true
});

module.exports = mongoose.model('Record', recordSchema);