const Coupon = require("../models/coupon.model");
const CartItem = require("../models/cart.model");

exports.applyCoupon = async (req, res) => {
  try {

    const { code } = req.body;

    const coupon = await Coupon.findOne({ code });

    if (!coupon) {
      return res.status(404).json({
        message: "Invalid coupon"
      });
    }

    const cartItems = await CartItem.find().populate("productId");

    let cartTotal = 0;

    cartItems.forEach(item => {
      if (!item.productId) return;
      cartTotal += item.productId.priceCents * item.quantity;
    });

    if (cartTotal < coupon.minOrderValue) {
      return res.status(400).json({
        message: "Minimum order value not met"
      });
    }

    let discount = 0;

    if (coupon.discountType === "percentage") {
      discount = cartTotal * (coupon.discountValue / 100);
    }

    if (coupon.discountType === "fixed") {
      discount = coupon.discountValue;
    }

    const finalPrice = cartTotal - discount;

    res.json({
      cartTotal,
      discount,
      finalPrice
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};