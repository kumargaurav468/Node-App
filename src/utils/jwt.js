const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config/env");

const generateToken = (user) => {
  try {
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      JWT_SECRET,
      {
        expiresIn: JWT_EXPIRES_IN,
      },
    );

    const decoded = jwt.verify(token, JWT_SECRET);

    return token;
  } catch (error) {
    throw error;
  }
};

const verifyToken = (token) => {
  try {
    //jwt.verify(token,secret key)
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw error;
  }
};

module.exports = { generateToken, verifyToken };
