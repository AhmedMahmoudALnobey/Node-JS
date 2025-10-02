const express = require("express");
const {
  getUsers,
  addUser,
  getUser,
  updateUser,
  deleteUser,
  logIn,
} = require("../controllers/user.controller.js");
const { authenticate, authorizeRoles } = require("../middleware/auth.js");
const router = express.Router();

router.get("/users", (req, res) => {
  getUsers(res);
});

router.post("/user", (req, res) => {
  addUser(req, res);
});

router.post("/login", (req, res) => {
  logIn(req, res);
});

router.get("/user/:id", authenticate, (req, res) => {
  getUser(req, res);
});

router.put("/user/:id", (req, res) => {
  updateUser(req, res);
});

router.delete(
  "/user/:id",
  authenticate,
  authorizeRoles("admin"),
  (req, res) => {
    deleteUser(req, res);
  }
);

module.exports = router;
