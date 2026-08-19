const bcrypt = require("bcrypt");
const { findUserByEmail, createUser } = require("../models/userModel");
const { generateToken } = require("../utils/jwt.js");

const signUpUser = async ({ name, email, password }) => {
  try {
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      throw new Error("User already exists");
    }
    //bcrypt.hash(password,salt)
    const hashPassword = await bcrypt.hash(password, 12);
    const user = createUser({
      name,
      email,
      password: hashPassword,
    });
    return {
      name: user.name,
      email: user.email,
    };
  } catch (error) {
    throw error;
  }
};

const loginUser = async ({ email, password }) => {
  try {
    const user = findUserByEmail(email);
    if (!user || !user.password) {
      throw new Error("Invalid Credentials");
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid Credentials");
    }
    const token = generateToken(user);
    return {
      token,
      user: {
        name: user.name,
        email: user.email,
      },
    };
  } catch (error) {
    throw error;
  }
};

module.exports = {
  signUpUser,
  loginUser,
};
