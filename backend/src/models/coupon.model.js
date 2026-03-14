const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true
  },

  discountType: {
    type: String,
    enum: ["percentage", "fixed"],
    required: true
  },

  discountValue: {
    type: Number,
    required: true
  },

  minOrderValue: {
    type: Number,
    default: 0
  },

  expiryDate: {
    type: Date
  }
});

const Coupon =
  mongoose.models.Coupon || mongoose.model("Coupon", couponSchema);

module.exports = Coupon;