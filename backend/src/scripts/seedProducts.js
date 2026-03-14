require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../db/db");
const Product = require("../models/product.model");
const products = require("../../data/products.json");

const seedProducts = async () => {
  try {
    // connect to database
    await connectDB();

    // remove old products (optional)
    await Product.deleteMany();

    // insert new products
    await Product.insertMany(products);

    console.log("✅ Products seeded successfully");

    process.exit(0);

  } catch (error) {
    console.error("❌ Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();