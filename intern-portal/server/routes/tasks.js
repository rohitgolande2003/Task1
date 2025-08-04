const express = require('express');
const { check, validationResult } = require('express-validator');
const { auth, adminAuth } = require('../middleware/auth');
const Task = require('../models/Task');
const User = require('../models/User');

const router = express.Router();

// @route   POST api/tasks
// @desc    Create a new task
// @access  Private (Admin)
router.post(
  '/',
  [
    auth,
    adminAuth,
    [
      check('title', 'Title is required').not().isEmpty(),
      check('description', 'Description is required').not().isEmpty(),
      check('assignedTo', 'Please assign the task to a user').not().isEmpty(),
      check('dueDate', 'Due date is required').not().isEmpty()
    ]
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { title, description, assignedTo, dueDate, priority } = req.body;

      // Check if assigned user exists
      const user = await User.findById(assignedTo);
      if (!user) {
        return res.status(404).json({ msg: 'User not found' });
      }

      const newTask = new Task({
        title,
        description,
        assignedTo,
        assignedBy: req.user.id,
        dueDate,
        priority: priority || 'medium'
      });

      const task = await newTask.save();
      res.json(task);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   GET api/tasks
// @desc    Get all tasks (for admin) or tasks assigned to the user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let tasks;
    
    if (req.user.role === 'admin') {
      tasks = await Task.find()
        .populate('assignedTo', ['name', 'email'])
        .populate('assignedBy', ['name', 'email'])
        .sort({ createdAt: -1 });
    } else {
      tasks = await Task.find({ assignedTo: req.user.id })
        .populate('assignedTo', ['name', 'email'])
        .populate('assignedBy', ['name', 'email'])
        .sort({ createdAt: -1 });
    }

    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/tasks/:id
// @desc    Get task by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('assignedTo', ['name', 'email'])
      .populate('assignedBy', ['name', 'email'])
      .populate('comments.user', ['name', 'email']);

    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }

    // Check if user is authorized to view this task
    if (req.user.role !== 'admin' && task.assignedTo._id.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    res.json(task);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Task not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/tasks/:id/status
// @desc    Update task status
// @access  Private
router.put(
  '/:id/status',
  [auth, [check('status', 'Status is required').not().isEmpty()]],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const task = await Task.findById(req.params.id);

      if (!task) {
        return res.status(404).json({ msg: 'Task not found' });
      }

      // Check if user is assigned to this task or is an admin
      if (task.assignedTo.toString() !== req.user.id && req.user.role !== 'admin') {
        return res.status(401).json({ msg: 'User not authorized' });
      }

      task.status = req.body.status;
      await task.save();

      res.json(task);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   POST api/tasks/:id/comment
// @desc    Add comment to task
// @access  Private
router.post(
  '/:id/comment',
  [auth, [check('text', 'Text is required').not().isEmpty()]],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const task = await Task.findById(req.params.id);

      if (!task) {
        return res.status(404).json({ msg: 'Task not found' });
      }

      // Check if user is assigned to this task or is an admin
      if (task.assignedTo.toString() !== req.user.id && req.user.role !== 'admin') {
        return res.status(401).json({ msg: 'User not authorized' });
      }

      const newComment = {
        user: req.user.id,
        text: req.body.text
      };

      task.comments.unshift(newComment);
      await task.save();

      res.json(task.comments);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   DELETE api/tasks/:id
// @desc    Delete a task
// @access  Private (Admin)
router.delete('/:id', [auth, adminAuth], async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }

    await task.remove();
    res.json({ msg: 'Task removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Task not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;
