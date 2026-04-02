// handling database connection for finance backend

const mongoose = require('mongoose');

const initializeDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB connection established successfuly');
  } catch (err) {
    console.error('Error while connecting to the db:', err.message);

    // stopping server if DB fails (intentional decision)
    process.exit(1);
  }
};

module.exports = initializeDatabase;