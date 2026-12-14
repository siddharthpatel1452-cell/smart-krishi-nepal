
const express = require("express");
const multer = require("multer");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getFarmerProfile,
  updateFarmerProfile,
} = require("../controllers/farmerProfileController");

const {
  uploadProfilePhoto,
} = require("../controllers/profilePhotoController");

// Store uploaded images temporarily in memory.
const storage = multer.memoryStorage();

// Accept only supported image formats.
const fileFilter = (req, file, callback) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    callback(null, true);
  } else {
    callback(new Error("Only JPG, PNG, and WEBP images are allowed."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

// Existing profile routes
router.get("/profile", protect, getFarmerProfile);
router.put("/profile", protect, updateFarmerProfile);

// New profile photo upload route
router.post(
  "/profile/photo",
  protect,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);

// Handle upload validation errors.
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message:
        error.code === "LIMIT_FILE_SIZE"
          ? "Image must be 5 MB or smaller."
          : error.message,
    });
  }

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  next();
});

module.exports = router;
