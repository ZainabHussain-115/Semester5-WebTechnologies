const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q, T, SHIPPING } = require("../config");

const router = express.Router();

// Go back to the page the form was on
const goBack = (req, res) => res.redirect(req.get("Referrer") || "/");
const findProduct = (id) =>
  mongoose.isObjectIdOrHexString(id) ? Product.findById(id) : null;

router.post("/add/:id", async (req, res) => {
  const product = await findProduct(req.params.id);
  if (!product) {
    return res
      .status(404)
      .render("404", {
        title: "Product not found",
        message: "Product not found",
      });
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
    req.flash(
      "error",
      `You can have at most ${limit} of ${product.name} in your cart`,
    );
  } else {
    if (existing) existing.qty = newQty;
    else cart.push({ productId: product.id, qty });
    req.session.cart = cart;
    req.flash("success", `${product.name} added to cart`);
  }
  goBack(req, res); // post/redirect/get
});

router.get("/", async (req, res) => {
  const cart = req.session.cart || [];
  const ids = cart.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: ids } }); // one query

  let lines = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null; // deleted from the database
      // Stock may have dropped since the item was added
      const qty = Math.min(item.qty, Q, product.stock);
      return { product, qty, total: product.price * qty };
    })
    .filter(Boolean);

  lines = lines.filter((line) => line.qty > 0);

  req.session.cart = lines.map((line) => ({
    productId: line.product.id,
    qty: line.qty,
  }));
  res.locals.cartCount = lines.reduce((sum, line) => sum + line.qty, 0);

  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const shipping = subtotal >= T ? 0 : SHIPPING;

  res.render("cart", {
    lines,
    subtotal,
    shipping,
    total: subtotal + shipping,
    needed: T - subtotal,
    Q,
  });
});

module.exports = router;
