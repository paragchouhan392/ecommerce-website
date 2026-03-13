const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  rating: {
    stars: Number,
    count: Number
  },

  priceCents: {
    type: Number,
    required: true
  },

  keywords: [String]
});

const productModel = mongoose.model("Product", productSchema);

module.exports = productModel;