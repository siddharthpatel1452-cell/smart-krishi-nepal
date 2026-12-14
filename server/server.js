
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const farmerProfileRoutes = require("./routes/farmerProfileRoutes");


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/chat", require("./routes/chatRoutes"));
app.use("/api/disease", require("./routes/diseaseRoutes"));
app.use("/api/market-prices", require("./routes/marketPriceRoutes"));
app.use("/api/ampis", require("./routes/ampisRoutes"));
app.use("/api/crops", require("./routes/cropRoutes"));
app.use("/api/farmer", farmerProfileRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("🌱 Smart Krishi Nepal Backend is Running!");
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Smart Krishi Nepal API is working!",
  });
});

// Start server
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
