
require("dotenv").config();

const fs = require("fs");
const path = require("path");
const connectDB = require("../config/db");
const Crop = require("../models/Crop");

async function showCrops() {
  try {
    await connectDB();

    const crops = await Crop.find({})
      .select("ampisId nameNepali category")
      .sort({ category: 1, nameNepali: 1 })
      .lean();

    const outputPath = path.join(__dirname, "crops.json");

    fs.writeFileSync(
      outputPath,
      JSON.stringify(crops, null, 2),
      "utf8"
    );

    console.log(`Successfully exported ${crops.length} crops.`);
    console.log(`File saved: ${outputPath}`);
  } catch (error) {
    console.error("Export failed:", error.message);
  } finally {
    process.exit();
  }
}

showCrops();
