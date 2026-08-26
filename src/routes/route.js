const express = require("express");
const {
  signUp,
  login,
  getProfile,
  getProfileById,
  updateUserDetails,
} = require("../controller/user.controller");
const {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
} = require("../controller/post.controller");
const { userMiddleware } = require("../middleware/userMiddleware");
const router = express.Router();

router.post("/signup", signUp);
router.post("/login", login);
router.get("/getProfile", userMiddleware, getProfile);
router.get("/getProfile/:id", userMiddleware, getProfileById);
router.put("/updateProfile", userMiddleware, updateUserDetails);

router.post("/createPost", userMiddleware, createPost);
router.get("/getAllPosts", userMiddleware, getAllPosts);
router.get("/getPostById/:id", userMiddleware, getPostById);
router.put("/updatePost/:id", userMiddleware, updatePost);
router.delete("/deletePost/:id", userMiddleware, deletePost);

module.exports = router;
