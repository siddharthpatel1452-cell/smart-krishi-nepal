
const Crop = require("../models/Crop");

const getCrops = async (req, res) => {
  try {
    const { search, category } = req.query;

    const filter = { isActive: true };

    if (category && category !== "All") {
      filter.category = category;
    }

    if (search && search.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );

      filter.$or = [
        { nameNepali: searchRegex },
        { nameEnglish: searchRegex },
        { aliases: searchRegex },
      ];
    }

    const crops = await Crop.find(filter)
      .sort({ category: 1, nameNepali: 1 })
      .limit(200)
      .lean();

    res.status(200).json({
      success: true,
      count: crops.length,
      crops,
    });
  } catch (error) {
    console.error("Get crops error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve crop catalogue.",
    });
  }
};

module.exports = { getCrops };
