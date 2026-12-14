
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Register() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    province: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const translations = {
    English: {
      heading: "Create Farmer Account",
      intro: "Join Smart Krishi Nepal today.",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      province: "Select Province",
      password: "Password (minimum 6 characters)",
      register: "Register",
      creating: "Creating Account...",
      noAccount: "Already have an account?",
      login: "Login",
      home: "Back to Home",
      error: "Registration failed. Please try again.",
      provinces: [
        "Koshi Province",
        "Madhesh Province",
        "Bagmati Province",
        "Gandaki Province",
        "Lumbini Province",
        "Karnali Province",
        "Sudurpashchim Province",
      ],
    },

    Nepali: {
      heading: "किसान खाता खोल्नुहोस्",
      intro: "आजै स्मार्ट कृषि नेपालसँग जोडिनुहोस्।",
      fullName: "पूरा नाम",
      email: "इमेल ठेगाना",
      phone: "फोन नम्बर",
      province: "प्रदेश छान्नुहोस्",
      password: "पासवर्ड (कम्तीमा ६ अक्षर)",
      register: "दर्ता गर्नुहोस्",
      creating: "खाता बनाउँदैछ...",
      noAccount: "पहिले नै खाता छ?",
      login: "लगइन",
      home: "गृहपृष्ठमा फर्कनुहोस्",
      error: "दर्ता असफल भयो। कृपया फेरि प्रयास गर्नुहोस्।",
      provinces: [
        "कोशी प्रदेश",
        "मधेश प्रदेश",
        "बागमती प्रदेश",
        "गण्डकी प्रदेश",
        "लुम्बिनी प्रदेश",
        "कर्णाली प्रदेश",
        "सुदूरपश्चिम प्रदेश",
      ],
    },
  };

  const t = translations[language] || translations.English;

  const provinceValues = [
    "Koshi Province",
    "Madhesh Province",
    "Bagmati Province",
    "Gandaki Province",
    "Lumbini Province",
    "Karnali Province",
    "Sudurpashchim Province",
  ];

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
        "http://localhost:5000/api/auth/register",
        formData
      );

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 1500);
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
            type="text"
            name="fullName"
            placeholder={t.fullName}
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder={t.email}
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder={t.phone}
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <select
            name="province"
            value={formData.province}
            onChange={handleChange}
            required
          >
            <option value="">{t.province}</option>

            {provinceValues.map((province, index) => (
              <option key={province} value={province}>
                {t.provinces[index]}
              </option>
            ))}
          </select>

          <input
            type="password"
            name="password"
            placeholder={t.password}
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            required
          />

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? t.creating : t.register}
          </button>
        </form>

        {message && <p>{message}</p>}

        <p className="auth-footer">
          {t.noAccount}{" "}
          <Link to="/login">{t.login}</Link>
        </p>

        <Link to="/" className="back-home">
          {t.home}
        </Link>
      </div>
    </div>
  );
}

export default Register;
