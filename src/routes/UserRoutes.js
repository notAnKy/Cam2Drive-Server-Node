// src/routes/UserRoutes.js
const express = require('express');
const UserController = require('../controllers/UserController');
const router = express.Router();


router.post('/logout', UserController.logout);
  

// Route to create a new user
router.post('/create', UserController.create);

// Route to authenticate user
router.post('/authenticate', UserController.authenticate);


router.post('/forgot-password', UserController.forgotPassword);
router.post('/reset-password', UserController.resetPassword);

module.exports = router;

