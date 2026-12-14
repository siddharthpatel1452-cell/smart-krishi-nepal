
const { fetchAmpisPrices } = require("./services/ampisService");

async function test() {
  try {
    const prices = await fetchAmpisPrices();

    console.log("AMPIS records retrieved:", prices.length);
    console.log(JSON.stringify(prices, null, 2));
  } catch (error) {
    console.error(
      "AMPIS service error:",
      error.response?.status || error.message
    );
  }
}

test();
