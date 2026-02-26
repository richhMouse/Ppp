const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, updateUserProfile, updateProgress, getLeaderboard } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/users/signup
router.post('/signup', registerUser);

// @route   POST /api/users/login
router.post('/login', loginUser);

// @route   GET /api/users/profile
router.get('/profile', protect, getUserProfile);

// @route   PUT /api/users/profile
router.put('/profile', protect, updateUserProfile);

// @route   PUT /api/users/progress
router.put('/progress', protect, updateProgress);

// @route   GET /api/users/leaderboard
router.get('/leaderboard', getLeaderboard);

module.exports = router;
