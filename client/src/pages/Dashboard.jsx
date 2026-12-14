
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const API_URL = "http://localhost:5000/api/farmer/profile";

function Dashboard() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isNepali = language === "Nepali";

  const [farmer, setFarmer] = useState(
    JSON.parse(localStorage.getItem("farmer") || "null")
  );

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState("");

  const t = {
    logout: isNepali ? "लगआउट" : "Logout",
    namaste: isNepali ? "नमस्कार" : "Namaste",
    farmer: isNepali ? "किसान" : "Farmer",
    welcome: isNepali
      ? "तपाईंको स्मार्ट कृषि नेपाल ड्यासबोर्डमा स्वागत छ।"
      : "Welcome to your Smart Krishi Nepal dashboard.",
    farmOverview: isNepali ? "खेतको विवरण" : "Farm Overview",
    myCrops: isNepali ? "मेरा बालीहरू" : "My Crops",
    notSet: isNepali ? "सेट गरिएको छैन" : "Not set",
    farmSize: isNepali ? "खेतको आकार" : "Farm Size",
    experience: isNepali ? "खेतीको अनुभव" : "Farming Experience",
    years: isNepali ? "वर्ष" : "years",
    mainCrops: isNepali ? "तपाईंका मुख्य बालीहरू" : "Your Main Crops",
    currentWeather: isNepali ? "हालको मौसम" : "Current Weather",
    loadingWeather: isNepali
      ? "तपाईंको स्थान पत्ता लगाउँदै र मौसम लोड गर्दै..."
      : "Detecting your location and loading weather...",
    feelsLike: isNepali ? "अनुभूत तापक्रम" : "Feels like",
    humidity: isNepali ? "आर्द्रता" : "Humidity",
    wind: isNepali ? "हावाको गति" : "Wind",
    precipitation: isNepali ? "वर्षा" : "Precipitation",
    forecast: isNepali
      ? "७ दिनको मौसम पूर्वानुमान"
      : "7-Day Weather Forecast",
    minimum: isNepali ? "न्यूनतम" : "Minimum",
    rainChance: isNepali ? "वर्षाको सम्भावना" : "Rain chance",
    rainfall: isNepali ? "वर्षाको मात्रा" : "Rainfall",
    advice: isNepali ? "खेतीसम्बन्धी सुझाव" : "Farming Advice",
    unavailable: isNepali
      ? "७ दिनको मौसम पूर्वानुमान हाल उपलब्ध छैन।"
      : "Seven-day forecast is currently unavailable.",
    tools: isNepali ? "स्मार्ट कृषि उपकरणहरू" : "Smart Farming Tools",
    assistant: isNepali ? "एआई कृषि सहायक" : "AI Krishi Assistant",
    assistantDesc: isNepali
      ? "नेपाली वा अंग्रेजीमा खेतीसम्बन्धी प्रश्न सोध्नुहोस्।"
      : "Ask farming questions in Nepali or English.",
    startChat: isNepali ? "कुराकानी सुरु गर्नुहोस् →" : "Start Chat →",
    disease: isNepali ? "बाली रोग पहिचान" : "Crop Disease Detection",
    diseaseDesc: isNepali
      ? "बालीको फोटो अपलोड गरेर सम्भावित रोग पहिचान गर्नुहोस्।"
      : "Upload crop images and discover possible plant health issues.",
    analyze: isNepali ? "बाली विश्लेषण गर्नुहोस् →" : "Analyze Crop →",
    market: isNepali ? "बजार मूल्य" : "Market Prices",
    marketDesc: isNepali
      ? "नेपालका विभिन्न कृषि बजारमा बालीको मूल्य हेर्नुहोस्।"
      : "Explore crop prices and compare agricultural markets across Nepal.",
    viewMarket: isNepali ? "बजार मूल्य हेर्नुहोस् →" : "View Market Prices →",
    tips: isNepali ? "खेतीका सुझावहरू" : "Farming Tips",
    tipsDesc: isNepali
      ? "राम्रो खेती विधि सिक्नुहोस् र उत्पादन बढाउनुहोस्।"
      : "Learn better farming practices and improve productivity.",
    exploreTips: isNepali ? "खेतीका सुझाव हेर्नुहोस् →" : "Explore Farming Tips →",
    profile: isNepali ? "किसान प्रोफाइल" : "Farmer Profile",
    profileDesc: isNepali
      ? "आफ्नो व्यक्तिगत तथा खेतीसम्बन्धी जानकारी हेर्नुहोस् र अपडेट गर्नुहोस्।"
      : "View and update your personal and farming information.",
    manageProfile: isNepali ? "प्रोफाइल व्यवस्थापन गर्नुहोस् →" : "Manage Profile →",
    geoUnsupported: isNepali
      ? "तपाईंको ब्राउजरले स्थान पहिचान गर्न समर्थन गर्दैन।"
      : "Geolocation is not supported by your browser.",
    locationPermission: isNepali
      ? "स्थानीय मौसम हेर्न कृपया स्थान अनुमति दिनुहोस्।"
      : "Please allow location access to see local weather.",
    locationFailed: isNepali
      ? "तपाईंको स्थान पत्ता लगाउन सकिएन। फेरि प्रयास गर्नुहोस्।"
      : "Unable to detect your location. Please try again.",
    weatherFailed: isNepali
      ? "मौसमसम्बन्धी जानकारी प्राप्त गर्न सकिएन।"
      : "Unable to fetch weather data.",
    weatherInfo: isNepali ? "मौसमसम्बन्धी जानकारी" : "Weather information",
  };

  // Fetch latest farmer profile from MongoDB
  useEffect(() => {
    const fetchFarmerProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.ok && data.farmer) {
          setFarmer(data.farmer);
          localStorage.setItem("farmer", JSON.stringify(data.farmer));
        }
      } catch (error) {
        console.error("Profile loading error:", error);
      }
    };

    fetchFarmerProfile();
  }, [navigate]);

  // Fetch current weather and seven-day forecast
  useEffect(() => {
    if (!navigator.geolocation) {
      setWeatherError(t.geoUnsupported);
      setWeatherLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const params = new URLSearchParams({
            latitude,
            longitude,
            current:
              "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
            daily:
              "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max",
            forecast_days: "7",
            timezone: "auto",
          });

          const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?${params}`
          );

          if (!response.ok) {
            throw new Error(t.weatherFailed);
          }

          const data = await response.json();

          setWeather(data.current);
          setForecast(data.daily);
        } catch (error) {
          setWeatherError(error.message);
        } finally {
          setWeatherLoading(false);
        }
      },
      (error) => {
        setWeatherError(
          error.code === 1
            ? t.locationPermission
            : t.locationFailed
        );

        setWeatherLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  }, []);

  // Weather descriptions
  const getWeatherDescription = (code) => {
    const descriptions = {
      0: ["Clear Sky", "सफा आकाश"],
      1: ["Mainly Clear", "मुख्यतया सफा"],
      2: ["Partly Cloudy", "आंशिक बदली"],
      3: ["Overcast", "बादल लागेको"],
      45: ["Foggy", "हुस्सु लागेको"],
      48: ["Foggy", "हुस्सु लागेको"],
      51: ["Light Drizzle", "हल्का झरी"],
      53: ["Moderate Drizzle", "मध्यम झरी"],
      55: ["Heavy Drizzle", "भारी झरी"],
      56: ["Freezing Drizzle", "चिसो झरी"],
      57: ["Freezing Drizzle", "चिसो झरी"],
      61: ["Light Rain", "हल्का वर्षा"],
      63: ["Moderate Rain", "मध्यम वर्षा"],
      65: ["Heavy Rain", "भारी वर्षा"],
      66: ["Freezing Rain", "चिसो वर्षा"],
      67: ["Freezing Rain", "चिसो वर्षा"],
      71: ["Light Snow", "हल्का हिमपात"],
      73: ["Moderate Snow", "मध्यम हिमपात"],
      75: ["Heavy Snow", "भारी हिमपात"],
      77: ["Snow Grains", "हिउँका कणहरू"],
      80: ["Rain Showers", "वर्षाको झरी"],
      81: ["Rain Showers", "वर्षाको झरी"],
      82: ["Heavy Rain Showers", "भारी वर्षाको झरी"],
      85: ["Snow Showers", "हिमपातको झरी"],
      86: ["Snow Showers", "हिमपातको झरी"],
      95: ["Thunderstorm", "चट्याङसहितको वर्षा"],
      96: ["Thunderstorm with Hail", "असिनासहितको चट्याङ"],
      99: ["Thunderstorm with Hail", "असिनासहितको चट्याङ"],
    };

    const description = descriptions[code];

    if (!description) return t.weatherInfo;

    return isNepali ? description[1] : description[0];
  };

  // Generate weather-based farming recommendations
  const getFarmingRecommendations = (day) => {
    const recommendations = [];

    if (day.precipitation_probability_max >= 70) {
      recommendations.push({
        en: "High chance of rain. Avoid unnecessary irrigation.",
        np: "वर्षाको सम्भावना धेरै छ। अनावश्यक सिँचाइ नगर्नुहोस्।",
      });
    } else if (day.precipitation_probability_max >= 40) {
      recommendations.push({
        en: "Possible rainfall. Monitor the weather before irrigation.",
        np: "वर्षा हुन सक्छ। सिँचाइ गर्नुअघि मौसम हेर्नुहोस्।",
      });
    } else {
      recommendations.push({
        en: "Low rain probability. Check soil moisture before watering.",
        np: "वर्षाको सम्भावना कम छ। पानी हाल्नुअघि माटोको चिस्यान जाँच गर्नुहोस्।",
      });
    }

    if (day.temperature_2m_max >= 35) {
      recommendations.push({
        en: "High temperature expected. Monitor crops for heat stress.",
        np: "तापक्रम धेरै हुन सक्छ। बालीलाई गर्मीबाट जोगाउनुहोस्।",
      });
    }

    if (day.temperature_2m_min <= 5) {
      recommendations.push({
        en: "Low temperature expected. Protect sensitive crops from cold.",
        np: "तापक्रम कम हुन सक्छ। संवेदनशील बालीलाई चिसोबाट जोगाउनुहोस्।",
      });
    }

    if (day.wind_speed_10m_max >= 30) {
      recommendations.push({
        en: "Strong winds possible. Check support for tall crops.",
        np: "हावाको गति बढी हुन सक्छ। अग्ला बालीलाई सहारा दिनुहोस्।",
      });
    }

    if (recommendations.length === 0) {
      recommendations.push({
        en: "Weather conditions look moderate. Continue regular crop monitoring.",
        np: "मौसम सामान्य देखिन्छ। बालीको नियमित निरीक्षण गर्नुहोस्।",
      });
    }

    return recommendations.map((item) => isNepali ? item.np : item.en);
  };

  // Format forecast date
  const formatForecastDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      isNepali ? "ne-NP" : "en-IN",
      {
        weekday: "short",
        day: "numeric",
        month: "short",
      }
    );
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("farmer");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <nav className="dashboard-nav">
        <h2>🌱 Smart Krishi Nepal</h2>
        <button onClick={handleLogout}>{t.logout}</button>
      </nav>

      <div className="dashboard-content">

        {/* Welcome Section */}
        <div className="dashboard-welcome">
          <div>
            <h1>
              {t.namaste}, {farmer?.fullName || t.farmer}! 👋
            </h1>

            <p>{t.welcome}</p>

            {(farmer?.district || farmer?.province) && (
              <p>
                📍 {[farmer.district, farmer.province]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            )}
          </div>

          <div className="dashboard-profile-photo">
            {farmer?.profilePhoto ? (
              <img
                src={farmer.profilePhoto}
                alt="Farmer profile"
              />
            ) : (
              <span>👨‍🌾</span>
            )}
          </div>
        </div>

        {/* Farm Overview */}
        <h2 className="dashboard-section-title">
          🌾 {t.farmOverview}
        </h2>

        <div className="dashboard-farm-overview">
          <div className="dashboard-stat">
            <span>🌱</span>
            <h3>{farmer?.mainCrops?.length || 0}</h3>
            <p>{t.myCrops}</p>
          </div>

          <div className="dashboard-stat">
            <span>📐</span>
            <h3>{farmer?.farmSize ?? t.notSet}</h3>
            <p>{farmer?.landUnit || t.farmSize}</p>
          </div>

          <div className="dashboard-stat">
            <span>👨‍🌾</span>
            <h3>
              {farmer?.farmingExperience != null
                ? `${farmer.farmingExperience} ${t.years}`
                : t.notSet}
            </h3>
            <p>{t.experience}</p>
          </div>
        </div>

        {/* Main Crops */}
        {farmer?.mainCrops?.length > 0 && (
          <div className="dashboard-crops">
            <h3>🌱 {t.mainCrops}</h3>

            <div className="dashboard-crop-list">
              {farmer.mainCrops.map((crop, index) => (
                <span key={`${crop}-${index}`}>
                  {crop}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Current Weather */}
        <h2 className="dashboard-section-title">
          🌤️ {t.currentWeather}
        </h2>

        <div className="dashboard-weather-card">
          {weatherLoading && (
            <p>{t.loadingWeather}</p>
          )}

          {weatherError && (
            <p>{weatherError}</p>
          )}

          {weather && (
            <>
              <div className="dashboard-weather-main">
                <span>🌤️</span>

                <div>
                  <h2>{weather.temperature_2m}°C</h2>
                  <h3>
                    {getWeatherDescription(weather.weather_code)}
                  </h3>
                </div>
              </div>

              <div className="dashboard-weather-details">
                <p>
                  🌡️ {t.feelsLike}: {weather.apparent_temperature}°C
                </p>

                <p>
                  💧 {t.humidity}: {weather.relative_humidity_2m}%
                </p>

                <p>
                  💨 {t.wind}: {weather.wind_speed_10m} km/h
                </p>

                <p>
                  🌧️ {t.precipitation}: {weather.precipitation} mm
                </p>
              </div>
            </>
          )}
        </div>

        {/* Seven-Day Forecast */}
        <h2 className="dashboard-section-title">
          📅 {t.forecast}
        </h2>

        {forecast && (
          <div className="forecast-grid">
            {forecast.time.map((date, index) => {
              const day = {
                precipitation_probability_max:
                  forecast.precipitation_probability_max?.[index],
                temperature_2m_max:
                  forecast.temperature_2m_max[index],
                temperature_2m_min:
                  forecast.temperature_2m_min[index],
                precipitation_sum:
                  forecast.precipitation_sum[index],
                wind_speed_10m_max:
                  forecast.wind_speed_10m_max[index],
              };

              const recommendations =
                getFarmingRecommendations(day);

              return (
                <div className="forecast-card" key={date}>
                  <h3>{formatForecastDate(date)}</h3>

                  <div className="forecast-icon">
                    {getWeatherDescription(
                      forecast.weather_code[index]
                    )}
                  </div>

                  <h2>
                    🌡️ {day.temperature_2m_max}°C
                  </h2>

                  <p>
                    {t.minimum}: {day.temperature_2m_min}°C
                  </p>

                  <p>
                    🌧️ {t.rainChance}:{" "}
                    {day.precipitation_probability_max ?? "N/A"}%
                  </p>

                  <p>
                    🌧️ {t.rainfall}: {day.precipitation_sum} mm
                  </p>

                  <p>
                    💨 {t.wind}: {day.wind_speed_10m_max} km/h
                  </p>

                  <div className="forecast-recommendations">
                    <strong>🌱 {t.advice}</strong>

                    {recommendations.map((item, i) => (
                      <p key={i}>{item}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!forecast && !weatherLoading && (
          <p>{t.unavailable}</p>
        )}

        {/* Smart Farming Tools */}
        <h2 className="dashboard-section-title">
          {t.tools}
        </h2>

        <div className="dashboard-grid">
          <Link to="/chatbot" className="dashboard-card">
            <h3>🤖 {t.assistant}</h3>
            <p>{t.assistantDesc}</p>
            <strong>{t.startChat}</strong>
          </Link>

          <Link to="/crop-disease" className="dashboard-card">
            <h3>🌿 {t.disease}</h3>
            <p>{t.diseaseDesc}</p>
            <strong>{t.analyze}</strong>
          </Link>

          <Link to="/market-prices" className="dashboard-card">
            <h3>📈 {t.market}</h3>
            <p>{t.marketDesc}</p>
            <strong>{t.viewMarket}</strong>
          </Link>

          <Link to="/farming-tips" className="dashboard-card">
            <h3>📚 {t.tips}</h3>
            <p>{t.tipsDesc}</p>
            <strong>{t.exploreTips}</strong>
          </Link>

          <Link to="/farmer-profile" className="dashboard-card">
            <h3>👨‍🌾 {t.profile}</h3>
            <p>{t.profileDesc}</p>
            <strong>{t.manageProfile}</strong>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
