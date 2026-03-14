const express = require("express");
const router = express.Router();

const {
  getCartItems,
  addToCart,
  removeFromCart,
  getCartSummary
} = require("../controllers/cart.controller");

router.get("/", getCartItems);

router.post("/", addToCart);

router.delete("/:id", removeFromCart);

router.get("/summary", getCartSummary);

module.exports = router;