const bcrypt = require('bcrypt');
class User {
  constructor(id, username, password, firstName, lastName, dateOfBirth = null) {
    this.id = id;
    this.username = username;
    this.password = password;
    this.firstName = firstName;
    this.lastName = lastName;
    this.dateOfBirth = dateOfBirth;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
  toPublic() {
    const { password, ...publicUser } = this;
    return publicUser;
  }
  async verifyPassword(password) {
    return await bcrypt.compare(password, this.password);
  }
}
let users = [];
let nextUserId = 1;
const getAllUsers = () => {
  return users.map(user => {
    const { password, ...publicUser } = user;
    return publicUser;
  });
};

const getUserById = (id) => {
  return users.find(user => user.id === parseInt(id));
};

const createUser = async (userData) => {
  const { username, password, firstName, lastName, dateOfBirth } = userData;
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User(nextUserId++, username, hashedPassword, firstName, lastName, dateOfBirth);
  users.push(newUser);
  return newUser;
};

const updateUser = async (id, userData) => {
  const index = users.findIndex(user => user.id === parseInt(id));
  if (index === -1) return null;

  const { username, password, firstName, lastName, dateOfBirth } = userData;
  if (username) users[index].username = username;
  if (password) {
    users[index].password = await bcrypt.hash(password, 10);
  }
  if (firstName) users[index].firstName = firstName;
  if (lastName) users[index].lastName = lastName;
  if (dateOfBirth) users[index].dateOfBirth = dateOfBirth;

  users[index].updatedAt = new Date();

  return users[index];
};

const deleteUser = (id) => {
  const index = users.findIndex(user => user.id === parseInt(id));
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
};

module.exports = {
  User,
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
