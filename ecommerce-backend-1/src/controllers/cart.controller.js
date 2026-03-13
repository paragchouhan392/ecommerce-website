const CartItem = require("../models/cart.model");

exports.getCartItems = async (req, res) => {
  try {

    const cartItems = await CartItem.find().populate("productId");

    res.json(cartItems);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.addToCart = async (req, res) => {
  try {

    const { productId } = req.body;

    let item = await CartItem.findOne({ productId });

    if (item) {
      item.quantity += 1;
      await item.save();
    } else {
      item = await CartItem.create({ productId });
    }

    res.json(item);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.removeFromCart = async (req, res) => {
  try {

    const { id } = req.params;

    await CartItem.findByIdAndDelete(id);

    res.json({ message: "Item removed" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get cart items with total price
exports.getCartSummary = async (req, res) => {
  try {

    // fetch cart items and populate product

    const cartItems = await CartItem.find().populate("productId");

    let totalPrice = 0;

    cartItems.forEach(item => {

      const price = item.productId.priceCents;

      totalPrice += price * item.quantity;

    });

    res.status(200).json({
      cartItems,
      totalPrice
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};