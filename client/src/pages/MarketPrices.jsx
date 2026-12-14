
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const API_URL = "http://localhost:5000/api";

const categories = [
  "All",
  "Vegetables",
  "Fruits",
  "Tubers",
  "Pulses",
  "Leafy Vegetables",
  "Mushrooms",
  "Spices",
  "Fish",
  "Meat",
  "Dairy",
  "Other",
];

const categoryTranslations = {
  All: "सबै",
  Vegetables: "तरकारी",
  Fruits: "फलफूल",
  Tubers: "कन्दमूल",
  Pulses: "दलहन",
  "Leafy Vegetables": "पातदार तरकारी",
  Mushrooms: "च्याउ",
  Spices: "मसला",
  Fish: "माछा",
  Meat: "मासु",
  Dairy: "दुग्धजन्य पदार्थ",
  Other: "अन्य",
};

const englishCropNames = {
  "गोलभेंडा": "Tomato",
  "आलु": "Potato",
  "प्याज": "Onion",
  "गाँजर": "Carrot",
  "बन्दा": "Cabbage",
  "काउली": "Cauliflower",
  "मूला": "Radish",
  "भन्टा": "Brinjal",
  "स्याउ": "Apple",
  "केरा": "Banana",
  "आँप": "Mango",
  "अंगुर": "Grapes",
  "सुन्तला": "Orange",
  "भुँईकटहर": "Pineapple",
  "मेवा": "Papaya",
  "लिच्ची": "Litchi",
  "किवि": "Kiwi",
  "एभोकाडो": "Avocado",
  "अदुवा": "Ginger",
  "लसुन": "Garlic",
  "खुर्सानी": "Chilli",
  "च्याउ": "Mushroom",
  "मकै": "Maize",
  "धान": "Rice",
  "गहुँ": "Wheat",
  "दाल": "Lentils",
};

const getEnglishCropName = (crop) => {
  if (crop.nameEnglish?.trim()) {
    return crop.nameEnglish;
  }

  for (const [nepali, english] of Object.entries(englishCropNames)) {
    if (crop.nameNepali?.includes(nepali)) {
      return english;
    }
  }

  return "";
};

const formatPriceDate = (price, isEnglish) => {
  if (price.officialDateNepali) {
    return price.officialDateNepali;
  }

  if (price.priceDate) {
    const date = new Date(price.priceDate);

    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString(isEnglish ? "en-GB" : "ne-NP");
    }
  }

  return isEnglish ? "Date unavailable" : "मिति उपलब्ध छैन";
};

