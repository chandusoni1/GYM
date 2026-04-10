const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  exercise: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exercise',
    required: true
  }
}, {
  timestamps: true
});

// Ensure a user can only favorite an exercise once
favoriteSchema.index({ user: 1, exercise: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
