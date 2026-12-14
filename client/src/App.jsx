
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Chatbot from "./pages/Chatbot";
import CropDisease from "./pages/CropDisease";
import FarmingTips from "./pages/FarmingTips";
import FarmerProfile from "./pages/FarmerProfile";
import MarketPrices from "./pages/MarketPrices";

import "./App.css";

function GlobalLanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="global-language-switcher">
      <span>🌐</span>

      <select
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        aria-label="Select website language"
      >
        <option value="English">English</option>
        <option value="Nepali">नेपाली</option>
      </select>
    </div>
  );
}

function AppContent() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/crop-disease" element={<CropDisease />} />
        <Route path="/farming-tips" element={<FarmingTips />} />
        <Route path="/profile" element={<FarmerProfile />} />
        <Route path="/farmer-profile" element={<FarmerProfile />} />
        <Route path="/market-prices" element={<MarketPrices />} />
      </Routes>

      <GlobalLanguageSwitcher />
    </BrowserRouter>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
