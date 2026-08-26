const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/jwt.js");
const { User } = require("../models/index.js");

// const signUpUser = async ({ name, email, password }) => {
//   try {
//     const existingUser = findUserByEmail(email);
//     if (existingUser) {
//       throw new Error("User already exists");
//     }
//     //bcrypt.hash(password,salt)
//     const hashPassword = await bcrypt.hash(password, 12);
//     const user = createUser({
//       name,
//       email,
//       password: hashPassword,
//     });
//     return {
//       name: user.name,
//       email: user.email,
//     };
//   } catch (error) {
//     throw error;
//   }
// };

// const loginUser = async ({ email, password }) => {
//   try {
//     const user = findUserByEmail(email);
//     if (!user || !user.password) {
//       throw new Error("Invalid Credentials");
//     }
//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//       throw new Error("Invalid Credentials");
//     }
//     const token = generateToken(user);
//     return {
//       token,
//       user: {
//         name: user.name,
//         email: user.email,
//       },
//     };
//   } catch (error) {
//     throw error;
//   }
// };

// module.exports = {
//   signUpUser,
//   loginUser,
// };

// const

const signUpUser = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashPassword });
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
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
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};

const getUserByEmail = async (email) => {
  return await User.findOne({
    where: { email },
    attributes: { exclude: ["password"] },
  });
};

const getUserById = async (id) => {
  return await User.findByPk(id, { attributes: { exclude: ["password"] } });
};

const updateUser = async ({ id, name, email, password }) => {
  console.log("User is being updated:", id);

  const user = await User.findByPk(id);
  if (!user) {
    throw new Error("User not found");
  }
  if (email && email !== user.email) {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new Error("User already exists");
    }
  }

  if (name) user.name = name;
  if (email) user.email = email;
  if (password) user.password = await bcrypt.hash(password, 12);

  await user.save();
  const updatedUser = { id: user.id, name: user.name, email: user.email };
  console.log("Got User:", user);

  return updatedUser;
};

module.exports = {
  signUpUser,
  loginUser,
  getUserByEmail,
  getUserById,
  updateUser,
};
