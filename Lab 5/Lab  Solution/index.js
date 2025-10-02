const express = require("express");
const cors = require("cors");
const todoRouter = require("./routes/todo");
const userRouter = require("./routes/user");

const app = express();
const PORT = 3000;
const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/todolist");

app.use(express.json());
app.use(cors());

app.use(todoRouter);
app.use(userRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http//:localhost:${PORT}`);
});
