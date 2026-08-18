const { signUpUser, loginUser } = require("../service/userService");

const signUp = (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    const user = signUpUser({ name, email, password });
    return res.status(201).json({
      success: true,
      message: "Sign Up Successful",
    });
  } catch (error) {
    if (error.message === "User already exists") {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const login = (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    const user = loginUser({ email, password });
    return res.status(200).json({
      success: true,
      message: "Login Successful",
    });
  } catch (error) {
    if (error.message === "Invalid Credentials") {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Credentials" });
    }
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = { signUp, login };
