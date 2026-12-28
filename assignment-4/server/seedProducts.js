require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

// Products from Assignment 3
const products = [
  {
    id: 1,
    name: "Short Cake",
    price: 7900,
    collection: "PICNIC CLUB",
    image: "../public/images/picnicclub/shortcake.webp",
    color: "#ec8bcb",
    code: "PC-SC-001",
    link: "shortcake.html?id=1",
  },
  {
    id: 2,
    name: "Mochi",
    price: 10350,
    collection: "PICNIC CLUB",
    image: "../public/images/picnicclub/mochi.webp",
    color: "#8ef690",
    code: "PC-MO-002",
    link: "shortcake.html?id=2",
  },
  {
    id: 3,
    name: "Picnic",
    price: 10350,
    collection: "PICNIC CLUB",
    image: "../public/images/picnicclub/picnic.webp",
    color: "#000000",
    code: "PC-PI-003",
    link: "shortcake.html?id=3",
  },
  {
    id: 4,
    name: "Cloudy",
    price: 10350,
    collection: "PICNIC CLUB",
    image: "../public/images/picnicclub/cloudy.webp",
    color: "#5629f8",
    code: "PC-CL-004",
    link: "shortcake.html?id=4",
  },
  {
    id: 5,
    name: "Sea Foam",
    price: 10350,
    collection: "PICNIC CLUB",
    image: "../public/images/picnicclub/seafoam.webp",
    color: "#ffffff",
    code: "PC-SF-005",
    link: "shortcake.html?id=5",
  },
  {
    id: 6,
    name: "Ocean Soda",
    price: 10350,
    collection: "PICNIC CLUB",
    image: "../public/images/picnicclub/oceansoda.webp",
    color: "#6cf471",
    code: "PC-OS-006",
    link: "shortcake.html?id=6",
  },
  {
    id: 7,
    name: "Seasalt Caramel",
    price: 6450,
    collection: "PICNIC CLUB",
    image: "../public/images/picnicclub/seasaltcaramel.webp",
    color: "#8B4513",
    code: "PC-SC-007",
    link: "shortcake.html?id=7",
  },
  {
    id: 8,
    name: "Sand Castle",
    price: 6400,
    collection: "PICNIC CLUB",
    image: "../public/images/picnicclub/sandcastle.webp",
    color: "#E3FF00",
    code: "PC-SA-008",
    link: "shortcake.html?id=8",
  },
];

// Insert products into MongoDB
const seedProducts = async () => {
  try {
    await connectDB();

    for (const product of products) {
      await Product.updateOne(
        { productId: product.id },
        {
          $set: {
            productId: product.id,
            name: product.name,
            price: product.price,
            collection: product.collection,
            image: product.image,
            color: product.color,
            code: product.code,
            link: product.link,
          },
        },
        { upsert: true },
      );
    }

    console.log("All 8 products inserted successfully!");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

seedProducts();
