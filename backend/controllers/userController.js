const User = require('../models/User');
const { generateToken } = require('../middleware/authMiddleware');

// @desc    Register new user
// @route   POST /api/users/signup
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        progress: user.progress,
        createdAt: user.createdAt,
        token: generateToken(user._id)
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      user.progress.lastActive = Date.now();
      await user.save();

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        progress: user.progress,
        createdAt: user.createdAt,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        bio: user.bio,
        skills: user.skills,
        linkedin: user.linkedin,
        github: user.github,
        progress: user.progress,
        createdAt: user.createdAt
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
  try {
    const { name, bio, skills, linkedin, github, avatar } = req.body;

    const user = await User.findById(req.user._id);

    if (user) {
      user.name = name || user.name;
      user.bio = bio !== undefined ? bio : user.bio;
      user.skills = skills || user.skills;
      user.linkedin = linkedin !== undefined ? linkedin : user.linkedin;
      user.github = github !== undefined ? github : user.github;
      user.avatar = avatar !== undefined ? avatar : user.avatar;

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        avatar: updatedUser.avatar,
        bio: updatedUser.bio,
        skills: updatedUser.skills,
        linkedin: updatedUser.linkedin,
        github: updatedUser.github,
        progress: updatedUser.progress,
        createdAt: updatedUser.createdAt
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user progress
// @route   PUT /api/users/progress
// @access  Private
const updateProgress = async (req, res) => {
  try {
    const { completedTopics, currentRoadmap, quizScore } = req.body;
    const io = req.app.get('io');

    const user = await User.findById(req.user._id);

    if (user) {
      if (completedTopics) {
        const newTopics = completedTopics.filter(
          topic => !user.progress.completedTopics.includes(topic)
        );
        user.progress.completedTopics = [
          ...user.progress.completedTopics,
          ...newTopics
        ];
      }

      if (currentRoadmap) {
        user.progress.currentRoadmap = currentRoadmap;
      }

      let isQuizCompletion = false;
      if (quizScore !== undefined) {
        const totalQuizzes = user.progress.totalQuizzesTaken + 1;
        const newAverage = 
          ((user.progress.averageScore * user.progress.totalQuizzesTaken) + quizScore) / totalQuizzes;
        
        user.progress.totalQuizzesTaken = totalQuizzes;
        user.progress.averageScore = Math.round(newAverage * 10) / 10;
        isQuizCompletion = true;
      }

      const lastActiveDate = new Date(user.progress.lastActive);
      const now = new Date();
      const daysDiff = Math.floor((now - lastActiveDate) / (1000 * 60 * 60 * 24));

      if (daysDiff === 1) {
        user.progress.streak += 1;
      } else if (daysDiff > 1) {
        user.progress.streak = 1;
      }

      user.progress.lastActive = now;

      const updatedUser = await user.save();

      // Emit real-time notifications
      if (isQuizCompletion && quizScore !== undefined) {
        // Notify about quiz completion
        io.emit('quiz-completed', {
          userId: user._id,
          userName: user.name,
          score: quizScore,
          timestamp: new Date()
        });
      }

      // Broadcast updated leaderboard
      const leaderboardUsers = await User.find({})
        .select('name progress')
        .sort({ 
          'progress.averageScore': -1, 
          'progress.totalQuizzesTaken': -1
        })
        .limit(10);

      const leaderboard = leaderboardUsers.map((u, index) => ({
        rank: index + 1,
        userId: u._id,
        name: u.name,
        completedTopics: u.progress?.completedTopics?.length || 0,
        averageScore: u.progress?.averageScore || 0,
        quizzesTaken: u.progress?.totalQuizzesTaken || 0,
        streak: u.progress?.streak || 0
      }));

      io.emit('leaderboard-update', leaderboard);

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        avatar: updatedUser.avatar,
        bio: updatedUser.bio,
        skills: updatedUser.skills,
        linkedin: updatedUser.linkedin,
        github: updatedUser.github,
        progress: updatedUser.progress,
        createdAt: updatedUser.createdAt
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get leaderboard
// @route   GET /api/users/leaderboard
// @access  Public
const getLeaderboard = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    
    const users = await User.find({})
      .select('name progress createdAt')
      .sort({ 
        'progress.averageScore': -1, 
        'progress.totalQuizzesTaken': -1,
        'progress.completedTopics': -1
      })
      .limit(limit);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      userId: user._id,
      name: user.name,
      completedTopics: user.progress?.completedTopics?.length || 0,
      quizzesTaken: user.progress?.totalQuizzesTaken || 0,
      averageScore: user.progress?.averageScore || 0,
      streak: user.progress?.streak || 0
    }));

    res.json(leaderboard);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser, getUserProfile, updateUserProfile, updateProgress, getLeaderboard };
