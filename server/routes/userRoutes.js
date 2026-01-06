const express = require('express');
const { getProfile, updateProfile, uploadResume } = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');
const multer = require('multer');

const router = express.Router();

const upload = multer({ dest: 'uploads/' });

// Get user profile
router.get('/profile', authMiddleware, getProfile);

// Update user profile
router.put('/profile', authMiddleware, updateProfile);

// Upload resume
router.post('/upload-resume', authMiddleware, upload.single('resume'), uploadResume);

module.exports = router;
