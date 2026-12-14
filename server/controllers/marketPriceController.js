
const MarketPrice = require("../models/MarketPrice");

// Get all market prices with optional filters
const getMarketPrices = async (req, res) => {
  try {
    const { search, category, district, province } = req.query;

    const filter = {};

    if (search) {
      filter.cropName = {
        $regex: search,
        $options: "i",
      };
    }

    if (category && category !== "All") {
      filter.category = category;
    }

    if (district) {
      filter.district = {
        $regex: district,
        $options: "i",
      };
    }

    if (province) {
      filter.province = province;
    }

    const prices = await MarketPrice.find(filter)
      .sort({ priceDate: -1 })
      .limit(100);

    res.status(200).json({
      success: true,
      count: prices.length,
      prices,
    });
  } catch (error) {
    console.error("Market Prices Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve market prices.",
    });
  }
};

// Get one crop's prices across markets
const getCropPriceComparison = async (req, res) => {
  try {
    const { cropName } = req.params;

    const prices = await MarketPrice.find({
      cropName: {
        $regex: `^${cropName}$`,
        $options: "i",
      },
    }).sort({ priceDate: -1 });

    res.status(200).json({
      success: true,
      count: prices.length,
      prices,
    });
  } catch (error) {
    console.error("Price Comparison Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to compare crop prices.",
    });
  }
};

// Create a new market price record
const createMarketPrice = async (req, res) => {
  try {
    const {
      cropName,
      category,
      marketName,
      district,
      province,
      minimumPrice,
      maximumPrice,
      averagePrice,
      unit,
      priceDate,
    } = req.body;

    if (
      !cropName ||
      !category ||
      !marketName ||
      !district ||
      !province ||
      minimumPrice === undefined ||
      maximumPrice === undefined ||
      averagePrice === undefined ||
      !priceDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required market price details.",
      });
    }

    const min = Number(minimumPrice);
    const max = Number(maximumPrice);
    const avg = Number(averagePrice);
    const date = new Date(priceDate);

    if (
      !Number.isFinite(min) ||
      !Number.isFinite(max) ||
      !Number.isFinite(avg) ||
      min < 0 ||
      max < min ||
      avg < min ||
      avg > max ||
      Number.isNaN(date.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid prices and date.",
      });
    }

    const newPrice = await MarketPrice.create({
      cropName,
      category,
      marketName,
      district,
      province,
      minimumPrice: min,
      maximumPrice: max,
      averagePrice: avg,
      unit: unit || "kg",
      priceDate: date,
      source: "Manual test entry",
      isVerified: false,
    });

    res.status(201).json({
      success: true,
      message: "Market price record created successfully.",
      price: newPrice,
    });
  } catch (error) {
    console.error("Create Market Price Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to create market price record.",
    });
  }
};


module.exports = {
  getMarketPrices,
  getCropPriceComparison,
  createMarketPrice,
};
