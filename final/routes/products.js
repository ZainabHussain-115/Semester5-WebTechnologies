const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.render("index", { products });
});

// Products of one collection
router.get("/collections/:slug", async (req, res) => {
  const names = {
    "picnic-club": "Picnic Club",
    juniors: "Juniors",
    essentials: "Essentials",
    summer: "Endless Summer",
    "bari-eid": "Bari Eid",
    "choti-eid": "Choti Eid",
  };
  const name = names[req.params.slug];
  if (!name) {
    return res
      .status(404)
      .render("404", { title: "Page not found", message: "Page not found" });
  }
  const products = await Product.find({ category: name });
  res.render("collection", { name, products });
});

router.get("/products/:id", async (req, res) => {
  const { id } = req.params;
  // Check the format first, so a bad ID never causes a Mongoose CastError
  const product = mongoose.isObjectIdOrHexString(id)
    ? await Product.findById(id)
    : null;

  if (!product) {
    return res
      .status(404)
      .render("404", {
        title: "Product not found",
        message: "Product not found",
      });
  }
  res.render("product", { product });
});

// Express 5 sends errors from async routes to the error handler by itself
module.exports = router;
