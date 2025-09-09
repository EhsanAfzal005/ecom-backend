const bcrypt = require("bcryptjs");
const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const { generateTokens } = require("../utils/generateTokens");

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  if (user) {
    const tokens = generateTokens(user._id);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      ...tokens,
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (user && (await bcrypt.compare(password, user.password))) {
    const tokens = generateTokens(user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      ...tokens,
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

const refreshToken = asyncHandler(async (req, res) => {
  res.json({ message: "Refresh token endpoint (implement later)" });
});


const logout = asyncHandler(async (req, res) => {
  res.json({ message: "Logged out" });
});


const getProfile = asyncHandler(async (req, res) => {
  res.json(req.user);
});

module.exports = {
  register,
  login,
  refreshToken,
  logout,
  getProfile,
};
