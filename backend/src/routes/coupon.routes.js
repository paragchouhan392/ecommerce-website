const express = require("express");
const router = express.Router();

const { applyCoupon } = require("../controllers/coupon.controller");

router.post("/apply", applyCoupon);

module.exports = router;