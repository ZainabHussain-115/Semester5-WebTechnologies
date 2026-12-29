const express = require("express");
const router = express.Router();

const Order = require("../server/models/Order");
const Product = require("../server/models/Product");
const authMiddleware = require("../server/middleware/authMiddleware");

// POST: Place New Order
router.post("/", authMiddleware, async function (req, res) {
  try {
    const { products, address, phone } = req.body;

    // Check required fields
    if (
      !products ||
      !Array.isArray(products) ||
      products.length === 0 ||
      !address ||
      !phone
    ) {
      return res.status(400).json({
        message: "Please provide products, address and phone.",
      });
    }

    let totalAmount = 0;
    const orderProducts = [];

    // Verify products and calculate total
    for (const item of products) {
      const product = await Product.findOne({
        productId: item.productId,
      });

      if (!product) {
        return res.status(404).json({
          message: `Product ${item.productId} not found.`,
        });
      }

      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        return res.status(400).json({
          message: "Invalid product quantity.",
        });
      }

      orderProducts.push({
        productId: product.productId,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });

      totalAmount += product.price * item.quantity;
    }

    // Create new order
    const newOrder = new Order({
      user: req.user.userId,
      products: orderProducts,
      totalAmount: totalAmount,
      address: address,
      phone: phone,
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully!",
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Order placement failed",
      error: error.message,
    });
  }
});

module.exports = router;
