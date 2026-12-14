
import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Home() {
  const { language } = useLanguage();
  const translations = {
    English: {
      home: "Home",
      about: "About",
      services: "Services",
      contact: "Contact",
      heroTag: "Smart Technology for Better Farming",
      heroTitle: "Empowering Farmers,",
      heroHighlight: " Growing Nepal.",
      heroDescription:
        "Smart Krishi Nepal brings modern technology to agriculture. Get AI-powered farming guidance, weather updates, crop disease assistance and access to agricultural markets.",
      explore: "Explore Services",
      join: "Join as Farmer",
      provinces: "Provinces",
      smartFarming: "Smart Farming",
      digitalAccess: "Digital Access",
      whatWeOffer: "WHAT WE OFFER",
      servicesTitle: "Smart Solutions for Every Farmer",
      servicesDescription:
        "Technology-based agricultural services to help farmers improve productivity and make better decisions.",
      aiAssistant: "AI Krishi Assistant",
      aiDescription:
        "Ask farming questions and get AI-powered agricultural guidance in Nepali and English.",
      weather: "Weather Updates",
      weatherDescription:
        "Get weather information and useful farming guidance for your local area.",
      disease: "Crop Disease Detection",
      diseaseDescription:
        "Upload crop images to receive AI-assisted disease identification and possible solutions.",
      marketplace: "Agri Marketplace",
      marketplaceDescription:
        "Connect farmers with buyers and explore agricultural products and market opportunities.",
      aboutProject: "ABOUT OUR PROJECT",
      aboutTitle: "Building a Smarter Agricultural Future for Nepal",
      aboutDescription:
        "Smart Krishi Nepal is a digital agriculture platform designed to support farmers across Nepal with modern technology.",
      aboutDescription2:
        "Our goal is to make agricultural information, AI assistance, weather updates and market opportunities more accessible to farmers.",
      getStarted: "Get Started",
      growTogether: "Let's Grow Together 🌱",
      contactDescription:
        "Join Smart Krishi Nepal and take a step towards smarter farming.",
      createAccount: "Create Your Account",
      tagline: "Empowering Farmers, Growing Nepal.",
      copyright: "© 2026 Smart Krishi Nepal. All rights reserved.",
      login: "Login",
      register: "Register",
    },

    Nepali: {
      home: "गृहपृष्ठ",
      about: "हाम्रो बारेमा",
      services: "सेवाहरू",
      contact: "सम्पर्क",
      heroTag: "उन्नत कृषिका लागि स्मार्ट प्रविधि",
      heroTitle: "किसानलाई सशक्त बनाउँदै,",
      heroHighlight: " नेपाललाई समृद्ध बनाउँदै।",
      heroDescription:
        "स्मार्ट कृषि नेपालले कृषिमा आधुनिक प्रविधि ल्याउँछ। एआईमा आधारित कृषि सुझाव, मौसम अपडेट, बाली रोगसम्बन्धी सहायता र कृषि बजारको जानकारी प्राप्त गर्नुहोस्।",
      explore: "सेवाहरू हेर्नुहोस्",
      join: "किसानको रूपमा जोडिनुहोस्",
      provinces: "प्रदेश",
      smartFarming: "स्मार्ट कृषि",
      digitalAccess: "डिजिटल पहुँच",
      whatWeOffer: "हाम्रा सेवाहरू",
      servicesTitle: "हरेक किसानका लागि स्मार्ट समाधान",
      servicesDescription:
        "किसानको उत्पादन बढाउन र राम्रो निर्णय लिन सहयोग गर्ने प्रविधिमा आधारित कृषि सेवाहरू।",
      aiAssistant: "एआई कृषि सहायक",
      aiDescription:
        "नेपाली र अंग्रेजीमा कृषि सम्बन्धी प्रश्न सोध्नुहोस् र एआईबाट कृषि सुझाव प्राप्त गर्नुहोस्।",
      weather: "मौसम अपडेट",
      weatherDescription:
        "आफ्नो स्थानीय क्षेत्रको मौसम जानकारी र उपयोगी कृषि सुझाव प्राप्त गर्नुहोस्।",
      disease: "बाली रोग पहिचान",
      diseaseDescription:
        "बालीको फोटो अपलोड गरेर सम्भावित रोग पहिचान र समाधानका सुझाव प्राप्त गर्नुहोस्।",
      marketplace: "कृषि बजार",
      marketplaceDescription:
        "किसानलाई खरिदकर्तासँग जोड्नुहोस् र कृषि उत्पादन तथा बजारका अवसरहरू खोज्नुहोस्।",
      aboutProject: "हाम्रो परियोजनाको बारेमा",
      aboutTitle: "नेपालको कृषि भविष्यलाई अझ स्मार्ट बनाउँदै",
      aboutDescription:
        "स्मार्ट कृषि नेपाल आधुनिक प्रविधिमार्फत नेपालभरका किसानलाई सहयोग गर्न बनाइएको डिजिटल कृषि प्लेटफर्म हो।",
      aboutDescription2:
        "हाम्रो उद्देश्य कृषि जानकारी, एआई सहायता, मौसम अपडेट र बजारका अवसरहरू किसानका लागि सहज रूपमा उपलब्ध गराउनु हो।",
      getStarted: "सुरु गर्नुहोस्",
      growTogether: "सँगै अघि बढौँ 🌱",
      contactDescription:
        "स्मार्ट कृषि नेपालसँग जोडिनुहोस् र स्मार्ट कृषितर्फ एक कदम अगाडि बढ्नुहोस्।",
      createAccount: "आफ्नो खाता बनाउनुहोस्",
      tagline: "किसानलाई सशक्त बनाउँदै, नेपाललाई समृद्ध बनाउँदै।",
      copyright: "© २०२६ स्मार्ट कृषि नेपाल। सर्वाधिकार सुरक्षित।",
      login: "लगइन",
      register: "दर्ता गर्नुहोस्",
    },
  };

  const t = translations[language];

  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">🌱 Smart Krishi Nepal</div>

        <div className="nav-links">
          <a href="#home">{t.home}</a>
          <a href="#about">{t.about}</a>
          <a href="#services">{t.services}</a>
          <a href="#contact">{t.contact}</a>
        </div>

        <div className="nav-actions">
          

          <Link to="/login" className="login-btn">
            {t.login}
          </Link>

          <Link to="/register" className="register-btn">
            {t.register}
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">{t.heroTag}</span>

          <h1>
            {t.heroTitle}
            <span>{t.heroHighlight}</span>
          </h1>

          <p>{t.heroDescription}</p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              {t.explore}
            </a>

            <Link to="/register" className="secondary-btn">
              {t.join}
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h2>7</h2>
              <p>{t.provinces}</p>
            </div>

            <div>
              <h2>AI</h2>
              <p>{t.smartFarming}</p>
            </div>

            <div>
              <h2>24/7</h2>
              <p>{t.digitalAccess}</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
            alt="Green agricultural farmland"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <div className="section-heading">
          <span>{t.whatWeOffer}</span>
          <h2>{t.servicesTitle}</h2>
          <p>{t.servicesDescription}</p>
        </div>

        <div className="service-container">
          <div className="service-card">
            <div className="service-icon">🤖</div>
            <h3>{t.aiAssistant}</h3>
            <p>{t.aiDescription}</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🌦️</div>
            <h3>{t.weather}</h3>
            <p>{t.weatherDescription}</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🌿</div>
            <h3>{t.disease}</h3>
            <p>{t.diseaseDescription}</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🛒</div>
            <h3>{t.marketplace}</h3>
            <p>{t.marketplaceDescription}</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=1000"
            alt="Farmer working in a green field"
          />
        </div>

        <div className="about-content">
          <span>{t.aboutProject}</span>

          <h2>{t.aboutTitle}</h2>

          <p>{t.aboutDescription}</p>

          <p>{t.aboutDescription2}</p>

          <Link to="/register" className="primary-btn">
            {t.getStarted}
          </Link>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>{t.growTogether}</h2>
        <p>{t.contactDescription}</p>

        <Link to="/register" className="primary-btn">
          {t.createAccount}
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h3>🌱 Smart Krishi Nepal</h3>
        <p>{t.tagline}</p>
        <p>{t.copyright}</p>
      </footer>
    </div>
  );
}

export default Home;
