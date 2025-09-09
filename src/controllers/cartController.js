const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Product = require('../models/Product');

exports.getCart = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart.product');
  res.json(user.cart);
});

exports.addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const user = await User.findById(req.user._id);
  const existing = user.cart.find(i => i.product.toString() === productId);
  if (existing) {
    existing.quantity += Number(quantity);
  } else {
    user.cart.push({ product: productId, quantity: Number(quantity) });
  }
  await user.save();
  await user.populate('cart.product');
  res.json(user.cart);
});

exports.updateCartItem = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  if (quantity <= 0) {
    res.status(400);
    throw new Error('Quantity must be > 0');
  }
  const user = await User.findById(req.user._id);
  const item = user.cart.find(i => i.product.toString() === productId);
  if (!item) {
    res.status(404);
    throw new Error('Item not in cart');
  }
  item.quantity = Number(quantity);
  await user.save();
  await user.populate('cart.product');
  res.json(user.cart);
});

exports.removeFromCart = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const user = await User.findById(req.user._id);
  user.cart = user.cart.filter(i => i.product.toString() !== productId);
  await user.save();
  await user.populate('cart.product');
  res.json(user.cart);
});
