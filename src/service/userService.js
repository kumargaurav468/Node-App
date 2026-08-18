const { findUserByEmail, createUser } = require("../models/userModel");

const signUpUser = ({ name, email, password }) => {
  const existingUser = findUserByEmail(email);
  if (existingUser) {
    throw new Error("User already exists");
  }
  const user = createUser({
    name,
    email,
    password,
  });
  return user;
};

const loginUser = ({ email, password }) => {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    throw new Error("Invalid Credentials");
  }
  return user;
};

module.exports = {
  signUpUser,
  loginUser,
};
