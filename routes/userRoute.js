const express = require('express');
const { 
    registerController, 
    loginController, 
    getProfileController 
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// REGISTER || POST
router.post('/register', registerController);

// LOGIN || POST
router.post('/login', loginController);

// PROFILE || GET
router.get('/profile', protect, getProfileController);

module.exports = router;