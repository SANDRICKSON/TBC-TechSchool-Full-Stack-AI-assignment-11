const mongoose = require('mongoose');
const Project = require('../models/Project');
const User = require('../models/User');

/**
 * დამხმარე ფუნქცია მომხმარებლის ID-ის შესამოწმებლად
 */
const validateUserReference = async (userId) => {
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return { status: 400, message: 'მომხმარებლის (user) ID-ის ფორმატი არასწორია.' };
  }
  const existingUser = await User.findById(userId);
  if (!existingUser) {
    return { status: 404, message: `მომხმარებელი ID-ით ${userId} ვერ მოიძებნა.` };
  }
  return null;
};

/**
 * 1. GET /api/projects - ყველა პროექტის მიღება
 */
const getAllProjects = async (req, res, next) => {
  try {
    const projects = await Project.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    next(error);
  }
};

/**
 * 2. GET /api/projects/:id - კონკრეტული პროექტის მიღება ID-ით
 */
const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი MongoDB ID ფორმატი.'
      });
    }

    const project = await Project.findById(id).populate('user', 'name email');

    if (!project) {
      return res.status(404).json({
        status: 404,
        message: `პროექტი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json(project);
  } catch (error) {
    next(error);
  }
};

/**
 * 3. POST /api/projects - ახალი პროექტის დამატება
 */
const createProject = async (req, res, next) => {
  try {
    const { title, description, status, user } = req.body || {};

    if (!title || !description) {
      return res.status(400).json({
        status: 400,
        message: 'პროექტის სათაური (title) და აღწერა (description) სავალდებულოა.'
      });
    }

    if (user !== undefined && user !== null && user !== '') {
      const userError = await validateUserReference(user);
      if (userError) {
        return res.status(userError.status).json(userError);
      }
    }

    const projectData = {
      title,
      description,
      user: user || null
    };

    if (status !== undefined) {
      projectData.status = status;
    }

    const newProject = await Project.create(projectData);
    await newProject.populate('user', 'name email');

    res.status(201).json(newProject);
  } catch (error) {
    next(error);
  }
};

/**
 * 4. PUT /api/projects/:id - არსებული პროექტის სრული განახლება
 */
const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი MongoDB ID ფორმატი.'
      });
    }

    const { title, description, status, user } = req.body || {};

    if (!title || !description) {
      return res.status(400).json({
        status: 400,
        message: 'PUT განახლებისთვის სათაური (title) და აღწერა (description) სავალდებულოა.'
      });
    }

    if (user !== undefined && user !== null && user !== '') {
      const userError = await validateUserReference(user);
      if (userError) {
        return res.status(userError.status).json(userError);
      }
    }

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      {
        title,
        description,
        status: status !== undefined ? status : 'pending',
        user: user || null
      },
      { new: true, runValidators: true }
    ).populate('user', 'name email');

    if (!updatedProject) {
      return res.status(404).json({
        status: 404,
        message: `პროექტი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json(updatedProject);
  } catch (error) {
    next(error);
  }
};

/**
 * 5. PATCH /api/projects/:id - არსებული პროექტის ნაწილობრივი განახლება
 */
const patchProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი MongoDB ID ფორმატი.'
      });
    }

    const { title, description, status, user } = req.body || {};
    const updates = {};

    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (status !== undefined) updates.status = status;

    if (user !== undefined) {
      if (user === null || user === '') {
        updates.user = null;
      } else {
        const userError = await validateUserReference(user);
        if (userError) {
          return res.status(userError.status).json(userError);
        }
        updates.user = user;
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        status: 400,
        message: 'განახლებისთვის გთხოვთ მიუთითოთ მინიმუმ ერთი ველი (title, description, status, user).'
      });
    }

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).populate('user', 'name email');

    if (!updatedProject) {
      return res.status(404).json({
        status: 404,
        message: `პროექტი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json(updatedProject);
  } catch (error) {
    next(error);
  }
};

/**
 * 6. DELETE /api/projects/:id - პროექტის წაშლა
 */
const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი MongoDB ID ფორმატი.'
      });
    }

    const deletedProject = await Project.findByIdAndDelete(id);

    if (!deletedProject) {
      return res.status(404).json({
        status: 404,
        message: `პროექტი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json({
      message: `პროექტი ID-ით ${id} წარმატებით წაიშალა.`,
      deletedProject
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  patchProject,
  deleteProject
};
