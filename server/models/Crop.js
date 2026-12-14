
const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema(
  {
    ampisId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    nameNepali: {
      type: String,
      required: true,
      trim: true,
    },
    nameEnglish: {
      type: String,
      default: "",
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
    aliases: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

cropSchema.index({
  nameNepali: "text",
  nameEnglish: "text",
  aliases: "text",
});

module.exports = mongoose.model("Crop", cropSchema);
