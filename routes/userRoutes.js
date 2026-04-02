// routes for user operations
const express = require('express');
const router = express.Router();

// import controller
const { createUser,getAllUsers } = require('../controllers/userController');

// route for creating user
router.post('/create', createUser);
router.get('/',getAllUsers)

module.exports = router;