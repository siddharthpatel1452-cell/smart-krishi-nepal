
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Login() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isEnglish = language === "English";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const translations = {
    English: {
      heading: "Welcome Back!",
      intro: "Login to your Smart Krishi Nepal account.",
      email: "Email Address",
      password: "Password",
      login: "Login",
      loggingIn: "Logging in...",
      success: "Login successful!",
      error: "Login failed. Please check your details.",
      noAccount: "Don't have an account?",
      register: "Register",
      home: "Back to Home",
    },
    Nepali: {
      heading: "फेरि स्वागत छ!",
      intro: "आफ्नो स्मार्ट कृषि नेपाल खातामा लगइन गर्नुहोस्।",
      email: "इमेल ठेगाना",
      password: "पासवर्ड",
      login: "लगइन",
      loggingIn: "लगइन हुँदैछ...",
      success: "लगइन सफल भयो!",
      error: "लगइन असफल भयो। कृपया आफ्नो विवरण जाँच गर्नुहोस्।",
      noAccount: "खाता छैन?",
      register: "दर्ता गर्नुहोस्",
      home: "गृहपृष्ठमा फर्कनुहोस्",
    },
  };

  const t = translations[language] || translations.English;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "farmer",
        JSON.stringify(response.data.farmer)
      );

      setMessage(t.success);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || t.error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{t.heading}</h2>
        <p>{t.intro}</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder={t.email}
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder={t.password}
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? t.loggingIn : t.login}
          </button>
        </form>

        {message && <p>{message}</p>}

        <p className="auth-footer">
          {t.noAccount}{" "}
          <Link to="/register">{t.register}</Link>
        </p>

        <Link to="/" className="back-home">
          {t.home}
        </Link>
      </div>
    </div>
  );
}

export default Login;
