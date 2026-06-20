const express = require("express");

const Order = require("../models/Order");
const Cart = require("../models/Cart");

const router = express.Router();

// Place Order
router.post("/place", async (req, res) => {
  try {
    const { userId } = req.body;

    const cartItems = await Cart.find({
      userId,
    }).populate("productId");

    const totalAmount = cartItems.reduce(
      (total, item) =>
        total +
        item.productId.price * item.quantity,
      0
    );

    const products = cartItems.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
    }));

    const order = new Order({
      userId,
      products,
      totalAmount,
    });

    await order.save();

    await Cart.deleteMany({ userId });

    res.status(201).json({
      message: "Order Placed Successfully",
      order,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Get Orders By User
router.get("/:userId", async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.params.userId,
    })
      .populate("userId", "name email")
      .populate("products.productId");

    res.status(200).json(orders);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;