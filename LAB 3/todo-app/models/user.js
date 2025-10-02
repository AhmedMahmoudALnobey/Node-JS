const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});
userSchema.methods.toPublic = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};
userSchema.methods.verifyPassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

userSchema.pre('save', async function(next) {

  if (!this.isModified('password')) return next();
  
  try {
    
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (error) {
    next(error);
  }
});


const User = mongoose.model('User', userSchema);


const getAllUsers = async () => {
  try {
    const users = await User.find({}, { password: 0 });
    return users;
  } catch (error) {
    throw error;
  }
};


const getUserById = async (id) => {
  try {
    return await User.findById(id);
  } catch (error) {
    throw error;
  }
};

const createUser = async (userData) => {
  try {
    const newUser = new User(userData);
    await newUser.save();
    return newUser;
  } catch (error) {
    throw error;
  }
};


const updateUser = async (id, userData) => {
  try {
    
    userData.updatedAt = new Date();
    
  
    const updatedUser = await User.findByIdAndUpdate(
      id,
      userData,
      { new: true, runValidators: true }
    );
    
    return updatedUser;
  } catch (error) {
    throw error;
  }
};


const deleteUser = async (id) => {
  try {
    const result = await User.findByIdAndDelete(id);
    return !!result; 
  } catch (error) {
    throw error;
  }
};

module.exports = {
  User,
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
