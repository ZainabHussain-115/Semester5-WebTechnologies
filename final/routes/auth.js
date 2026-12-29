const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

router.get("/register", (req, res) => res.render("register"));
router.get("/login", (req, res) => res.render("login"));

router.post("/register", async (req, res) => {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  if (!name || !email || password.length < 8) {
    req.flash("error", "Enter name, email and a password of at least 8 characters");
    return res.redirect("/register");
  }
  if (await User.findOne({ email })) {
    req.flash("error", "Email is already registered");
    return res.redirect("/register");
  }
  await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  req.flash("success", "Registration successful! Please login");
  res.redirect("/login");
});

router.post("/login", async (req, res, next) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const user = await User.findOne({ email });

  if (!user || !(await bcrypt.compare(String(req.body.password || ""), user.password))) {
    req.flash("error", "Invalid email or password");
    return res.redirect("/login");
  }
  const cart = req.session.cart; // keep the cart after login
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.userId = user.id;
    req.session.cart = cart;
    req.flash("success", `Welcome ${user.name}`);
    res.redirect("/");
  });
});

router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => (err ? next(err) : res.redirect("/")));
});

module.exports = router;
