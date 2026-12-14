
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function CropDisease() {
  const { language } = useLanguage();
  const isEnglish = language === "English";

  const [cropName, setCropName] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const crops = [
    { value: "Rice", en: "Rice", np: "धान" },
    { value: "Wheat", en: "Wheat", np: "गहुँ" },
    { value: "Maize", en: "Maize", np: "मकै" },
    { value: "Tomato", en: "Tomato", np: "गोलभेंडा" },
    { value: "Potato", en: "Potato", np: "आलु" },
    { value: "Other", en: "Other", np: "अन्य" },
    {
      value: "Unknown",
      en: "I don't know - identify automatically",
      np: "मलाई थाहा छैन - आफैं पहिचान गर्नुहोस्",
    },
  ];

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError(
        isEnglish
          ? "Please select a JPG, PNG or WEBP image."
          : "कृपया JPG, PNG वा WEBP तस्बिर छान्नुहोस्।"
      );
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError(
        isEnglish
          ? "Image size must be less than 5 MB."
          : "तस्बिरको आकार ५ MB भन्दा कम हुनुपर्छ।"
      );
      e.target.value = "";
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setAnalysis("");
    setError("");
  };

  const analyzeCrop = async () => {
    if (!cropName) {
      setError(
        isEnglish
          ? "Please select your crop first."
          : "कृपया पहिले आफ्नो बाली छान्नुहोस्।"
      );
      return;
    }

    if (!image) {
      setError(
        isEnglish
          ? "Please upload a crop image first."
          : "कृपया पहिले बालीको तस्बिर अपलोड गर्नुहोस्।"
      );
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis("");

    const formData = new FormData();
    formData.append("image", image);
    formData.append(
      "cropName",
      cropName === "Unknown" ? "" : cropName
    );
    formData.append("language", language);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/disease/detect",
        formData
      );

      setAnalysis(response.data.analysis);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (isEnglish
            ? "Unable to analyze image. Please try again."
            : "तस्बिर विश्लेषण गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।")
      );
    } finally {
      setLoading(false);
    }
  };

  const resetPage = () => {
    setImage(null);
    setPreview("");
    setCropName("");
    setAnalysis("");
    setError("");
  };

  return (
    <div className="disease-page">
      <header className="disease-header">
        <Link to="/dashboard" className="disease-brand">
          🌱 Smart Krishi
        </Link>

        <Link to="/dashboard" className="disease-back">
          ← {isEnglish ? "Dashboard" : "ड्यासबोर्ड"}
        </Link>
      </header>

      <main className="disease-container">
        <div className="disease-intro">
          <span className="disease-tag">
            {isEnglish
              ? "AI PLANT HEALTH ANALYSIS"
              : "AI बिरुवा स्वास्थ्य विश्लेषण"}
          </span>

          <h1>
            {isEnglish
              ? "Protect your crops."
              : "आफ्नो बालीको सुरक्षा गर्नुहोस्।"}

            <span>
              {isEnglish
                ? " Grow with confidence."
                : " आत्मविश्वासका साथ खेती गर्नुहोस्।"}
            </span>
          </h1>

          <p>
            {isEnglish
              ? "Select your crop and upload a photograph of an affected plant. Smart Krishi AI will analyze visible symptoms and suggest possible next steps."
              : "आफ्नो बाली छान्नुहोस् र रोग लागेको बिरुवाको तस्बिर अपलोड गर्नुहोस्। Smart Krishi AI ले लक्षणहरूको विश्लेषण गरी सम्भावित उपायहरू सुझाव दिनेछ।"}
          </p>
        </div>

        <section className="disease-upload-card">
          <div className="upload-heading">
            <h2>
              {isEnglish
                ? "Select your crop"
                : "आफ्नो बाली छान्नुहोस्"}
            </h2>

            <p>
              {isEnglish
                ? "Choose the crop you want to analyze."
                : "विश्लेषण गर्न चाहेको बाली छान्नुहोस्।"}
            </p>
          </div>

          <select
            className="disease-crop-select"
            value={cropName}
            onChange={(e) => {
              setCropName(e.target.value);
              setAnalysis("");
              setError("");
            }}
          >
            <option value="">
              {isEnglish ? "Select a crop" : "बाली छान्नुहोस्"}
            </option>

            {crops.map((crop) => (
              <option key={crop.value} value={crop.value}>
                {isEnglish ? crop.en : crop.np}
              </option>
            ))}
          </select>

          <div className="upload-heading">
            <h2>
              {isEnglish
                ? "Upload your crop image"
                : "आफ्नो बालीको तस्बिर अपलोड गर्नुहोस्"}
            </h2>

            <p>
              {isEnglish
                ? "Choose a clear photograph of the affected plant."
                : "रोग लागेको बिरुवाको स्पष्ट तस्बिर छान्नुहोस्।"}
            </p>
          </div>

          <label className="disease-upload-box">
            {preview ? (
              <img src={preview} alt="Selected crop" />
            ) : (
              <div className="upload-placeholder">
                <span>📸</span>

                <h3>
                  {isEnglish
                    ? "Choose a crop photograph"
                    : "बालीको तस्बिर छान्नुहोस्"}
                </h3>

                <p>
                  {isEnglish
                    ? "Click here to browse your device"
                    : "आफ्नो उपकरणबाट तस्बिर छान्न यहाँ क्लिक गर्नुहोस्"}
                </p>

                <small>
                  {isEnglish
                    ? "JPG, PNG or WEBP · Maximum 5 MB"
                    : "JPG, PNG वा WEBP · अधिकतम ५ MB"}
                </small>
              </div>
            )}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              hidden
            />
          </label>

          {image && (
            <div className="selected-image">
              <span>📄 {image.name}</span>

              <button type="button" onClick={resetPage}>
                {isEnglish ? "Remove image" : "तस्बिर हटाउनुहोस्"}
              </button>
            </div>
          )}

          {error && <p className="disease-error">{error}</p>}

          <button
            className="analyze-button"
            onClick={analyzeCrop}
            disabled={!image || !cropName || loading}
          >
            {loading
              ? isEnglish
                ? "Analyzing your crop..."
                : "बालीको विश्लेषण हुँदैछ..."
              : isEnglish
                ? "🔍 Analyze Crop"
                : "🔍 बाली विश्लेषण गर्नुहोस्"}
          </button>
        </section>

        {loading && (
          <div className="disease-loading">
            🌿{" "}
            {isEnglish
              ? "Smart Krishi is examining your crop photograph..."
              : "Smart Krishi ले तपाईंको बालीको तस्बिर जाँच गर्दैछ..."}
          </div>
        )}

        {analysis && (
          <section className="disease-result">
            <div className="result-heading">
              <span>🌱</span>

              <div>
                <h2>
                  {isEnglish
                    ? "Crop Health Analysis"
                    : "बाली स्वास्थ्य विश्लेषण"}
                </h2>

                <p>
                  {isEnglish
                    ? "AI-generated analysis of your photograph"
                    : "तपाईंको तस्बिरको AI द्वारा गरिएको विश्लेषण"}
                </p>
              </div>
            </div>

            <div className="result-content">
              {analysis}
            </div>

            <button className="analyze-again" onClick={resetPage}>
              {isEnglish
                ? "Analyze Another Image"
                : "अर्को तस्बिर विश्लेषण गर्नुहोस्"}
            </button>
          </section>
        )}

        <div className="disease-warning">
          <strong>
            ⚠️{" "}
            {isEnglish
              ? "Important agricultural guidance"
              : "महत्त्वपूर्ण कृषि सुझाव"}
          </strong>

          <p>
            {isEnglish
              ? "AI analysis is not a confirmed diagnosis. Image-based results can be inaccurate. Consult a local agricultural technician before applying pesticides or other treatments."
              : "AI विश्लेषण निश्चित निदान होइन। तस्बिरमा आधारित नतिजा गलत हुन सक्छ। विषादी वा अन्य उपचार प्रयोग गर्नुअघि स्थानीय कृषि प्राविधिकसँग परामर्श गर्नुहोस्।"}
          </p>
        </div>
      </main>
    </div>
  );
}

export default CropDisease;
