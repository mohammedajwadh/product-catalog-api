const express = require("express");
require('dotenv').config();
const mongoose = require('mongoose');
const products = require("./data/products");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/productDB';

app.use(express.static("public"));

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

app.get("/products/instock", (req, res) => {
  const instock = products.filter(p => p.inStock === true);
  res.json(instock);
});

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });