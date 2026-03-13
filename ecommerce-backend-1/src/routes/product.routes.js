const express = require('express');
const {getAllProducts} = require("../controllers/products.controller");

const router = express.Router();


// get all products
router.get("/", getAllProducts);

module.exports = router;