const express = require('express');
const Exercise = require('../models/Exercise');

const router = express.Router();

// @route   GET /api/workouts
// @desc    Get all exercises (optional category filter)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, difficulty } = req.query;
    let filter = {};

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const exercises = await Exercise.find(filter).sort({ name: 1 });
    res.json(exercises);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/workouts/categories
// @desc    Get category summary with counts
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = await Exercise.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          exercises: { $push: { name: '$name', difficulty: '$difficulty' } }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const categoryData = categories.map(cat => ({
      name: cat._id,
      count: cat.count,
      exercises: cat.exercises
    }));

    res.json(categoryData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/workouts/:id
// @desc    Get single exercise
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const exercise = await Exercise.findById(req.params.id);
    if (!exercise) {
      return res.status(404).json({ message: 'Exercise not found' });
    }
    res.json(exercise);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
