
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./FarmingTips.css";

const API_URL = "http://localhost:5000/api/farmer/profile";

const tips = [
  {
    id: 1,
    category: "Seasonal Farming",
    icon: "🌱",
    title: "Choose the Right Planting Season",
    titleNp: "उपयुक्त खेतीको मौसम छनोट गर्नुहोस्",
    description: "Choose crops according to your local climate and planting season. Check local agricultural recommendations before sowing.",
    descriptionNp: "आफ्नो क्षेत्रको हावापानी र मौसमअनुसार बाली छनोट गर्नुहोस्। रोप्नुअघि स्थानीय कृषि सल्लाह लिनुहोस्।",
  },
  {
    id: 2,
    category: "Water Management",
    icon: "💧",
    title: "Use Water Efficiently",
    titleNp: "पानीको सही व्यवस्थापन गर्नुहोस्",
    description: "Water crops according to their needs. Drip irrigation and mulching can help reduce unnecessary water loss.",
    descriptionNp: "बालीको आवश्यकताअनुसार पानी दिनुहोस्। थोपा सिँचाइ र छापोले पानीको अनावश्यक क्षति कम गर्न सक्छ।",
  },
  {
    id: 3,
    category: "Organic Farming",
    icon: "🌿",
    title: "Use Organic Compost",
    titleNp: "प्राङ्गारिक मल प्रयोग गर्नुहोस्",
    description: "Well-decomposed compost can improve soil structure and support healthy plant growth.",
    descriptionNp: "राम्ररी कुहिएको कम्पोस्टले माटोको बनावट सुधार्न र स्वस्थ बिरुवाको वृद्धिमा सहयोग गर्न सक्छ।",
  },
  {
    id: 4,
    category: "Crop Protection",
    icon: "🛡️",
    title: "Inspect Crops Regularly",
    titleNp: "बाली नियमित निरीक्षण गर्नुहोस्",
    description: "Check leaves, stems and fruits regularly. Early detection of pests and diseases can help prevent wider damage.",
    descriptionNp: "पात, डाँठ र फल नियमित जाँच गर्नुहोस्। रोग तथा कीरा छिट्टै पहिचान गर्दा थप क्षति रोक्न सहयोग हुन्छ।",
  },
  {
    id: 5,
    category: "Crop Planning",
    icon: "🌾",
    title: "Practice Crop Rotation",
    titleNp: "बाली चक्र अपनाउनुहोस्",
    description: "Growing different crop families in sequence can help maintain soil health and reduce some pest problems.",
    descriptionNp: "क्रमअनुसार फरक बाली लगाउँदा माटोको स्वास्थ्य कायम राख्न र केही कीराको समस्या घटाउन सहयोग हुन्छ।",
  },
  {
    id: 6,
    category: "Harvesting",
    icon: "🧺",
    title: "Harvest at the Right Time",
    titleNp: "सही समयमा बाली भित्र्याउनुहोस्",
    description: "Harvest crops at the appropriate maturity stage and handle produce carefully to reduce losses.",
    descriptionNp: "बाली उचित परिपक्वतामा भित्र्याउनुहोस् र क्षति कम गर्न उत्पादनलाई सावधानीपूर्वक सम्हाल्नुहोस्।",
  },
];

const categories = [
  "All",
  "Seasonal Farming",
  "Water Management",
  "Organic Farming",
  "Crop Protection",
  "Crop Planning",
  "Harvesting",
];

