
const cloudinary = require("../config/cloudinary");
const Farmer = require("../models/Farmer");

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "smart-krish/profile-photos",
        resource_type: "image",
        transformation: [
          { width: 500, height: 500, crop: "limit" },
          { quality: "auto" },
          { fetch_format: "auto" },
        ],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    uploadStream.end(buffer);
  });
};

const uploadProfilePhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a profile photo.",
      });
    }

    const farmer = await Farmer.findById(req.farmerId);

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found.",
      });
    }

    // Upload the new photo first.
    const result = await uploadToCloudinary(req.file.buffer);

    const oldPublicId = farmer.profilePhotoPublicId;

    farmer.profilePhoto = result.secure_url;
    farmer.profilePhotoPublicId = result.public_id;

    await farmer.save();

    // Delete the previous photo after the new one is saved.
    if (oldPublicId) {
      try {
        await cloudinary.uploader.destroy(oldPublicId);
      } catch (deleteError) {
        console.error("Old profile photo deletion failed:", deleteError.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully!",
      profilePhoto: farmer.profilePhoto,
    });
  } catch (error) {
    console.error("Profile photo upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to upload profile photo. Please try again.",
    });
  }
};

module.exports = { uploadProfilePhoto };
