const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  patchTask,
  deleteTask
} = require('../controllers/tasksController');

// GET /api/tasks - ყველა დავალება | POST /api/tasks - ახალი დავალება
router.route('/')
  .get(getAllTasks)
  .post(createTask);

// GET, PUT, PATCH, DELETE /api/tasks/:id
router.route('/:id')
  .get(getTaskById)
  .put(updateTask)
  .patch(patchTask)
  .delete(deleteTask);

module.exports = router;
