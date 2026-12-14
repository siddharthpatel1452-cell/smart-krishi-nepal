
require("dotenv").config();

const connectDB = require("../config/db");
const Crop = require("../models/Crop");
const {
  fetchCompleteCatalogue,
} = require("../services/ampisCatalogueService");

async function importCatalogue() {
  try {
    await connectDB();

    console.log("Fetching AMPIS crop catalogue...");

    const { crops, errors } = await fetchCompleteCatalogue();

    if (crops.length === 0) {
      throw new Error(
        "No crops were retrieved. Check AMPIS access and HTML structure."
      );
    }

    let imported = 0;
    let updated = 0;

    for (const crop of crops) {
      const result = await Crop.updateOne(
        { ampisId: crop.ampisId },
        {
          $set: {
            nameNepali: crop.nameNepali,
            category: crop.category,
            isActive: true,
          },
          $setOnInsert: {
            nameEnglish: "",
            aliases: [],
          },
        },
        { upsert: true }
      );

      if (result.upsertedCount > 0) imported++;
      else if (result.matchedCount > 0) updated++;
    }

    console.log("\nAMPIS catalogue import finished.");
    console.log("Crops retrieved:", crops.length);
    console.log("New crops:", imported);
    console.log("Updated crops:", updated);
    console.log("Category errors:", errors);

    console.log("\nCategory totals:");

    const totals = {};

    for (const crop of crops) {
      totals[crop.category] =
        (totals[crop.category] || 0) + 1;
    }

    console.table(totals);
  } catch (error) {
    console.error("Catalogue import failed:", error.message);
  } finally {
    process.exit();
  }
}

importCatalogue();
