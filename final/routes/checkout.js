const express = require("express");
const Product = require("../models/Product");
const Order = require("../models/Order");
const { Q, T, SHIPPING } = require("../config");

const router = express.Router();

// Only a logged in user can check out
router.use((req, res, next) => {
  if (req.session.userId) return next();
  req.flash("error", "Please login before checkout");
  res.redirect("/login");
});

router.get("/", (req, res) => {
  if (!req.session.cart?.length) return res.redirect("/cart");
  res.render("checkout");
});

router.post("/", async (req, res) => {
  const cart = req.session.cart || [];
  if (!cart.length) return res.redirect("/cart");

  const phone = String(req.body.phone || "").trim();
  const address = String(req.body.address || "").trim();
  if (!/^(03\d{9}|\+923\d{9})$/.test(phone) || !address) {
    req.flash("error", "Enter a valid Pakistani phone number and your address");
    return res.redirect("/checkout");
  }

  const products = await Product.find({ _id: { $in: cart.map((i) => i.productId) } });
  const lines = [];
  for (const item of cart) {
    const product = products.find((p) => p.id === item.productId);
    if (!product || item.qty > Math.min(Q, product.stock)) return res.redirect("/cart");
    lines.push({ name: product.name, price: product.price, qty: item.qty });
  }

  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const totalAmount = subtotal + (subtotal >= T ? 0 : SHIPPING);
  await Order.create({ user: req.session.userId, products: lines, totalAmount, address, phone });

  req.session.cart = [];
  req.flash("success", "Your order has been placed successfully!");
  res.redirect("/");
});

module.exports = router;
