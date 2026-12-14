
const express = require("express");
const multer = require("multer");

const router = express.Router();

const { detectCropDisease } = require("../controllers/diseaseController");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG and WEBP images are allowed."));
    }
  },
});

router.post("/detect", upload.single("image"), detectCropDisease);

module.exports = router;
