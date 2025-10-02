const express = require('express');
const router = express.Router();
const Todo = require('../models/todoModel');
const { auth, authorize } = require('../middleware/auth');

// Create new todo
router.post('/', auth, authorize('admin', 'user'), async (req, res) => {
  try {
    const todo = new Todo({
      ...req.body,
      user: req.user._id
    });
    await todo.save();
    res.status(201).json(todo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get todos with filters
router.get('/', auth, async (req, res) => {
  try {
    const { limit = 10, skip = 0, status } = req.query;
    const query = {};
    
    // If user is not admin or reporter, only show their todos
    if (req.user.role === 'user') {
      query.user = req.user._id;
    }
    
    if (status) {
      query.status = status;
    }

    const todos = await Todo.find(query)
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .populate('user', 'username firstName lastName')
      .sort({ createdAt: -1 });

    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update todo
router.patch('/:id', auth, authorize('admin', 'user'), async (req, res) => {
  try {
    const updates = Object.keys(req.body);
    const allowedUpdates = ['title', 'status', 'tags'];
    const isValidOperation = updates.every(update => allowedUpdates.includes(update));

    if (!isValidOperation) {
      return res.status(400).json({ message: 'Invalid updates' });
    }

    const todo = await Todo.findById(req.params.id);
    
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    // Check if user is authorized to update this todo
    if (req.user.role !== 'admin' && todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this todo' });
    }

    updates.forEach(update => todo[update] = req.body[update]);
    await todo.save();
    
    res.json(todo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete todo
router.delete('/:id', auth, authorize('admin', 'user'), async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    // Check if user is authorized to delete this todo
    if (req.user.role !== 'admin' && todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this todo' });
    }

    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router; 