const seasonalGuides = [
  {
    id: "spring",
    name: "Spring",
    nameNp: "वसन्त ऋतु",
    icon: "🌸",
    crops: "Maize, seasonal vegetables, pulses",
    cropsNp: "मकै, मौसमी तरकारी, दलहन",
    guidance: "Prepare healthy seedbeds, check soil moisture and plan irrigation before planting.",
    guidanceNp: "स्वस्थ बेर्ना तयार गर्नुहोस्, माटोको चिस्यान जाँच्नुहोस् र रोप्नुअघि सिँचाइको योजना बनाउनुहोस्।",
  },
  {
    id: "summer",
    name: "Summer",
    nameNp: "गर्मी मौसम",
    icon: "☀️",
    crops: "Maize, millet and suitable summer vegetables",
    cropsNp: "मकै, कोदो र उपयुक्त गर्मीयामका तरकारी",
    guidance: "Protect young plants from heat stress. Use mulch and manage irrigation carefully.",
    guidanceNp: "बिरुवालाई अत्यधिक गर्मीबाट जोगाउनुहोस्। छापो प्रयोग गर्नुहोस् र सिँचाइ व्यवस्थापन गर्नुहोस्।",
  },
  {
    id: "monsoon",
    name: "Monsoon",
    nameNp: "वर्षायाम",
    icon: "🌧️",
    crops: "Rice, maize, millet and suitable rainy-season vegetables",
    cropsNp: "धान, मकै, कोदो र वर्षायामका उपयुक्त तरकारी",
    guidance: "Maintain field drainage, monitor pests and diseases, and avoid waterlogging.",
    guidanceNp: "खेतमा पानी निकासको व्यवस्था गर्नुहोस्, रोग तथा कीरा निगरानी गर्नुहोस् र पानी जम्न नदिनुहोस्।",
  },
  {
    id: "autumn",
    name: "Autumn",
    nameNp: "शरद ऋतु",
    icon: "🍂",
    crops: "Wheat, mustard, peas and seasonal vegetables",
    cropsNp: "गहुँ, तोरी, केराउ र मौसमी तरकारी",
    guidance: "Plan post-monsoon planting, prepare the soil and use healthy seeds.",
    guidanceNp: "वर्षापछिको खेतीको योजना बनाउनुहोस्, माटो तयार गर्नुहोस् र स्वस्थ बीउ प्रयोग गर्नुहोस्।",
  },
  {
    id: "winter",
    name: "Winter",
    nameNp: "जाडो मौसम",
    icon: "❄️",
    crops: "Wheat, barley, mustard, peas and winter vegetables",
    cropsNp: "गहुँ, जौ, तोरी, केराउ र हिउँदे तरकारी",
    guidance: "Protect sensitive crops from cold, monitor soil moisture and irrigate when needed.",
    guidanceNp: "चिसोबाट संवेदनशील बाली जोगाउनुहोस्, माटोको चिस्यान जाँच्नुहोस् र आवश्यकताअनुसार सिँचाइ गर्नुहोस्।",
  },
];

const provinceGuides = [
  {
    id: "koshi",
    en: "Koshi Province",
    np: "कोशी प्रदेश",
    regionEn: "Terai, hill and Himalayan regions",
    regionNp: "तराई, पहाडी र हिमाली क्षेत्र",
    adviceEn: "Farming conditions vary widely with altitude. Choose crops according to your district, soil and local climate.",
    adviceNp: "उचाइअनुसार खेतीको अवस्था फरक हुन्छ। जिल्ला, माटो र स्थानीय हावापानीअनुसार बाली छनोट गर्नुहोस्।",
  },
  {
    id: "madhesh",
    en: "Madhesh Province",
    np: "मधेश प्रदेश",
    regionEn: "Predominantly Terai plains",
    regionNp: "मुख्यतः तराईका समथर भूभाग",
    adviceEn: "Consider irrigation, soil moisture and heat when planning seasonal crops.",
    adviceNp: "मौसमी बाली योजना बनाउँदा सिँचाइ, माटोको चिस्यान र गर्मीलाई ध्यान दिनुहोस्।",
  },
  {
    id: "bagmati",
    en: "Bagmati Province",
    np: "बागमती प्रदेश",
    regionEn: "Terai, hills and mountain regions",
    regionNp: "तराई, पहाड र हिमाली क्षेत्र",
    adviceEn: "Crop selection should account for differences in altitude, temperature and rainfall.",
    adviceNp: "बाली छनोट गर्दा उचाइ, तापक्रम र वर्षाको भिन्नतालाई ध्यान दिनुहोस्।",
  },
  {
    id: "gandaki",
    en: "Gandaki Province",
    np: "गण्डकी प्रदेश",
    regionEn: "Hills and Himalayan regions, with some lower valleys",
    regionNp: "पहाडी तथा हिमाली क्षेत्र र केही तल्ला उपत्यका",
    adviceEn: "Use local altitude and temperature information to select suitable crops and planting times.",
    adviceNp: "उपयुक्त बाली र रोप्ने समय छनोट गर्न स्थानीय उचाइ र तापक्रमको जानकारी प्रयोग गर्नुहोस्।",
  },
  {
    id: "lumbini",
    en: "Lumbini Province",
    np: "लुम्बिनी प्रदेश",
    regionEn: "Terai plains and hill regions",
    regionNp: "तराईका समथर भूभाग र पहाडी क्षेत्र",
    adviceEn: "Plan irrigation and crop timing according to local rainfall and water availability.",
    adviceNp: "स्थानीय वर्षा र पानीको उपलब्धताअनुसार सिँचाइ र बाली लगाउने समय योजना गर्नुहोस्।",
  },
  {
    id: "karnali",
    en: "Karnali Province",
    np: "कर्णाली प्रदेश",
    regionEn: "Predominantly hill and Himalayan regions",
    regionNp: "मुख्यतः पहाडी र हिमाली क्षेत्र",
    adviceEn: "Altitude and local growing-season length are important when choosing crops.",
    adviceNp: "बाली छनोट गर्दा उचाइ र स्थानीय खेतीयोग्य मौसमको अवधिलाई ध्यान दिनुहोस्।",
  },
  {
    id: "sudurpaschim",
    en: "Sudurpashchim Province",
    np: "सुदूरपश्चिम प्रदेश",
    regionEn: "Terai, hill and Himalayan regions",
    regionNp: "तराई, पहाडी र हिमाली क्षेत्र",
    adviceEn: "Farming practices should reflect local climate, altitude and irrigation access.",
    adviceNp: "खेतीका अभ्यास स्थानीय हावापानी, उचाइ र सिँचाइको सुविधाअनुसार अपनाउनुहोस्।",
  },
];

