const mongoose = require('mongoose');
const User = require('../models/User');

/**
 * 1. GET /api/users (ან /api/user) - ყველა მომხმარებლის მიღება
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

/**
 * 2. GET /api/users/:id - კონკრეტული მომხმარებლის მიღება ID-ით
 */
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი MongoDB ID ფორმატი.'
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        status: 404,
        message: `მომხმარებელი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

/**
 * 3. POST /api/users - ახალი მომხმარებლის დამატება
 */
const createUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({
        status: 400,
        message: 'სახელი (name), ელ-ფოსტა (email) და პაროლი (password) სავალდებულოა.'
      });
    }

    const existingUser = await User.findOne({ email: String(email).trim().toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        status: 409,
        message: 'ამ ელ-ფოსტით მომხმარებელი უკვე არსებობს.'
      });
    }

    const newUser = await User.create({ name, email, password });
    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
};

/**
 * 4. PUT /api/users/:id - მომხმარებლის სრული განახლება
 */
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი MongoDB ID ფორმატი.'
      });
    }

    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({
        status: 400,
        message: 'PUT განახლებისთვის ყველა ველი (name, email, password) სავალდებულოა.'
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, password },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        status: 404,
        message: `მომხმარებელი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};

/**
 * 5. PATCH /api/users/:id - მომხმარებლის ნაწილობრივი განახლება
 */
const patchUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი MongoDB ID ფორმატი.'
      });
    }

    const { name, email, password } = req.body || {};
    const updates = {};

    if (name !== undefined) updates.name = name;
    if (email !== undefined) updates.email = email;
    if (password !== undefined) updates.password = password;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        status: 400,
        message: 'განახლებისთვის გთხოვთ მიუთითოთ მინიმუმ ერთი ველი (name, email, password).'
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        status: 404,
        message: `მომხმარებელი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};

/**
 * 6. DELETE /api/users/:id - მომხმარებლის წაშლა
 */
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი MongoDB ID ფორმატი.'
      });
    }

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        status: 404,
        message: `მომხმარებელი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json({
      message: `მომხმარებელი ID-ით ${id} წარმატებით წაიშალა.`,
      deletedUser
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  patchUser,
  deleteUser
};
