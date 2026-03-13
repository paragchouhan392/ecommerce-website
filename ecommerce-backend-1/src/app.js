const express = require('express');
const productRoutes = require('./routes/product.routes');
const cartRoutes = require('./routes/cart.routes');
const couponRoutes = require("./routes/coupon.routes");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.use("/api/products", productRoutes);
app.use("/api/cart-items", cartRoutes);
app.use("/api/coupons", couponRoutes);

module.exports = app;