const districtsByProvince = {
  koshi: [
    ["Bhojpur", "भोजपुर"], ["Dhankuta", "धनकुटा"],
    ["Ilam", "इलाम"], ["Jhapa", "झापा"],
    ["Khotang", "खोटाङ"], ["Morang", "मोरङ"],
    ["Okhaldhunga", "ओखलढुङ्गा"], ["Panchthar", "पाँचथर"],
    ["Sankhuwasabha", "संखुवासभा"], ["Solukhumbu", "सोलुखुम्बु"],
    ["Sunsari", "सुनसरी"], ["Taplejung", "ताप्लेजुङ"],
    ["Terhathum", "तेह्रथुम"], ["Udayapur", "उदयपुर"],
  ],
  madhesh: [
    ["Bara", "बारा"], ["Dhanusha", "धनुषा"],
    ["Mahottari", "महोत्तरी"], ["Parsa", "पर्सा"],
    ["Rautahat", "रौतहट"], ["Saptari", "सप्तरी"],
    ["Sarlahi", "सर्लाही"], ["Siraha", "सिरहा"],
  ],
  bagmati: [
    ["Bhaktapur", "भक्तपुर"], ["Chitwan", "चितवन"],
    ["Dhading", "धादिङ"], ["Dolakha", "दोलखा"],
    ["Kathmandu", "काठमाडौं"], ["Kavrepalanchok", "काभ्रेपलाञ्चोक"],
    ["Lalitpur", "ललितपुर"], ["Makwanpur", "मकवानपुर"],
    ["Nuwakot", "नुवाकोट"], ["Ramechhap", "रामेछाप"],
    ["Rasuwa", "रसुवा"], ["Sindhuli", "सिन्धुली"],
    ["Sindhupalchok", "सिन्धुपाल्चोक"],
  ],
  gandaki: [
    ["Baglung", "बागलुङ"], ["Gorkha", "गोरखा"],
    ["Kaski", "कास्की"], ["Lamjung", "लमजुङ"],
    ["Manang", "मनाङ"], ["Mustang", "मुस्ताङ"],
    ["Myagdi", "म्याग्दी"], ["Nawalpur", "नवलपुर"],
    ["Parbat", "पर्वत"], ["Syangja", "स्याङ्जा"],
    ["Tanahun", "तनहुँ"],
  ],
  lumbini: [
    ["Arghakhanchi", "अर्घाखाँची"], ["Banke", "बाँके"],
    ["Bardiya", "बर्दिया"], ["Dang", "दाङ"],
    ["Gulmi", "गुल्मी"], ["Kapilvastu", "कपिलवस्तु"],
    ["Palpa", "पाल्पा"], ["Pyuthan", "प्यूठान"],
    ["Rolpa", "रोल्पा"], ["Rukum East", "पूर्वी रुकुम"],
    ["Rupandehi", "रुपन्देही"], ["Nawalparasi West", "पश्चिम नवलपरासी"],
  ],
  karnali: [
    ["Dailekh", "दैलेख"], ["Dolpa", "डोल्पा"],
    ["Humla", "हुम्ला"], ["Jajarkot", "जाजरकोट"],
    ["Jumla", "जुम्ला"], ["Kalikot", "कालिकोट"],
    ["Mugu", "मुगु"], ["Rukum West", "पश्चिम रुकुम"],
    ["Salyan", "सल्यान"], ["Surkhet", "सुर्खेत"],
  ],
  sudurpaschim: [
    ["Achham", "अछाम"], ["Baitadi", "बैतडी"],
    ["Bajhang", "बझाङ"], ["Bajura", "बाजुरा"],
    ["Dadeldhura", "डडेलधुरा"], ["Darchula", "दार्चुला"],
    ["Doti", "डोटी"], ["Kailali", "कैलाली"],
    ["Kanchanpur", "कञ्चनपुर"],
  ],
};

