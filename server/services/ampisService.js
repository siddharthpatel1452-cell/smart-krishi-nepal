
const axios = require("axios");
const cheerio = require("cheerio");

const AMPIS_URL = "https://ampis.gov.np/market-price-comparison";

async function getAmpisPage(params = {}) {
  const response = await axios.get(AMPIS_URL, {
    params,
    timeout: 20000,
    headers: {
      "User-Agent": "SmartKrish/1.0",
    },
  });

  return cheerio.load(response.data);
}

// Discover crop IDs and names from AMPIS instead of guessing IDs.
async function fetchAmpisCropOptions(categoryId = "2") {
  const $ = await getAmpisPage({
    field_commodity_category_target_id_entityreference_filter:
      categoryId,
  });

  const crops = [];

  $(
    'select[name="field_market_rate_commodity_target_id_entityreference_filter"] option'
  ).each((index, option) => {
    const id = $(option).attr("value");
    const name = $(option).text().trim();

    if (id && id !== "All" && name && name !== "- Any -") {
      crops.push({ id, name });
    }
  });

  return crops;
}

async function fetchAmpisPrices({
  marketId = "6",
  categoryId = "2",
  cropId = "409",
} = {}) {
  const $ = await getAmpisPage({
    uid_entityreference_filter: marketId,
    field_commodity_category_target_id_entityreference_filter:
      categoryId,
    field_market_rate_commodity_target_id_entityreference_filter:
      cropId,
  });

  const prices = [];

  $("table tbody tr").each((index, row) => {
    const cells = $(row)
      .find("td")
      .map((i, cell) => $(cell).text().trim())
      .get();

    if (cells.length < 8) return;

    const [
      marketName,
      month,
      day,
      cropName,
      unit,
      minimumPrice,
      maximumPrice,
      averagePrice,
    ] = cells;

    const minimum = Number(minimumPrice);
    const maximum = Number(maximumPrice);
    const average = Number(averagePrice);

    if (
      !marketName ||
      !cropName ||
      !month ||
      !Number.isFinite(minimum) ||
      !Number.isFinite(maximum) ||
      !Number.isFinite(average)
    ) {
      return;
    }

   prices.push({
  marketId,
  categoryId,
  cropId,
  marketName,
  month,
  day,
  cropName,
  unit,
  minimumPrice: minimum,
  maximumPrice: maximum,
  averagePrice: average,
  source: "AMPIS",
  sourceUrl: AMPIS_URL,
  isVerified: false,
});
  });

  return prices;
}

module.exports = {
  fetchAmpisPrices,
  fetchAmpisCropOptions,
};
