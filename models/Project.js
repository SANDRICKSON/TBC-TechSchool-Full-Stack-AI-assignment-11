const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'პროექტის სათაური (title) სავალდებულოა.'],
      trim: true,
      minlength: [2, 'სათაური უნდა შედგებოდეს მინიმუმ 2 სიმბოლოსგან.']
    },
    description: {
      type: String,
      required: [true, 'პროექტის აღწერა (description) სავალდებულოა.'],
      trim: true,
      minlength: [5, 'აღწერა უნდა შედგებოდეს მინიმუმ 5 სიმბოლოსგან.']
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'in-progress', 'completed'],
        message: 'სტატუსი (status) უნდა იყოს: pending, in-progress ან completed.'
      },
      default: 'pending'
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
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

module.exports = mongoose.model('Project', projectSchema);
