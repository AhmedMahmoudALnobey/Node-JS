const validateUserCreation = (req, res, next) => {
  const { username, password, firstName, lastName } = req.body;
  const errors = [];
  if (!username) {
    errors.push('Username is required');
  } else if (username.length < 3) {
    errors.push('Username must be at least 3 characters long');
  } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    errors.push('Username must contain only letters, numbers, and underscores');
  }
  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  } else if (!/\d/.test(password) || !/[a-zA-Z]/.test(password)) {
    errors.push('Password must contain at least one letter and one number');
  }
  if (!firstName) {
    errors.push('First name is required');
  } else if (!/^[a-zA-Z\s]+$/.test(firstName)) {
    errors.push('First name must contain only letters');
  }
  if (!lastName) {
    errors.push('Last name is required');
  } else if (!/^[a-zA-Z\s]+$/.test(lastName)) {
    errors.push('Last name must contain only letters');
  }
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

const validateUserUpdate = (req, res, next) => {
  const { username, password, firstName, lastName, dateOfBirth } = req.body;
  const errors = [];
  if (username) {
    if (username.length < 3) {
      errors.push('Username must be at least 3 characters long');
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      errors.push('Username must contain only letters, numbers, and underscores');
    }
  }

  if (password) {
    if (password.length < 6) {
      errors.push('Password must be at least 6 characters long');
    } else if (!/\d/.test(password) || !/[a-zA-Z]/.test(password)) {
      errors.push('Password must contain at least one letter and one number');
    }
  }

  if (firstName && !/^[a-zA-Z\s]+$/.test(firstName)) {
    errors.push('First name must contain only letters');
  }

  if (lastName && !/^[a-zA-Z\s]+$/.test(lastName)) {
    errors.push('Last name must contain only letters');
  }
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};
module.exports = {
  validateUserCreation,
  validateUserUpdate
};