function MarketPrices() {
  const { language } = useLanguage();
  const isEnglish = language === "English";

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [crops, setCrops] = useState([]);
  const [prices, setPrices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [comparison, setComparison] = useState([]);
  const [comparisonCrop, setComparisonCrop] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          search: search.trim() || undefined,
          category:
            selectedCategory === "All"
              ? undefined
              : selectedCategory,
        };

        const [cropResponse, priceResponse] = await Promise.all([
          axios.get(`${API_URL}/crops`, { params }),
          axios.get(`${API_URL}/market-prices`, { params }),
        ]);

        setCrops(cropResponse.data.crops || []);
        setPrices(priceResponse.data.prices || []);
      } catch (err) {
        console.error("Market data error:", err);

        setError(
          err.response?.data?.message ||
            (isEnglish
              ? "Unable to load agricultural information."
              : "कृषिसम्बन्धी जानकारी लोड गर्न सकिएन।")
        );
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchData, 300);

    return () => clearTimeout(timer);
  }, [search, selectedCategory, isEnglish]);

  const priceMap = useMemo(() => {
    const map = new Map();

    prices.forEach((price) => {
      const key = price.cropName?.trim().toLowerCase();

      if (!key) return;

      if (!map.has(key)) {
        map.set(key, []);
      }

      map.get(key).push(price);
    });

    return map;
  }, [prices]);

  const compareMarkets = async (cropName) => {
    try {
      setError("");
      setComparison([]);
      setComparisonCrop(cropName);

      const response = await axios.get(
        `${API_URL}/market-prices/compare/${encodeURIComponent(cropName)}`
      );

      setComparison(response.data.prices || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (isEnglish
            ? "Unable to compare market prices."
            : "बजार मूल्य तुलना गर्न सकिएन।")
      );
    }
  };

  const closeComparison = () => {
    setComparison([]);
    setComparisonCrop("");
  };

  return (
    <div className="market-page">
      <header className="market-header">
        <h2>🌱 Smart Krishi</h2>

        <Link to="/dashboard">
          ← {isEnglish ? "Dashboard" : "ड्यासबोर्ड"}
        </Link>
      </header>

      <main className="market-container">
        <section className="market-intro">
          <span className="market-tag">
            {isEnglish
              ? "NEPAL AGRICULTURAL MARKET"
              : "नेपाल कृषि बजार"}
          </span>

          <h1>
            {isEnglish
              ? "Know your market. Grow your profit."
              : "बजार बुझ्नुहोस्, आफ्नो नाफा बढाउनुहोस्।"}
          </h1>

          <p>
            {isEnglish
              ? "Check agricultural market prices and compare crop rates across Nepal."
              : "नेपालभरका कृषि बजार मूल्य हेर्नुहोस् र विभिन्न बजारका बालीको मूल्य तुलना गर्नुहोस्।"}
          </p>
        </section>

        <section className="market-search-card">
          <h2>
            {isEnglish
              ? "Find Crop Prices"
              : "बालीको मूल्य खोज्नुहोस्"}
          </h2>

          <input
            type="text"
            placeholder={
              isEnglish
                ? "Search in English or Nepali: Apple, Banana, स्याउ..."
                : "अंग्रेजी वा नेपालीमा खोज्नुहोस्: Apple, Banana, स्याउ..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="market-categories">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category ? "active" : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {isEnglish
                  ? category
                  : categoryTranslations[category]}
              </button>
            ))}
          </div>
        </section>

        <section className="market-results">
          <div className="market-results-heading">
            <div>
              <h2>
                {isEnglish ? "Market Prices" : "बजार मूल्य"}
              </h2>

              <p>
                {crops.length}{" "}
                {isEnglish
                  ? "agricultural commodities found"
                  : "कृषि वस्तुहरू फेला परे"}
              </p>
            </div>

            <span>
              {isEnglish ? "Currency: NPR" : "मुद्रा: NPR"}
            </span>
          </div>

          {loading && (
            <p>
              {isEnglish
                ? "Loading agricultural information..."
                : "कृषिसम्बन्धी जानकारी लोड हुँदैछ..."}
            </p>
          )}

          {error && (
            <p className="market-error">{error}</p>
          )}

          {!loading && !error && crops.length === 0 && (
            <div className="market-empty">
              <div>🌾</div>

              <h3>
                {isEnglish ? "No crops found" : "बाली फेला परेन"}
              </h3>

              <p>
                {isEnglish
                  ? "Try another English or Nepali crop name."
                  : "अर्को अंग्रेजी वा नेपाली बालीको नाम खोज्नुहोस्।"}
              </p>
            </div>
          )}

          {!loading && !error && crops.length > 0 && (
            <div className="market-price-grid">
              {crops.map((crop) => {
                const englishName = getEnglishCropName(crop);

                const cropPrices =
                  priceMap.get(
                    crop.nameNepali?.trim().toLowerCase()
                  ) || [];

                return (
                  <div
                    className="market-price-card"
                    key={crop._id}
                  >
                    <h3>🌾 {crop.nameNepali}</h3>

                    {englishName && (
                      <p>
                        {isEnglish ? "English:" : "अंग्रेजी:"}{" "}
                        <strong>{englishName}</strong>
                      </p>
                    )}

                    <p>
                      {isEnglish ? "Category:" : "श्रेणी:"}{" "}
                      {isEnglish
                        ? crop.category
                        : categoryTranslations[crop.category] ||
                          crop.category}
                    </p>

                    {cropPrices.length > 0 ? (
                      <>
                        {cropPrices.map((item) => (
                          <div key={item._id}>
                            <p>{item.marketName}</p>

                            <p>
                              {item.district}, {item.province}
                            </p>

                            <h2>
                              NPR {item.averagePrice}/{item.unit}
                            </h2>

                            <p>
                              {isEnglish ? "Minimum:" : "न्यूनतम:"}{" "}
                              NPR {item.minimumPrice}
                            </p>

                            <p>
                              {isEnglish ? "Maximum:" : "अधिकतम:"}{" "}
                              NPR {item.maximumPrice}
                            </p>

                            <p>
                              {isEnglish ? "Updated:" : "अपडेट गरिएको:"}{" "}
                              {formatPriceDate(item, isEnglish)}
                            </p>

                            <span>
                              {item.source === "AMPIS"
                                ? isEnglish
                                  ? "AMPIS source · Not independently verified"
                                  : "AMPIS स्रोत · स्वतन्त्र रूपमा प्रमाणित छैन"
                                : item.isVerified
                                ? isEnglish
                                  ? "Verified price"
                                  : "प्रमाणित मूल्य"
                                : isEnglish
                                ? "Unverified test data"
                                : "अप्रमाणित परीक्षण डाटा"}
                            </span>

                            <button
                              onClick={() =>
                                compareMarkets(item.cropName)
                              }
                            >
                              {isEnglish
                                ? "Compare Markets"
                                : "बजार तुलना गर्नुहोस्"}
                            </button>
                          </div>
                        ))}
                      </>
                    ) : (
                      <div>
                        <h3>
                          {isEnglish
                            ? "Price not available"
                            : "मूल्य उपलब्ध छैन"}
                        </h3>

                        <p>
                          {isEnglish
                            ? "No current market-price record is available for this crop."
                            : "यस बालीको हालको बजार मूल्य उपलब्ध छैन।"}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {comparisonCrop && (
          <section className="market-comparison">
            <div className="market-results-heading">
              <div>
                <h2>
                  {isEnglish
                    ? "Market Comparison:"
                    : "बजार मूल्य तुलना:"}{" "}
                  {comparisonCrop}
                </h2>

                <p>
                  {isEnglish
                    ? "Compare available prices across markets."
                    : "विभिन्न बजारमा उपलब्ध मूल्यहरू तुलना गर्नुहोस्।"}
                </p>
              </div>

              <button onClick={closeComparison}>
                {isEnglish ? "Close" : "बन्द गर्नुहोस्"}
              </button>
            </div>

            {comparison.length === 0 ? (
              <p>
                {isEnglish
                  ? "No comparison records available."
                  : "तुलनाका लागि कुनै रेकर्ड उपलब्ध छैन।"}
              </p>
            ) : (
              <div className="market-table-wrapper">
                <table className="market-table">
                  <thead>
                    <tr>
                      <th>{isEnglish ? "Market" : "बजार"}</th>
                      <th>{isEnglish ? "District" : "जिल्ला"}</th>
                      <th>{isEnglish ? "Minimum" : "न्यूनतम"}</th>
                      <th>{isEnglish ? "Maximum" : "अधिकतम"}</th>
                      <th>{isEnglish ? "Average" : "औसत"}</th>
                      <th>{isEnglish ? "Date" : "मिति"}</th>
                    </tr>
                  </thead>

                  <tbody>
                    {comparison.map((item) => (
                      <tr key={item._id}>
                        <td>{item.marketName}</td>
                        <td>{item.district}</td>
                        <td>NPR {item.minimumPrice}</td>
                        <td>NPR {item.maximumPrice}</td>
                        <td>NPR {item.averagePrice}</td>
                        <td>{formatPriceDate(item, isEnglish)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        <section className="market-source">
          <h3>
            {isEnglish
              ? "Price Information Source"
              : "मूल्य जानकारीको स्रोत"}
          </h3>

          <p>
            {isEnglish
              ? "Market records are collected from AMPIS and other sources as integrations are added. Imported information is not independently verified by Smart Krishi."
              : "बजार विवरण AMPIS र अन्य स्रोतहरूबाट सङ्कलन गरिन्छ। आयात गरिएको जानकारी Smart Krishi द्वारा स्वतन्त्र रूपमा प्रमाणित गरिएको हुँदैन।"}
          </p>

          <a
            href="https://ampis.gov.np/"
            target="_blank"
            rel="noreferrer"
          >
            {isEnglish
              ? "Visit Official AMPIS Website →"
              : "आधिकारिक AMPIS वेबसाइट हेर्नुहोस् →"}
          </a>
        </section>
      </main>
    </div>
  );
}

export default MarketPrices;
