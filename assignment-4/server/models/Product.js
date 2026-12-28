const mongoose = require("mongoose");

// Product Schema
const productSchema = new mongoose.Schema({
  productId: {
    type: Number,
    required: true,
    unique: true,
  },

  name: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  collection: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    required: true,
  },

  color: {
    type: String,
  },

  code: {
    type: String,
  },

  link: {
    type: String,
  },
});

// Create Product Model
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
