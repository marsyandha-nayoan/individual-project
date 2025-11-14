const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');

// POST /auth/register - Register user baru
router.post('/register', AuthController.register);

// POST /auth/login - Login user
router.post('/login', AuthController.login);

// POST /auth/google - Google Sign-In
router.post('/google', AuthController.googleLogin);

module.exports = router;