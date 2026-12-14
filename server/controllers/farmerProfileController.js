
const Farmer = require("../models/Farmer");

// Get logged-in farmer profile
const getFarmerProfile = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.farmerId).select("-password");

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found.",
      });
    }

    res.status(200).json({
      success: true,
      farmer,
    });
  } catch (error) {
    console.error("Get Profile Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch farmer profile.",
    });
  }
};

// Update logged-in farmer profile
const updateFarmerProfile = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      province,
      district,
      farmSize,
      landUnit,
      mainCrops,
      farmingExperience,
    } = req.body;

    const updates = {};

    if (typeof fullName === "string") {
      if (!fullName.trim()) {
        return res.status(400).json({
          success: false,
          message: "Full name cannot be empty.",
        });
      }
      updates.fullName = fullName.trim();
    }

    if (typeof phone === "string") {
      updates.phone = phone.trim();
    }

    if (typeof province === "string") {
      updates.province = province.trim();
    }

    if (typeof district === "string") {
      updates.district = district.trim();
    }

    if (farmSize !== undefined) {
      if (
        farmSize !== null &&
        (farmSize === "" || !Number.isFinite(Number(farmSize)) || Number(farmSize) < 0)
      ) {
        return res.status(400).json({
          success: false,
          message: "Enter a valid farm size.",
        });
      }

      updates.farmSize =
        farmSize === null || farmSize === "" ? null : Number(farmSize);
    }

    if (landUnit !== undefined) {
      const allowedUnits = [
        "",
        "Ropani",
        "Bigha",
        "Kattha",
        "Dhur",
        "Acre",
        "Hectare",
      ];

      if (!allowedUnits.includes(landUnit)) {
        return res.status(400).json({
          success: false,
          message: "Invalid land unit.",
        });
      }

      updates.landUnit = landUnit;
    }

    if (mainCrops !== undefined) {
      if (
        !Array.isArray(mainCrops) ||
        !mainCrops.every((crop) => typeof crop === "string")
      ) {
        return res.status(400).json({
          success: false,
          message: "Main crops must be a list of crop names.",
        });
      }

      updates.mainCrops = mainCrops
        .map((crop) => crop.trim())
        .filter(Boolean);
    }

    if (farmingExperience !== undefined) {
      if (
        farmingExperience !== null &&
        (farmingExperience === "" ||
          !Number.isFinite(Number(farmingExperience)) ||
          Number(farmingExperience) < 0)
      ) {
        return res.status(400).json({
          success: false,
          message: "Enter valid farming experience.",
        });
      }

      updates.farmingExperience =
        farmingExperience === null || farmingExperience === ""
          ? null
          : Number(farmingExperience);
    }

    const farmer = await Farmer.findByIdAndUpdate(
      req.farmerId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password");

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully!",
      farmer,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update farmer profile.",
    });
  }
};

module.exports = {
  getFarmerProfile,
  updateFarmerProfile,
};
