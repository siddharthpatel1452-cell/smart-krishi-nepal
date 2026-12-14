
const axios = require("axios");
const cheerio = require("cheerio");

const AMPIS_CATALOGUE_URL =
  "https://ampis.gov.np/available-commodity";

const categories = [
  { id: "2", name: "Vegetables" },
  { id: "7", name: "Tubers" },
  { id: "8", name: "Pulses" },
  { id: "5", name: "Leafy Vegetables" },
  { id: "6", name: "Mushrooms" },
  { id: "3", name: "Fruits" },
  { id: "4", name: "Spices" },
  { id: "9", name: "Fish" },
  { id: "371", name: "Meat" },
  { id: "372", name: "Dairy" },
  { id: "373", name: "Other" },
];

async function fetchCategory(category) {
  const response = await axios.get(AMPIS_CATALOGUE_URL, {
    params: {
      field_commodity_category_target_id_entityreference_filter:
        category.id,
    },
    timeout: 20000,
    headers: {
      "User-Agent": "SmartKrish/1.0",
    },
  });

  const $ = cheerio.load(response.data);
  const crops = [];

  $("table tbody tr").each((index, row) => {
    const cells = $(row)
      .find("td")
      .map((i, cell) => $(cell).text().trim())
      .get();

    if (cells.length < 2) return;

    const ampisId = cells[0];
    const nameNepali = cells[1];

    if (!ampisId || !nameNepali) return;

    // Only accept official commodity-code formats.
    if (!/^\d+(?:\.\d+)?$/.test(ampisId)) return;

    crops.push({
      ampisId,
      nameNepali,
      nameEnglish: "",
      category: category.name,
      aliases: [],
      isActive: true,
    });
  });

  return crops;
}

async function fetchCompleteCatalogue() {
  const allCrops = [];
  const errors = [];

  for (const category of categories) {
    try {
      const crops = await fetchCategory(category);
      allCrops.push(...crops);
    } catch (error) {
      errors.push({
        category: category.name,
        message: error.message,
      });
    }

    // Be respectful of the public website.
    await new Promise((resolve) => setTimeout(resolve, 700));
  }

  // Remove duplicate commodity codes.
  const uniqueCrops = [
    ...new Map(
      allCrops.map((crop) => [crop.ampisId, crop])
    ).values(),
  ];

  return {
    crops: uniqueCrops,
    errors,
  };
}

module.exports = {
  fetchCompleteCatalogue,
};
