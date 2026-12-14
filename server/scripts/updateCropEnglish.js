
require("dotenv").config();

const connectDB = require("../config/db");
const Crop = require("../models/Crop");
const cropEnglishMapping = require("../data/cropEnglishMapping");

async function updateCropEnglish() {
  try {
    await connectDB();

    console.log("Updating English crop names...");

    const operations = cropEnglishMapping.map((crop) => ({
      updateOne: {
        filter: { ampisId: crop.ampisId },
        update: {
          $set: {
            nameEnglish: crop.nameEnglish,
            aliases: crop.aliases || [],
          },
        },
      },
    }));

    const result = await Crop.bulkWrite(operations);

    console.log("\nEnglish mapping update completed!");
    console.log("Mappings provided:", cropEnglishMapping.length);
    console.log("Matched records:", result.matchedCount);
    console.log("Modified records:", result.modifiedCount);

    // Verify unmatched AMPIS IDs
    const unmatched = [];

    for (const crop of cropEnglishMapping) {
      const exists = await Crop.exists({ ampisId: crop.ampisId });
      if (!exists) unmatched.push(crop.ampisId);
    }

    console.log("Unmatched AMPIS IDs:", unmatched);

    // Verify crops missing English names
    const missingEnglish = await Crop.find({
      $or: [
        { nameEnglish: "" },
        { nameEnglish: { $exists: false } },
        { nameEnglish: null },
      ],
    }).select("ampisId nameNepali nameEnglish");

    console.log(
      "\nCrops missing English names:",
      missingEnglish.length
    );

    console.log(missingEnglish);

  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    process.exit();
  }
}

updateCropEnglish();
