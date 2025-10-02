const express = require("express");
const router = express.Router();

const { getTodos, addTodo, findTodo, updateTodo, deleteTodo } = require("../controllers/todo.controller.js");

router.get("/todos", (req, res) => {
  getTodos(res);
});

router.post("/todos", (req, res) => {
  addTodo(req, res)
});

router.get("/todo/:id", (req, res) => {
    findTodo(req ,res)
});

router.put("/todo/:id", (req, res) => {
  updateTodo(req ,res)
});

router.delete("/todo/:id", (req, res) => {
 deleteTodo(req ,res)
});

module.exports = router;
