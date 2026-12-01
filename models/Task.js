const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'დავალების სათაური (title) სავალდებულოა.'],
      trim: true,
      minlength: [2, 'სათაური უნდა შედგებოდეს მინიმუმ 2 სიმბოლოსგან.']
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    completed: {
      type: Boolean,
      default: false
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'პროექტის ID (project) სავალდებულოა.']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false
  }
);

module.exports = mongoose.model('Task', taskSchema);
