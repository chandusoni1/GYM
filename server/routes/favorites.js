const express = require('express');
const Favorite = require('../models/Favorite');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(protect);

// @route   GET /api/favorites
// @desc    Get user's favorites
// @access  Private
router.get('/', async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id })
      .populate('exercise')
      .sort({ createdAt: -1 });

    const exercises = favorites.map(fav => fav.exercise);
    res.json(exercises);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/favorites/:exerciseId
// @desc    Add exercise to favorites
// @access  Private
router.post('/:exerciseId', async (req, res) => {
  try {
    const existing = await Favorite.findOne({
      user: req.user._id,
      exercise: req.params.exerciseId
    });

    if (existing) {
      return res.status(400).json({ message: 'Already in favorites' });
    }

    const favorite = await Favorite.create({
      user: req.user._id,
      exercise: req.params.exerciseId
    });

    res.status(201).json(favorite);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/favorites/:exerciseId
// @desc    Remove exercise from favorites
// @access  Private
router.delete('/:exerciseId', async (req, res) => {
  try {
    const favorite = await Favorite.findOneAndDelete({
      user: req.user._id,
      exercise: req.params.exerciseId
    });

    if (!favorite) {
      return res.status(404).json({ message: 'Favorite not found' });
    }

    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/favorites/check/:exerciseId
// @desc    Check if exercise is favorited
// @access  Private
router.get('/check/:exerciseId', async (req, res) => {
  try {
    const favorite = await Favorite.findOne({
      user: req.user._id,
      exercise: req.params.exerciseId
    });

    res.json({ isFavorited: !!favorite });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/favorites/all
// @desc    Get all favorited exercise IDs
// @access  Private
router.get('/all/ids', async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).select('exercise');
    const ids = favorites.map(fav => fav.exercise.toString());
    res.json(ids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
