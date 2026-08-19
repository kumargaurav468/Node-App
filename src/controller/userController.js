const { signUpUser, loginUser } = require("../service/userService");

const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const user = await signUpUser({ name, email, password });
    return res.status(201).json({ message: "SignUp Successful", user });
  } catch (error) {
    if (error.message === "User already exists") {
      return res.status(401).json({ message: "User already exists" });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const loginUserDetails = await loginUser({ email, password });
    return res
      .status(200)
      .json({ message: "Login Successful", token: loginUserDetails.token });
  } catch (error) {
    console.log(error);
    if (error.message === "Invalid Credentials") {
      return res.status(401).json({ message: "Invalid Credentials" });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getProfile = async (req, res) => {
  try {
    console.log("GET PROFILE");
    console.log("REQ.USER:", req.user);
    const user = getUserByEmail(req.user.email);
    if (user) {
      return res.status(200).json({ message: "User found", user });
    } else {
      return res.status(401).json({ message: "User not found" });
    }
  } catch (error) {
    console.error("GET PROFILE ERROR:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
module.exports = { signUp, login, getProfile };
