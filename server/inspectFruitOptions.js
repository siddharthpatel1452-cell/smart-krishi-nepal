const { fetchAmpisCropOptions } = require("./services/ampisService");

async function inspectCrops() {
  try {
    const crops = await fetchAmpisCropOptions("3");

    console.log("\n========== AMPIS CROP OPTIONS ==========\n");
    console.log("Total options:", crops.length);

    crops.forEach((crop, index) => {
      console.log(`${index + 1}. ID: ${crop.id} | Name: ${crop.name}`);
    });

    console.log("\n========== END ==========");
  } catch (error) {
    console.error("Error fetching crop options:", error.message);
  }
}

inspectCrops();