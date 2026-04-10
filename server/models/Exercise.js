const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add an exercise name'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Chest', 'Back', 'Legs', 'Arms', 'Abs']
  },
  difficulty: {
    type: String,
    required: [true, 'Please add difficulty level'],
    enum: ['Beginner', 'Intermediate', 'Advanced']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  instructions: [{
    type: String
  }],
  tips: [{
    type: String
  }],
  musclesWorked: [{
    type: String
  }],
  image: {
    type: String,
    default: '/images/default-exercise.jpg'
  },
  videoUrl: {
    type: String,
    default: ''
  },
  sets: {
    type: String,
    default: '3-4'
  },
  reps: {
    type: String,
    default: '10-12'
  },
  restTime: {
    type: String,
    default: '60-90 seconds'
  }
}, {
  timestamps: true
});

exerciseSchema.index({ category: 1 });
exerciseSchema.index({ difficulty: 1 });

module.exports = mongoose.model('Exercise', exerciseSchema);
