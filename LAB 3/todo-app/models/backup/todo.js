class Todo {
  constructor(id, title, tags = []) {
    this.id = id;
    this.title = title;
    this.status = 'to-do';
    this.tags = tags;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

let todos = [];
let nextTodoId = 1;
const getAllTodos = (filters = {}) => {
  let filteredTodos = [...todos];
  if (filters.status) {
    filteredTodos = filteredTodos.filter(todo => todo.status === filters.status);
  }
  const limit = parseInt(filters.limit) || 10;
  const skip = parseInt(filters.skip) || 0;
  
  return filteredTodos.slice(skip, skip + limit);
};

const getTodoById = (id) => {
  return todos.find(todo => todo.id === parseInt(id));
};

const createTodo = (todoData) => {
  const { title, tags } = todoData;
  const newTodo = new Todo(nextTodoId++, title, tags);
  todos.push(newTodo);
  return newTodo;
};

const updateTodo = (id, todoData) => {
  const index = todos.findIndex(todo => todo.id === parseInt(id));
  if (index === -1) return null;

  const { title, status, tags } = todoData;
  if (title) todos[index].title = title;
  if (status && ['to-do', 'in-progress', 'done'].includes(status)) {
    todos[index].status = status;
  }
  if (tags) todos[index].tags = tags;
  
  todos[index].updatedAt = new Date();
  
  return todos[index];
};

const deleteTodo = (id) => {
  const index = todos.findIndex(todo => todo.id === parseInt(id));
  if (index === -1) return false;
  
  todos.splice(index, 1);
  return true;
};

module.exports = {
  Todo,
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};
