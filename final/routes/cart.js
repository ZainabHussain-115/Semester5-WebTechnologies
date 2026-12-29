const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q } = require("../config");

const router = express.Router();

// Go back to the page the form was on
const goBack = (req, res) => res.redirect(req.get("Referrer") || "/");
const findProduct = (id) => (mongoose.isObjectIdOrHexString(id) ? Product.findById(id) : null);

router.post("/add/:id", async (req, res) => {
  const product = await findProduct(req.params.id);
  if (!product) {
    return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
  }

  const qty = Number(req.body?.quantity ?? 1); // the cards send no quantity
  const cart = req.session.cart || [];
  const existing = cart.find((item) => item.productId === product.id);
  const newQty = (existing ? existing.qty : 0) + qty;
  const limit = Math.min(Q, product.stock);

  if (!Number.isInteger(qty) || qty < 1) {
    req.flash("error", "Please choose a valid quantity");
  } else if (product.stock < 1) {
    req.flash("error", `${product.name} is out of stock`);
  } else if (newQty > limit) {
    req.flash("error", `You can have at most ${limit} of ${product.name} in your cart`);
  } else {
    if (existing) existing.qty = newQty;
    else cart.push({ productId: product.id, qty });
    req.session.cart = cart;
    req.flash("success", `${product.name} added to cart`);
  }
  goBack(req, res); // post/redirect/get
});











module.exports = router;
