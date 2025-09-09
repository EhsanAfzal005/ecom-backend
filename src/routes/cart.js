const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { addToCart, getCart, removeFromCart } = require("../controllers/cartController");

router.use(protect);

// Cart routes
router.post("/add", addToCart);
router.get("/", getCart);
router.post("/remove", removeFromCart);

module.exports = router;
