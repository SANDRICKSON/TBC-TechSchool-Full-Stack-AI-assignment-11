const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'მომხმარებლის სახელი (name) სავალდებულოა.'],
      trim: true,
      minlength: [2, 'სახელი უნდა შედგებოდეს მინიმუმ 2 სიმბოლოსგან.']
    },
    email: {
      type: String,
      required: [true, 'ელ-ფოსტა (email) სავალდებულოა.'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'გთხოვთ მიუთითოთ ვალიდური ელ-ფოსტის მისამართი.']
    },
    password: {
      type: String,
      required: [true, 'პაროლი (password) სავალდებულოა.'],
      minlength: [6, 'პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან.']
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

module.exports = mongoose.model('User', userSchema);
