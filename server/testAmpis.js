
const axios = require("axios");
const cheerio = require("cheerio");

async function inspectAmpis() {
  try {
    const response = await axios.get(
      "https://ampis.gov.np/market-price-comparison",
      {
        params: {
          uid_entityreference_filter: "6",
          field_commodity_category_target_id_entityreference_filter: "2",
          field_market_rate_commodity_target_id_entityreference_filter: "409",
        },
      }
    );

    const $ = cheerio.load(response.data);

    console.log("========== TABLE SUMMARY ==========");

    $("table").each((index, table) => {
      console.log(
        `Table ${index + 1}:`,
        $(table).find("tbody tr").length,
        "body rows"
      );
    });

    console.log("\n========== PAGINATION LINKS ==========");

    $(".pager a, nav a[rel='next'], a[rel='next']").each(
      (index, link) => {
        console.log({
          text: $(link).text().trim(),
          href: $(link).attr("href"),
        });
      }
    );

    console.log("\n========== RESULT SUMMARY ==========");

    console.log(
      $(".view-header, .view-footer, .pager").text().trim()
    );

    console.log("\n========== TABLE HTML DETAILS ==========");

    console.log(
      $("table").first().html()?.slice(0, 3000) || "No table found"
    );

  } catch (error) {
    console.error(
      "Error:",
      error.response?.status || error.message
    );
  }
}

inspectAmpis();