const districtRecommendations = {
  Rautahat: {
    crops: ["Rice", "Wheat", "Maize", "Pulses and oilseeds", "Sugarcane", "Tubers", "Fruit nurseries"],
    cropsNp: ["धान", "गहुँ", "मकै", "दलहन तथा तेलहन", "उखु", "कन्दमूल", "फलफूलका नर्सरी"],
    guidance: "Consider local irrigation and seasonal conditions when planning crops. Check drainage and flood risk before planting.",
    guidanceNp: "बाली योजना बनाउँदा स्थानीय सिँचाइ र मौसमी अवस्थालाई ध्यान दिनुहोस्। खेती गर्नुअघि पानी निकास र बाढीको जोखिम जाँच्नुहोस्।",
    source: "Agriculture Knowledge Centre, Gaur, Rautahat",
    sourceUrl: "https://akcrautahat.madhesh.gov.np/pages/introduction-3/",
  },
  Saptari: {
    crops: ["Mango"],
    cropsNp: ["आँप"],
    guidance: "Mango is a documented agricultural focus in Saptari. Consult local agricultural technicians for suitable varieties and orchard management.",
    guidanceNp: "सप्तरीमा आँप खेती उल्लेखित कृषि क्षेत्र हो। उपयुक्त जात र बगैँचा व्यवस्थापनका लागि स्थानीय कृषि प्राविधिकसँग सल्लाह लिनुहोस्।",
    source: "Government of Nepal, Agriculture and Food Security Report (2021)",
    sourceUrl: "https://www.mofe.gov.np/uploads/documents/agri-foodvra-20211633697735pdf-3097-501-1658827595.pdf",
  },
  Siraha: {
    crops: ["Rice", "Mango"],
    cropsNp: ["धान", "आँप"],
    guidance: "Rice and mango are documented agricultural focus areas. Consider local soil, water and climate conditions.",
    guidanceNp: "धान र आँप उल्लेखित कृषि क्षेत्र हुन्। स्थानीय माटो, पानी र हावापानीलाई ध्यान दिनुहोस्।",
    source: "Government of Nepal, Agriculture and Food Security Report (2021)",
    sourceUrl: "https://www.mofe.gov.np/uploads/documents/agri-foodvra-20211633697735pdf-3097-501-1658827595.pdf",
  },
  Dhanusha: {
    crops: ["Rice", "Fish farming"],
    cropsNp: ["धान", "माछापालन"],
    guidance: "Rice cultivation and fish farming are documented agricultural focus areas. Seek local advice on water management.",
    guidanceNp: "धान खेती र माछापालन उल्लेखित कृषि क्षेत्र हुन्। पानी व्यवस्थापनका लागि स्थानीय सल्लाह लिनुहोस्।",
    source: "Government of Nepal, Agriculture and Food Security Report (2021)",
    sourceUrl: "https://www.mofe.gov.np/uploads/documents/agri-foodvra-20211633697735pdf-3097-501-1658827595.pdf",
  },
  Sarlahi: {
    crops: ["Rice"],
    cropsNp: ["धान"],
    guidance: "Rice is a documented agricultural focus in Sarlahi. Consider local rainfall and irrigation when planning cultivation.",
    guidanceNp: "सर्लाहीमा धान खेती उल्लेखित कृषि क्षेत्र हो। खेती योजना बनाउँदा स्थानीय वर्षा र सिँचाइलाई ध्यान दिनुहोस्।",
    source: "Government of Nepal, Agriculture and Food Security Report (2021)",
    sourceUrl: "https://www.mofe.gov.np/uploads/documents/agri-foodvra-20211633697735pdf-3097-501-1658827595.pdf",
  },
  Parsa: {
    crops: ["Vegetables"],
    cropsNp: ["तरकारी"],
    guidance: "Vegetable production is a documented agricultural focus in Parsa. Select varieties according to season and local conditions.",
    guidanceNp: "पर्सामा तरकारी खेती उल्लेखित कृषि क्षेत्र हो। मौसम र स्थानीय अवस्थाअनुसार जात छनोट गर्नुहोस्।",
    source: "Government of Nepal, Agriculture and Food Security Report (2021)",
    sourceUrl: "https://www.mofe.gov.np/uploads/documents/agri-foodvra-20211633697735pdf-3097-501-1658827595.pdf",
  },
  Bara: {
    crops: ["Fish farming"],
    cropsNp: ["माछापालन"],
    guidance: "Fish farming is a documented agricultural focus in Bara. Consult local fisheries technicians about pond suitability and water quality.",
    guidanceNp: "बारामा माछापालन उल्लेखित कृषि क्षेत्र हो। पोखरीको उपयुक्तता र पानीको गुणस्तरबारे स्थानीय मत्स्य प्राविधिकसँग सल्लाह लिनुहोस्।",
    source: "Government of Nepal, Agriculture and Food Security Report (2021)",
    sourceUrl: "https://www.mofe.gov.np/uploads/documents/agri-foodvra-20211633697735pdf-3097-501-1658827595.pdf",
  },
};

