const express = require("express");
console.log("Cart Routes Loaded");

const Cart = require("../models/Cart");

const router = express.Router();

// Add Product To Cart
router.post("/add", async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    const cartItem = new Cart({
      userId,
      productId,
      quantity,
    });

    await cartItem.save();

    res.status(201).json({
      message: "Product Added To Cart",
      cartItem,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Test Route
router.get("/test", (req, res) => {
  res.send("Cart Route Working");
});

// Get All Cart Items
router.get("/", async (req, res) => {
  try {
    const cartItems = await Cart.find()
      .populate("userId", "name email")
      .populate("productId");

    res.status(200).json(cartItems);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Get Cart By User ID
router.get("/:userId", async (req, res) => {
  try {
    const cartItems = await Cart.find({
      userId: req.params.userId,
    })
      .populate("userId", "name email")
      .populate("productId");

    res.status(200).json(cartItems);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Remove Item From Cart
router.delete("/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Item Removed From Cart",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;