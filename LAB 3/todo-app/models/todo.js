const mongoose = require('mongoose');


const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['to-do', 'in-progress', 'done'],
    default: 'to-do'
  },
  tags: {
    type: [String],
    default: []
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


const Todo = mongoose.model('Todo', todoSchema);


const getAllTodos = async (filters = {}) => {
  try {
    const query = {};
    
    
    if (filters.status) {
      query.status = filters.status;
    }
    
  
    const limit = parseInt(filters.limit) || 10;
    const skip = parseInt(filters.skip) || 0;
    
    const todos = await Todo.find(query)
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });
      
    return todos;
  } catch (error) {
    throw error;
  }
};

const getTodoById = async (id) => {
  try {
    return await Todo.findById(id);
  } catch (error) {
    throw error;
  }
};


const createTodo = async (todoData) => {
  try {
    const newTodo = new Todo(todoData);
    return await newTodo.save();
  } catch (error) {
    throw error;
  }
};


const updateTodo = async (id, todoData) => {
  try {
    
    todoData.updatedAt = new Date();
    
    
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      todoData,
      { new: true, runValidators: true }
    );
    
    return updatedTodo;
  } catch (error) {
    throw error;
  }
};


const deleteTodo = async (id) => {
  try {
    const result = await Todo.findByIdAndDelete(id);
    return !!result; 
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};
