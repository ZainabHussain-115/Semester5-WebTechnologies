const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.render("index", { products });
});

router.get("/products/:id", async (req, res) => {
  const { id } = req.params;
  // Check the format first, so a bad ID never causes a Mongoose CastError
  const product = mongoose.isObjectIdOrHexString(id) ? await Product.findById(id) : null;

  if (!product) {
    return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
  }
  res.render("product", { product });
});

// Express 5 sends errors from async routes to the error handler by itself
module.exports = router;
