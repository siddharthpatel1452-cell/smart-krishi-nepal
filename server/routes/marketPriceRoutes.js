
const express = require("express");
const router = express.Router();

const {
  getMarketPrices,
  getCropPriceComparison,
  createMarketPrice,
} = require("../controllers/marketPriceController");

// Create a market price
router.post("/", createMarketPrice);

// Get all prices with filters
router.get("/", getMarketPrices);

// Compare crop prices
router.get("/compare/:cropName", getCropPriceComparison);

module.exports = router;
