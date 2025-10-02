const mongoose = require("mongoose");

const { Schema, Model } = mongoose;

const todoSchema = new Schema({
  title: {
    type: String,
    required: true,
    min: 3,
    max: 50,
  },
  status: {
    type: String,
    default: "new",
    enum: ["new", "in-progress", "completed"],
  },
});

module.exports = mongoose.model("Todo", todoSchema);
