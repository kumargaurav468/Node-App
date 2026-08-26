const { DataTypes } = require("sequelize");
const connectDB = require("../config/db");

// const users = [];

// const findUserByEmail = (email) => {
//   try {
//     return users.find((user) => {
//       return user.email === email;
//     });
//   } catch (error) {
//     throw error;
//   }
// };

// const createUser = ({ name, email, password }) => {
//   try {
//     const user = {
//       id: users.length + 1,
//       name,
//       email,
//       password,
//     };
//     users.push(user);
//     return user;
//   } catch (error) {
//     throw error;
//   }
// };

const User = connectDB.define("User", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = User;
