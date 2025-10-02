const todoModel = require("../models/todo.model.js");

async function getTodos( res) {
  try {
    const todos = await todoModel.find();
    res.send({ message: "success", data: todos, length: todos.length });
  } catch (error) {
    res.status(500).send({ message: "error", error });
  }
}

async function addTodo(req, res) {
  try {
    const { title } = req.body;
    const newTodo = new todoModel({ title });
    await newTodo.save();
    res.status(201).send({ message: "created", data: newTodo });
  } catch (error) {
    res.status(500).send({ message: "error", error });
  }
}

async function findTodo(req, res) {
  try {
    const { id } = req.params;
    const todo = await todoModel.findById(id);
    if (todo) {
      res.send({ message: "success", data: todo });
    } else {
      res.status(404).send({ message: "not found" });
    }
  } catch (error) {
    res.status(500).send({ message: "error", error });
  }
}

async function updateTodo(req, res) {
  try {
    const { id } = req.params;
    const { title, status } = req.body;

    const updatedTodo = await todoModel.findByIdAndUpdate(
      id,
      { title, status, updated_at: new Date() },
      { new: true }
    );

    if (updatedTodo) {
      res.send({ message: "updated", data: updatedTodo });
    } else {
      res.status(404).send({ message: "not found" });
    }
  } catch (error) {
    res.status(500).send({ message: "error", error });
  }
}

async function deleteTodo(req, res) {
  try {
    const { id } = req.params;
    const deletedTodo = await todoModel.findByIdAndDelete(id);
    if (deletedTodo) {
      res.send({ message: "deleted" });
    } else {
      res.status(404).send({ message: "not found" });
    }
  } catch (error) {
    res.status(500).send({ message: "error", error });
  }
}

module.exports = { getTodos, addTodo, findTodo, updateTodo, deleteTodo };
