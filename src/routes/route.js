const express = require("express");
const {
  signUp,
  login,
  getProfile,
  getProfileById,
  updateUserDetails,
} = require("../controller/userController");
const { userMiddleware } = require("../middleware/userMiddleware");
const router = express.Router();

router.post("/signup", signUp);
router.post("/login", login);
router.get("/getProfile", userMiddleware, getProfile);
router.get("/getProfile/:id", userMiddleware, getProfileById);
router.put("/updateProfile", userMiddleware, updateUserDetails);

module.exports = router;
