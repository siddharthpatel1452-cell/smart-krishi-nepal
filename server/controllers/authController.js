
const Farmer = require("../models/Farmer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Farmer Registration
const registerFarmer = async (req, res) => {
  try {
    const { fullName, email, phone, province, password } = req.body;

    // Check required fields
    if (!fullName || !email || !phone || !province || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check existing farmer
    const existingFarmer = await Farmer.findOne({
      email: normalizedEmail,
    });

    if (existingFarmer) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save farmer
    const farmer = await Farmer.create({
      fullName,
      email: normalizedEmail,
      phone,
      province,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "Farmer registered successfully!",
      farmer: {
        id: farmer._id,
        fullName: farmer.fullName,
        email: farmer.email,
        phone: farmer.phone,
        province: farmer.province,
      },
    });
  } catch (error) {
    console.error("Registration Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during registration.",
    });
  }
};

// Farmer Login
const loginFarmer = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter email and password.",
      });
    }

    const farmer = await Farmer.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!farmer) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, farmer.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: farmer._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      farmer: {
        id: farmer._id,
        fullName: farmer.fullName,
        email: farmer.email,
        phone: farmer.phone,
        province: farmer.province,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during login.",
    });
  }
};

module.exports = { registerFarmer, loginFarmer };