const categoryNamesNp = {
  All: "सबै",
  "Seasonal Farming": "मौसमी खेती",
  "Water Management": "पानी व्यवस्थापन",
  "Organic Farming": "प्राङ्गारिक खेती",
  "Crop Protection": "बाली संरक्षण",
  "Crop Planning": "बाली योजना",
  Harvesting: "बाली भित्र्याउने",
};

const provinceIdMap = {
  "Koshi Province": "koshi",
  "Madhesh Province": "madhesh",
  "Bagmati Province": "bagmati",
  "Gandaki Province": "gandaki",
  "Lumbini Province": "lumbini",
  "Karnali Province": "karnali",
  "Sudurpashchim Province": "sudurpaschim",
};

function FarmingTips() {
  const { language } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedSeason, setSelectedSeason] = useState("spring");
  const [selectedProvince, setSelectedProvince] = useState("koshi");
  const [selectedDistrict, setSelectedDistrict] = useState("");

  const [farmerProfile, setFarmerProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState("");

  const isEnglish = language === "English";

  // Load the logged-in farmer's profile from the backend.
  useEffect(() => {
    const loadFarmerProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setProfileError(
            isEnglish
              ? "Please log in to load your farming profile."
              : "कृषि प्रोफाइल हेर्न कृपया लगइन गर्नुहोस्।"
          );
          return;
        }

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load farmer profile.");
        }

        const farmer = data.farmer;
        setFarmerProfile(farmer);

        const provinceId = provinceIdMap[farmer.province];

        if (provinceId) {
          setSelectedProvince(provinceId);

          const districtList = districtsByProvince[provinceId] || [];

          const matchingDistrict = districtList.find(
            (district) =>
              district[0].toLowerCase() ===
              (farmer.district || "").toLowerCase()
          );

          setSelectedDistrict(
            matchingDistrict ? matchingDistrict[0] : ""
          );
        }
      } catch (error) {
        setProfileError(error.message);
      } finally {
        setProfileLoading(false);
      }
    };

    loadFarmerProfile();
  }, [isEnglish]);

  const activeSeason = seasonalGuides.find(
    (season) => season.id === selectedSeason
  );

  const activeProvince = provinceGuides.find(
    (province) => province.id === selectedProvince
  );

  const districts = districtsByProvince[selectedProvince] || [];

  const activeDistrict = districts.find(
    (district) => district[0] === selectedDistrict
  );

  // Match the farmer's selected crops with the current seasonal guide.
  const farmerCrops = farmerProfile?.mainCrops || [];

  const seasonalCropList = activeSeason
    ? activeSeason.crops.split(",").map((crop) => crop.trim())
    : [];

  const matchingSeasonCrops = seasonalCropList.filter((seasonCrop) =>
    farmerCrops.some(
      (farmerCrop) =>
        farmerCrop.toLowerCase() === seasonCrop.toLowerCase()
    )
  );

  const filteredTips = tips.filter((tip) => {
    const matchesCategory =
      selectedCategory === "All" ||
      tip.category === selectedCategory;

    const query = search.toLowerCase();

    const matchesSearch =
      tip.title.toLowerCase().includes(query) ||
      tip.description.toLowerCase().includes(query) ||
      tip.titleNp.includes(search) ||
      tip.descriptionNp.includes(search);

    return matchesCategory && matchesSearch;
  });

  const handleProvinceChange = (provinceId) => {
    setSelectedProvince(provinceId);
    setSelectedDistrict("");
  };

  return (
    <div className="farming-page">
      <nav className="farming-nav">
        <Link to="/dashboard" className="farming-logo">
          🌱 Smart Krish
        </Link>

        <Link to="/dashboard" className="back-link">
          ← {isEnglish ? "Dashboard" : "ड्यासबोर्ड"}
        </Link>
      </nav>

      <header className="farming-hero">
        <span>🌾 SMART FARMING KNOWLEDGE</span>

        <h1>
          {isEnglish
            ? "Farming Tips & Knowledge"
            : "कृषि सुझाव तथा ज्ञान"}
        </h1>

        <p>
          {isEnglish
            ? "Learn practical farming methods for healthier crops and better productivity."
            : "स्वस्थ बाली र राम्रो उत्पादनका लागि उपयोगी खेतीका विधिहरू सिक्नुहोस्।"}
        </p>
      </header>

      <main className="farming-main">
        {/* Personalized Farmer Guide */}
        <section className="personalized-farming-section">
          <div className="personalized-heading">
            <span>🌱 SMART KRISH PERSONALIZED GUIDE</span>

            <h2>
              {isEnglish
                ? "Your Personal Farming Guide"
                : "तपाईंको व्यक्तिगत कृषि मार्गदर्शन"}
            </h2>

            <p>
              {isEnglish
                ? "Farming information based on your saved farmer profile."
                : "तपाईंको सुरक्षित किसान प्रोफाइलमा आधारित कृषि जानकारी।"}
            </p>
          </div>

          {profileLoading ? (
            <p>
              {isEnglish
                ? "Loading your profile..."
                : "प्रोफाइल लोड हुँदैछ..."}
            </p>
          ) : farmerProfile ? (
            <div className="personalized-profile-card">
              <h3>
                👨‍🌾{" "}
                {isEnglish
                  ? `Welcome, ${farmerProfile.fullName}`
                  : `स्वागत छ, ${farmerProfile.fullName}`}
              </h3>

              <div className="personalized-details">
                <p>
                  <strong>{isEnglish ? "Province:" : "प्रदेश:"}</strong>{" "}
                  {isEnglish
                    ? farmerProfile.province
                    : provinceGuides.find(
                        (province) =>
                          province.en === farmerProfile.province
                      )?.np || farmerProfile.province}
                </p>

                <p>
                  <strong>{isEnglish ? "District:" : "जिल्ला:"}</strong>{" "}
                  {isEnglish
                    ? farmerProfile.district || "Not added"
                    : districtsByProvince[
                        provinceIdMap[farmerProfile.province]
                      ]?.find(
                        (district) =>
                          district[0].toLowerCase() ===
                          (farmerProfile.district || "").toLowerCase()
                      )?.[1] || "उल्लेख गरिएको छैन"}
                </p>

                <p>
                  <strong>
                    {isEnglish ? "Your crops:" : "तपाईंका बालीहरू:"}
                  </strong>{" "}
                  {farmerCrops.length
                    ? farmerCrops.join(", ")
                    : isEnglish
                      ? "No crops selected"
                      : "बाली चयन गरिएको छैन"}
                </p>
              </div>

              <div className="personalized-crop-match">
                <h4>
                  🌾{" "}
                  {isEnglish
                    ? "Your crops matching this seasonal guide"
                    : "यस मौसमी मार्गदर्शनसँग मिल्ने तपाईंका बाली"}
                </h4>

                {matchingSeasonCrops.length > 0 ? (
                  <div className="recommendation-crops">
                    {matchingSeasonCrops.map((crop) => (
                      <span key={crop}>{crop}</span>
                    ))}
                  </div>
                ) : (
                  <p>
                    {isEnglish
                      ? "No exact crop match found for this season in the current guide. Check the seasonal suggestions below."
                      : "हालको मार्गदर्शनमा यस मौसमका लागि ठ्याक्कै मिल्ने बाली भेटिएन। तलका मौसमी सुझावहरू हेर्नुहोस्।"}
                  </p>
                )}
              </div>

              <Link
                to="/farmer-profile"
                className="personalized-edit-link"
              >
                {isEnglish
                  ? "Update Farmer Profile →"
                  : "किसान प्रोफाइल अपडेट गर्नुहोस् →"}
              </Link>
            </div>
          ) : (
            <div className="personalized-profile-card">
              <p>
                {profileError ||
                  (isEnglish
                    ? "Farmer profile is not available."
                    : "किसान प्रोफाइल उपलब्ध छैन।")}
              </p>

              <Link
                to="/farmer-profile"
                className="personalized-edit-link"
              >
                {isEnglish
                  ? "Open Farmer Profile →"
                  : "किसान प्रोफाइल खोल्नुहोस् →"}
              </Link>
            </div>
          )}
        </section>

        {/* Province Selector */}
        <section className="province-section">
          <h2>
            {isEnglish
              ? "Select Your Province"
              : "आफ्नो प्रदेश छान्नुहोस्"}
          </h2>

          <p>
            {isEnglish
              ? "Choose your province to find your district."
              : "आफ्नो जिल्ला छान्न प्रदेश चयन गर्नुहोस्।"}
          </p>

          <div className="province-selector">
            {provinceGuides.map((province) => (
              <button
                key={province.id}
                type="button"
                className={
                  selectedProvince === province.id
                    ? "active-province"
                    : ""
                }
                onClick={() => handleProvinceChange(province.id)}
              >
                {isEnglish ? province.en : province.np}
              </button>
            ))}
          </div>

          {activeProvince && (
            <div className="province-detail">
              <h3>
                {isEnglish ? activeProvince.en : activeProvince.np}
              </h3>

              <p>
                <strong>
                  {isEnglish ? "Region: " : "भौगोलिक क्षेत्र: "}
                </strong>
                {isEnglish
                  ? activeProvince.regionEn
                  : activeProvince.regionNp}
              </p>

              <p>
                {isEnglish
                  ? activeProvince.adviceEn
                  : activeProvince.adviceNp}
              </p>
            </div>
          )}
        </section>

        {/* District Selector */}
        <section className="district-section">
          <h2>
            {isEnglish
              ? "Select Your District"
              : "आफ्नो जिल्ला छान्नुहोस्"}
          </h2>

          <p>
            {isEnglish
              ? `Choose a district in ${activeProvince?.en}.`
              : `${activeProvince?.np} भित्र आफ्नो जिल्ला छान्नुहोस्।`}
          </p>

          <div className="district-selector">
            {districts.map((district) => (
              <button
                key={district[0]}
                type="button"
                className={
                  selectedDistrict === district[0]
                    ? "active-district"
                    : ""
                }
                onClick={() => setSelectedDistrict(district[0])}
              >
                {isEnglish ? district[0] : district[1]}
              </button>
            ))}
          </div>

          {activeDistrict && (
            <div className="district-detail">
              <span>📍</span>

              <div>
                <h3>
                  {isEnglish
                    ? activeDistrict[0]
                    : activeDistrict[1]}
                </h3>

                <p>
                  {isEnglish
                    ? `Selected district in ${activeProvince.en}`
                    : `${activeProvince.np} मा चयन गरिएको जिल्ला`}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* District-Based Farming Recommendations */}
        {activeDistrict && (
          <section className="district-recommendations">
            <div className="district-recommendations-heading">
              <span>🌱 SMART DISTRICT FARMING GUIDE</span>

              <h2>
                {isEnglish
                  ? `Farming Guide for ${activeDistrict[0]}`
                  : `${activeDistrict[1]} का लागि कृषि मार्गदर्शन`}
              </h2>
            </div>

            {districtRecommendations[activeDistrict[0]] ? (
              <div className="recommendation-card">
                <h3>
                  {isEnglish
                    ? "🌾 Recorded Farming Activities"
                    : "🌾 खेती गरिने बाली"}
                </h3>

                <div className="recommendation-crops">
                  {(isEnglish
                    ? districtRecommendations[activeDistrict[0]].crops
                    : districtRecommendations[activeDistrict[0]].cropsNp
                  ).map((crop) => (
                    <span key={crop}>{crop}</span>
                  ))}
                </div>

                <h3>
                  {isEnglish
                    ? "💧 Farming Guidance"
                    : "💧 खेती सुझाव"}
                </h3>

                <p>
                  {isEnglish
                    ? districtRecommendations[activeDistrict[0]].guidance
                    : districtRecommendations[activeDistrict[0]].guidanceNp}
                </p>

                <p className="recommendation-source">
                  {isEnglish
                    ? "Information source: "
                    : "जानकारीको स्रोत: "}

                  <a
                    href={
                      districtRecommendations[activeDistrict[0]].sourceUrl
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {districtRecommendations[activeDistrict[0]].source}
                  </a>
                </p>
              </div>
            ) : (
              <div className="recommendation-card">
                <h3>
                  {isEnglish
                    ? "District information is being prepared"
                    : "जिल्लासम्बन्धी जानकारी तयार हुँदैछ"}
                </h3>

                <p>
                  {isEnglish
                    ? "Verified district-level crop recommendations are not available in Smart Krish yet. Please consult your local Agriculture Knowledge Centre before choosing crops."
                    : "Smart Krish मा यस जिल्लाको प्रमाणित बालीसम्बन्धी जानकारी उपलब्ध छैन। बाली छनोट गर्नुअघि स्थानीय कृषि ज्ञान केन्द्रसँग सल्लाह लिनुहोस्।"}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Seasonal Farming Guide */}
        <section className="seasonal-section">
          <div className="seasonal-heading">
            <span>
              {isEnglish
                ? "🌾 SEASONAL AGRICULTURE GUIDE"
                : "🌾 मौसमी कृषि मार्गदर्शन"}
            </span>

            <h2>
              {isEnglish
                ? "What Should You Grow This Season?"
                : "यस मौसममा के खेती गर्ने?"}
            </h2>

            <p>
              {isEnglish
                ? "Explore general crop suggestions and farming guidance for different seasons."
                : "विभिन्न मौसमका लागि सामान्य बाली सुझाव र खेतीसम्बन्धी जानकारी हेर्नुहोस्।"}
            </p>
          </div>

          <div className="season-selector">
            {seasonalGuides.map((season) => (
              <button
                key={season.id}
                type="button"
                className={
                  selectedSeason === season.id ? "active-season" : ""
                }
                onClick={() => setSelectedSeason(season.id)}
              >
                {season.icon}{" "}
                {isEnglish ? season.name : season.nameNp}
              </button>
            ))}
          </div>

          {activeSeason && (
            <div className="season-detail">
              <div className="season-detail-icon">
                {activeSeason.icon}
              </div>

              <div className="season-detail-content">
                <h3>
                  {isEnglish
                    ? activeSeason.name
                    : activeSeason.nameNp}
                </h3>

                <h4>
                  {isEnglish ? "Suggested Crops" : "सुझाइएका बाली"}
                </h4>

                <p>
                  {isEnglish
                    ? activeSeason.crops
                    : activeSeason.cropsNp}
                </p>

                <h4>
                  {isEnglish ? "Farming Guidance" : "खेती सुझाव"}
                </h4>

                <p>
                  {isEnglish
                    ? activeSeason.guidance
                    : activeSeason.guidanceNp}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Search */}
        <div className="farming-controls">
          <input
            type="text"
            placeholder={
              isEnglish
                ? "Search farming tips..."
                : "कृषि सुझाव खोज्नुहोस्..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Filters */}
        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                selectedCategory === category ? "selected" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {isEnglish
                ? category
                : categoryNamesNp[category]}
            </button>
          ))}
        </div>

        {/* Farming Tips Cards */}
        <div className="tips-grid">
          {filteredTips.map((tip) => (
            <article className="tip-card" key={tip.id}>
              <div className="tip-icon">{tip.icon}</div>

              <span className="tip-category">
                {isEnglish
                  ? tip.category
                  : categoryNamesNp[tip.category]}
              </span>

              <h2>
                {isEnglish ? tip.title : tip.titleNp}
              </h2>

              <p>
                {isEnglish
                  ? tip.description
                  : tip.descriptionNp}
              </p>

              <span className="tip-footer">
                Smart Krish • Farmer Learning
              </span>
            </article>
          ))}
        </div>

        {filteredTips.length === 0 && (
          <p className="no-tips">
            {isEnglish
              ? "No farming tips found."
              : "कुनै कृषि सुझाव भेटिएन।"}
          </p>
        )}

        <p className="farming-note">
          {isEnglish
            ? "These are general educational suggestions, not location-specific agricultural advisories. Crop suitability depends on altitude, climate, soil and irrigation. Consult a local agriculture technician before making planting decisions."
            : "यी सामान्य शैक्षिक सुझावहरू हुन्, स्थानविशेषका कृषि सल्लाह होइनन्। बालीको उपयुक्तता उचाइ, हावापानी, माटो र सिँचाइमा निर्भर हुन्छ। खेतीको निर्णय गर्नुअघि स्थानीय कृषि प्राविधिकसँग सल्लाह लिनुहोस्।"}
        </p>
      </main>
    </div>
  );
}

export default FarmingTips;
