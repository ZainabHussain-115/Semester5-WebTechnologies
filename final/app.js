require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const requestLogger = require("./middleware/requestLogger");
const locals = require("./middleware/locals");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// Defaults, so the header can always be drawn (even on an error page)
app.locals.cartCount = 0;
app.locals.loggedIn = false;
app.locals.flash = { success: [], error: [] };

app.use(requestLogger); // first, so that it times every request
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false })); // reads HTML form data
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 },
  }),
);
app.use(flash());
app.use(locals); // needs session and flash, so it comes after them

app.use("/", require("./routes/products"));
app.use("/cart", require("./routes/cart"));
app.use("/", require("./routes/auth"));
app.use("/checkout", require("./routes/checkout"));

// Unknown URL
app.use((req, res) => {
  res
    .status(404)
    .render("404", { title: "Page not found", message: "Page not found" });
});

// Error handler: four parameters, registered last
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).render("500", { title: "Server error" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`),
    );
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  });
