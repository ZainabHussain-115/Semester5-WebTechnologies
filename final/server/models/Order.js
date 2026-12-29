const mongoose = require("mongoose");

// Order Schema
const orderSchema = new mongoose.Schema(
  {
    // User who placed the order
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Products included in the order
    products: [
      {
        productId: {
          type: Number,
          required: true,
        },

        name: {
          type: String,
          required: true,
        },

        price: {
          type: Number,
          required: true,
        },

        quantity: {
          type: Number,
          required: true,
        },
      },
    ],

    // Total order amount
    totalAmount: {
      type: Number,
      required: true,
    },

    // Delivery information
    address: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Create Order Model
const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
