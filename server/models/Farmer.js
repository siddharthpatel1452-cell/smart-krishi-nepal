
const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    province: {
      type: String,
      required: true,
      trim: true,
    },
    district: {
      type: String,
      default: "",
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    farmSize: {
      type: Number,
      default: null,
      min: 0,
    },
    landUnit: {
      type: String,
      enum: ["Ropani", "Bigha", "Kattha", "Dhur", "Acre", "Hectare", ""],
      default: "",
    },
    mainCrops: {
      type: [String],
      default: [],
    },
    farmingExperience: {
      type: Number,
      default: null,
      min: 0,
    },

    // Farmer profile photo
    profilePhoto: {
      type: String,
      default: "",
    },
    profilePhotoPublicId: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Farmer", farmerSchema);
