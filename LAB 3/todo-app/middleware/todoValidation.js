const validateTodoCreation = (req, res, next) => {
  const { title } = req.body;
  const errors = [];
  if (!title) {
    errors.push('Title is required');
  } else if (title.length < 3) {
    errors.push('Title must be at least 3 characters long');
  }
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

const validateTodoUpdate = (req, res, next) => {
  const { title, status } = req.body;
  const errors = [];
  if (title && title.length < 3) {
    errors.push('Title must be at least 3 characters long');
  }
  if (status && !['to-do', 'in-progress', 'done'].includes(status)) {
    errors.push('Status must be one of: to-do, in-progress, done');
  }
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

module.exports = {
  validateTodoCreation,
  validateTodoUpdate
};
