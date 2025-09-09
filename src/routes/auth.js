const express = require("express");
const router = express.Router();
const {
  register,
  login,
  refreshToken,
  logout,
  getProfile,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// Public routes
router.post("/register", register);
router.post("/login", login);
router.post("/refresh-token", refreshToken);
router.post("/logout", logout);

// Private routes
router.get("/me", protect, getProfile);

module.exports = router;
