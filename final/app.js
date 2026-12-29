require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// Defaults, so the header can always be drawn (even on an error page)
app.locals.cartCount = 0;
app.locals.flash = { success: [], error: [] };

app.use(express.static(path.join(__dirname, "public")));

app.use("/", require("./routes/products"));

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
