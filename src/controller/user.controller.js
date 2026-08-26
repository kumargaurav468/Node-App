const {
  signUpUser,
  loginUser,
  getUserByEmail,
  getUserById,
  updateUser,
} = require("../service/user.service");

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
    const user = await getUserByEmail(req.user.email);
    if (user) {
      return res.status(200).json({ message: "User found", user });
    } else {
      return res.status(401).json({ message: "User not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getProfileById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    return res.status(200).json({
      message: "User found",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateUserDetails = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    console.log("Starting updating user", name, email, password);

    const user = await updateUser({ id: req.user.id, name, email, password });
    console.log("Updated User from controller", user);

    return res.status(200).json({ message: "Updated User", user });
  } catch (error) {
    console.log("Error in updating user", error);

    if (error.message === "User not found") {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (error.message === "User already exists") {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  signUp,
  login,
  getProfile,
  getProfileById,
  updateUserDetails,
};
