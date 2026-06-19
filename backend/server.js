const express = require("express");
const cors = require("cors");
const products = require("./data/products");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "ShopEase API is running" });
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find((item) => item.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

app.post("/api/orders", (req, res) => {
  const { name, email, address, items } = req.body;

  if (!name || !email || !address || !items?.length) {
    return res.status(400).json({ message: "Please fill in all order details." });
  }

  res.json({
    success: true,
    orderId: Date.now(),
    message: "Order placed successfully!",
  });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
