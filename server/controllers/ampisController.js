
const MarketPrice = require("../models/MarketPrice");
const Crop = require("../models/Crop");

const {
  fetchAmpisPrices,
  fetchAmpisCropOptions,
} = require("../services/ampisService");

const markets = [
  { id: "6", name: "Dharan", district: "Sunsari", province: "Koshi" },
  { id: "5", name: "Birtamod", district: "Jhapa", province: "Koshi" },
  { id: "7", name: "Dhalkebar", district: "Dhanusha", province: "Madhesh" },
  { id: "8", name: "Kamalamai", district: "Sindhuli", province: "Bagmati" },
  { id: "9", name: "Kawasoti", district: "Nawalpur", province: "Gandaki" },
  { id: "10", name: "Pokhara", district: "Kaski", province: "Gandaki" },
  { id: "11", name: "Butwal", district: "Rupandehi", province: "Lumbini" },
  { id: "12", name: "Kohalpur", district: "Banke", province: "Lumbini" },
  { id: "13", name: "Birendranagar", district: "Surkhet", province: "Karnali" },
  { id: "14", name: "Attariya", district: "Kailali", province: "Sudurpashchim" },
  { id: "15", name: "Lalbandi", district: "Sarlahi", province: "Madhesh" },
  { id: "23", name: "Kalimati", district: "Kathmandu", province: "Bagmati" },
];

const categoryIds = {
  Vegetables: "2",
  Fruits: "3",
  Spices: "4",
  "Leafy Vegetables": "5",
  Mushrooms: "6",
  Tubers: "7",
  Pulses: "8",
  Fish: "9",
  Meat: "371",
  Dairy: "372",
  Other: "373",
};

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

let isAmpisImportRunning = false;

const normalizeName = (name) =>
  String(name || "")
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ");

const importAmpisPrices = async (req, res) => {
  if (isAmpisImportRunning) {
    return res.status(409).json({
      success: false,
      message: "An AMPIS import is already running.",
    });
  }

  isAmpisImportRunning = true;

  try {
    const requestedLimit = Number(req.query.cropLimit) || 2;
    const cropLimit = Math.min(
      Math.max(Math.floor(requestedLimit), 1),
      5
    );

    const categories = await Crop.distinct("category", {
      isActive: true,
    });

    const importCategories = [];

    for (const categoryName of categories) {
      const categoryId = categoryIds[categoryName];

      if (!categoryId) continue;

      const crops = await Crop.find({
        category: categoryName,
        isActive: true,
      })
        .select("nameNepali nameEnglish")
        .sort({ nameNepali: 1 });

      // AMPIS comparison dropdown is the source of actual IDs.
      const ampOptions = await fetchAmpisCropOptions(categoryId);

      const optionByName = new Map();

      for (const option of ampOptions) {
        const key = normalizeName(option.name);

        if (key && option.id) {
          optionByName.set(key, option);
        }
      }

      const matchedCrops = [];

      for (const crop of crops) {
        const option = optionByName.get(
          normalizeName(crop.nameNepali)
        );

        // Never guess an AMPIS ID from the local catalogue.
        if (!option) continue;

        matchedCrops.push({
          id: option.id,
          name: option.name,
          localName: crop.nameNepali,
        });
      }

      if (matchedCrops.length > 0) {
        importCategories.push({
          id: categoryId,
          name: categoryName,
          crops: matchedCrops,
        });
      }
    }

    const selectedCategories = [];
    let remainingCrops = cropLimit;

    for (const category of importCategories) {
      if (remainingCrops <= 0) break;

      const selectedCrops = category.crops.slice(
        0,
        remainingCrops
      );

      if (selectedCrops.length > 0) {
        selectedCategories.push({
          ...category,
          selectedCrops,
        });

        remainingCrops -= selectedCrops.length;
      }
    }

    let requestsAttempted = 0;
    let fetched = 0;
    let newlyImported = 0;
    let updated = 0;
    let skippedMismatches = 0;

    const errors = [];
    const cropSummary = [];

    for (const category of selectedCategories) {
      cropSummary.push({
        category: category.name,
        selectedCrops: category.selectedCrops,
      });

      for (const crop of category.selectedCrops) {
        for (const market of markets) {
          requestsAttempted++;

          try {
            const prices = await fetchAmpisPrices({
              marketId: market.id,
              categoryId: category.id,
              cropId: crop.id,
            });

            if (!Array.isArray(prices)) {
              throw new Error("Invalid AMPIS price response.");
            }

            for (const item of prices) {
              // Confirm the returned commodity matches the requested one.
              if (
                normalizeName(item.cropName) !==
                normalizeName(crop.name)
              ) {
                skippedMismatches++;
                continue;
              }

              fetched++;

              // Use the actual returned commodity name.
              // Different crops cannot overwrite each other.
              const externalId = [
                item.marketId || market.id,
                item.categoryId || category.id,
                normalizeName(item.cropName),
                normalizeName(item.month),
                normalizeName(item.day),
              ].join("|");

              const result = await MarketPrice.updateOne(
                {
                  source: "AMPIS",
                  externalId,
                },
                {
                  $set: {
                    cropName: item.cropName,
                    category: category.name,
                    marketName: item.marketName,
                    district: market.district,
                    province: market.province,
                    minimumPrice: item.minimumPrice,
                    maximumPrice: item.maximumPrice,
                    averagePrice: item.averagePrice,
                    unit: item.unit,
                    priceDate: null,
                    officialDateNepali: `${item.month} ${item.day}`,
                    source: "AMPIS",
                    sourceUrl: item.sourceUrl,
                    isVerified: false,
                  },
                },
                { upsert: true }
              );

              if (result.upsertedCount > 0) {
                newlyImported++;
              } else if (result.matchedCount > 0) {
                updated++;
              }
            }
          } catch (error) {
            errors.push({
              category: category.name,
              crop: crop.name,
              market: market.name,
              message: error.message,
            });
          }

          await delay(1000);
        }
      }
    }

    return res.status(200).json({
      success: true,
      message: "AMPIS market price import completed.",
      cropLimit,
      categories: cropSummary,
      marketsChecked: markets.length,
      requestsAttempted,
      fetched,
      newlyImported,
      updated,
      skippedMismatches,
      errorCount: errors.length,
      errors,
    });
  } catch (error) {
    console.error("AMPIS import error:", error);

    return res.status(500).json({
      success: false,
      message: "AMPIS market import failed.",
      error: error.message,
    });
  } finally {
    isAmpisImportRunning = false;
  }
};

module.exports = { importAmpisPrices };
