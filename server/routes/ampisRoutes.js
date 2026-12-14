
const express = require("express");
const router = express.Router();

const {
  importAmpisPrices,
} = require("../controllers/ampisController");

router.post("/import", importAmpisPrices);

module.exports = router;
