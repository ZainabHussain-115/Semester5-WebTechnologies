require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./server/config/db");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Custom Middleware: Request Logger
app.use(function (req, res, next) {
  console.log(req.method, req.url);
  next();
});
app.use("/api/products", productRoutes);
// Authentication API Routes
app.use("/api/auth", authRoutes);

// Order API Routes
app.use("/api/orders", orderRoutes);

// Test Route
app.get("/", function (req, res) {
  res.send("Osenfitters Backend is Running!");
});
// Product API Routes

// Connect Database and Start Server
connectDB().then(function () {
  app.listen(PORT, function () {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});
