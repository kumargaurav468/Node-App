const users = [];

const findUserByEmail = (email) => {
  try {
    return users.find((user) => {
      return user.email === email;
    });
  } catch (error) {
    throw error;
  }
};

const createUser = ({ name, email, password }) => {
  try {
    const user = {
      id: users.length + 1,
      name,
      email,
      password,
    };
    users.push(user);
    return user;
  } catch (error) {
    throw error;
  }
};

module.exports = { users, findUserByEmail, createUser };
