// controller to handle user creation logic

const User = require('../models/User');

const createUser = async (req, res) => {
  try {
    const userData = req.body;

    // checking required(must) fields
    if (!userData.name || !userData.email || !userData.password) {
      return res.status(400).json({
        message: 'Missing required user details'
      });
    }

    // checking if email already used
    const userAlreadyPresent = await User.findOne({ email: userData.email });

    if (userAlreadyPresent) {
      return res.status(409).json({
        message: 'Email is already registered'
      });
    }

    // creating user document
    const createdUser = await User.create(userData);

    return res.status(201).json({
      message: 'New user added',
      user: createdUser
    });

  }catch (err) {
  console.error("CREATE USER ERROR:", err);

  return res.status(500).json({
    message: err.message
  });
  }
};

// fetching all users 

// fetching users with basic filtering support

const getAllUsers = async (req, res) => {
  try {
    const { role, status } = req.query;

    let filter = {};

    // applying filters only if provided
    if (role) {
      filter.role = role;
    }

    if (status) {
      filter.status = status;
    }

    const users = await User.find(filter);

    return res.status(200).json({
      count: users.length,
      data: users
    });

  } catch (err) {
    console.error("GET USERS ERROR:", err);

    return res.status(500).json({
      message: 'Unable to fetch users'
    });
  }
};

module.exports = {
  createUser,getAllUsers
};