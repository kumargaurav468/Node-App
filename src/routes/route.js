const express = require("express");
const { signUp, login, getProfile } = require("../controller/userController");
const { userMiddleware } = require("../middleware/userMiddleware");
const router = express.Router();

router.post("/signup", signUp);
router.post("/login", login);
// router.get("/getProfile", userMiddleware, getProfile);

module.exports = router;
