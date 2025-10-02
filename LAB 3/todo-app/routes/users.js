const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../models/user');
const {
  validateUserCreation,
  validateUserUpdate
} = require('../middleware/userValidation');

router.get('/', async (req, res) => {
  try {
    const users = await getAllUsers();
    const simplifiedUsers = users.map(user => ({
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName
    }));
    res.json(simplifiedUsers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', validateUserCreation, async (req, res) => {
  try {
    const newUser = await createUser(req.body);
    res.status(201).json({ user: newUser.toPublic() });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: user.toPublic() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.patch('/:id', validateUserUpdate, async (req, res) => {
  try {
    const updatedUser = await updateUser(req.params.id, req.body);
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: updatedUser.toPublic() });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await deleteUser(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
