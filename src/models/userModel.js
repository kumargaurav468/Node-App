const users = [];

const findUserByEmail = (email) => {
  return users.find((user) => {
    return user.email === email;
  });
};

const createUser = ({ name, email, password }) => {
  const user = {
    id: users.length + 1,
    name,
    email,
    password,
  };
  users.push(user);
  return user;
};

module.exports = { users, findUserByEmail, createUser };
