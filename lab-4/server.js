const express = require("express");
const cors = require("cors");
const app = express();

const PORT = 5000;
app.use(cors());
const products = [
  { id: 1, name: "Shoes", price: 3500 },
  { id: 2, name: "Shirt", price: 2500 },
  { id: 3, name: "Bottom", price: 1500 },
  { id: 4, name: "Scarf", price: 900 },
  { id: 5, name: "Accessories", price: 1000 },
];

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
