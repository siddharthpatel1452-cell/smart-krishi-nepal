
const mongoose = require("mongoose");

const marketPriceSchema = new mongoose.Schema(
  {
    cropName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
  "Vegetables",
  "Tubers",
  "Pulses",
  "Leafy Vegetables",
  "Mushrooms",
  "Fruits",
  "Spices",
  "Fish",
  "Meat",
  "Dairy",
  "Other",
],
    },
    marketName: {
      type: String,
      required: true,
      trim: true,
    },
    district: {
      type: String,
      default: "",
    },
    province: {
      type: String,
      default: "",
    },
    minimumPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    maximumPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    averagePrice: {
      type: Number,
      required: true,
      min: 0,
    },
    unit: {
      type: String,
      default: "kg",
    },
    priceDate: {
      type: Date,
      default: null,
    },
    officialDateNepali: {
      type: String,
      default: "",
    },
    source: {
      type: String,
      default: "Manual entry",
    },
    sourceUrl: {
      type: String,
      default: "",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    externalId: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

marketPriceSchema.index(
  { source: 1, externalId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      externalId: { $type: "string", $gt: "" },
    },
  }
);

module.exports = mongoose.model("MarketPrice", marketPriceSchema);
