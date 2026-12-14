
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./FarmerProfile.css";
import { useLanguage } from "../context/LanguageContext";

const API_URL = "http://localhost:5000/api/farmer/profile";
const PHOTO_API_URL = "http://localhost:5000/api/farmer/profile/photo";

const provinces = [
  { en: "Koshi Province", np: "कोशी प्रदेश" },
  { en: "Madhesh Province", np: "मधेश प्रदेश" },
  { en: "Bagmati Province", np: "बागमती प्रदेश" },
  { en: "Gandaki Province", np: "गण्डकी प्रदेश" },
  { en: "Lumbini Province", np: "लुम्बिनी प्रदेश" },
  { en: "Karnali Province", np: "कर्णाली प्रदेश" },
  { en: "Sudurpashchim Province", np: "सुदूरपश्चिम प्रदेश" },
];

const districtsByProvince = {
  "Koshi Province": [
    ["Bhojpur", "भोजपुर"], ["Dhankuta", "धनकुटा"],
    ["Ilam", "इलाम"], ["Jhapa", "झापा"],
    ["Khotang", "खोटाङ"], ["Morang", "मोरङ"],
    ["Okhaldhunga", "ओखलढुङ्गा"], ["Panchthar", "पाँचथर"],
    ["Sankhuwasabha", "संखुवासभा"], ["Solukhumbu", "सोलुखुम्बु"],
    ["Sunsari", "सुनसरी"], ["Taplejung", "ताप्लेजुङ"],
    ["Terhathum", "तेह्रथुम"], ["Udayapur", "उदयपुर"],
  ],
  "Madhesh Province": [
    ["Bara", "बारा"], ["Dhanusha", "धनुषा"],
    ["Mahottari", "महोत्तरी"], ["Parsa", "पर्सा"],
    ["Rautahat", "रौतहट"], ["Saptari", "सप्तरी"],
    ["Sarlahi", "सर्लाही"], ["Siraha", "सिराहा"],
  ],
  "Bagmati Province": [
    ["Bhaktapur", "भक्तपुर"], ["Chitwan", "चितवन"],
    ["Dhading", "धादिङ"], ["Dolakha", "दोलखा"],
    ["Kathmandu", "काठमाडौं"], ["Kavrepalanchok", "काभ्रेपलाञ्चोक"],
    ["Lalitpur", "ललितपुर"], ["Makwanpur", "मकवानपुर"],
    ["Nuwakot", "नुवाकोट"], ["Ramechhap", "रामेछाप"],
    ["Rasuwa", "रसुवा"], ["Sindhuli", "सिन्धुली"],
    ["Sindhupalchok", "सिन्धुपाल्चोक"],
  ],
  "Gandaki Province": [
    ["Baglung", "बागलुङ"], ["Gorkha", "गोरखा"],
    ["Kaski", "कास्की"], ["Lamjung", "लमजुङ"],
    ["Manang", "मनाङ"], ["Mustang", "मुस्ताङ"],
    ["Myagdi", "म्याग्दी"], ["Nawalpur", "नवलपुर"],
    ["Parbat", "पर्वत"], ["Syangja", "स्याङ्जा"],
    ["Tanahun", "तनहुँ"],
  ],
  "Lumbini Province": [
    ["Arghakhanchi", "अर्घाखाँची"], ["Banke", "बाँके"],
    ["Bardiya", "बर्दिया"], ["Dang", "दाङ"],
    ["Gulmi", "गुल्मी"], ["Kapilvastu", "कपिलवस्तु"],
    ["Palpa", "पाल्पा"], ["Pyuthan", "प्यूठान"],
    ["Rolpa", "रोल्पा"], ["Rukum East", "रुकुम पूर्व"],
    ["Rupandehi", "रुपन्देही"], ["Nawalparasi West", "नवलपरासी पश्चिम"],
  ],
  "Karnali Province": [
    ["Dailekh", "दैलेख"], ["Dolpa", "डोल्पा"],
    ["Humla", "हुम्ला"], ["Jajarkot", "जाजरकोट"],
    ["Jumla", "जुम्ला"], ["Kalikot", "कालिकोट"],
    ["Mugu", "मुगु"], ["Rukum West", "रुकुम पश्चिम"],
    ["Salyan", "सल्यान"], ["Surkhet", "सुर्खेत"],
  ],
  "Sudurpashchim Province": [
    ["Achham", "अछाम"], ["Baitadi", "बैतडी"],
    ["Bajhang", "बझाङ"], ["Bajura", "बाजुरा"],
    ["Dadeldhura", "डडेलधुरा"], ["Darchula", "दार्चुला"],
    ["Doti", "डोटी"], ["Kailali", "कैलाली"],
    ["Kanchanpur", "कञ्चनपुर"],
  ],
};

const cropOptions = [
  "Rice", "Wheat", "Maize", "Millet", "Potato", "Tomato",
  "Mustard", "Sugarcane", "Pulses", "Vegetables", "Fruits", "Other",
];

const cropTranslations = {
  Rice: "धान",
  Wheat: "गहुँ",
  Maize: "मकै",
  Millet: "कोदो",
  Potato: "आलु",
  Tomato: "गोलभेंडा",
  Mustard: "तोरी",
  Sugarcane: "उखु",
  Pulses: "दलहन",
  Vegetables: "तरकारी",
  Fruits: "फलफूल",
  Other: "अन्य",
};

const landUnits = ["Ropani", "Bigha", "Kattha", "Dhur", "Acre", "Hectare"];

const landUnitTranslations = {
  Ropani: "रोपनी",
  Bigha: "बिघा",
  Kattha: "कट्ठा",
  Dhur: "धुर",
  Acre: "एकड",
  Hectare: "हेक्टर",
};

function FarmerProfile() {
  const { language } = useLanguage();
  const isEnglish = language === "English";

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    province: "",
    district: "",
    farmSize: "",
    landUnit: "",
    mainCrops: [],
    farmingExperience: "",
  });

  const availableDistricts = districtsByProvince[form.province] || [];

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("Please log in again.");

        const response = await fetch(API_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile.");
        }

        setProfile(data.farmer);

        setForm({
          fullName: data.farmer.fullName || "",
          email: data.farmer.email || "",
          phone: data.farmer.phone || "",
          province: data.farmer.province || "",
          district: data.farmer.district || "",
          farmSize: data.farmer.farmSize ?? "",
          landUnit: data.farmer.landUnit || "",
          mainCrops: data.farmer.mainCrops || [],
          farmingExperience: data.farmer.farmingExperience ?? "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleProvinceChange = (e) => {
    const province = e.target.value;

    setForm((previous) => ({
      ...previous,
      province,
      district: "",
    }));
  };

  const handleCropChange = (crop) => {
    setForm((previous) => ({
      ...previous,
      mainCrops: previous.mainCrops.includes(crop)
        ? previous.mainCrops.filter((item) => item !== crop)
        : [...previous.mainCrops, crop],
    }));
  };

  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setMessage("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG, or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }

    setSelectedPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handlePhotoUpload = async () => {
    if (!selectedPhoto) return;

    setUploading(true);
    setError("");
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Please log in again.");

      const formData = new FormData();
      formData.append("profilePhoto", selectedPhoto);

      const response = await fetch(PHOTO_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Photo upload failed.");
      }

      setProfile((previous) => ({
        ...previous,
        profilePhoto: data.profilePhoto,
      }));

      setSelectedPhoto(null);
      setPhotoPreview("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setMessage(data.message || "Profile photo uploaded successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Please log in again.");

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fullName: form.fullName,
          phone: form.phone,
          province: form.province,
          district: form.district,
          farmSize: form.farmSize,
          landUnit: form.landUnit,
          mainCrops: form.mainCrops,
          farmingExperience: form.farmingExperience,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed.");
      }

      setProfile(data.farmer);

      setForm((previous) => ({
        ...previous,
        fullName: data.farmer.fullName,
        email: data.farmer.email,
        phone: data.farmer.phone,
        province: data.farmer.province,
        district: data.farmer.district || "",
        farmSize: data.farmer.farmSize ?? "",
        landUnit: data.farmer.landUnit || "",
        mainCrops: data.farmer.mainCrops || [],
        farmingExperience: data.farmer.farmingExperience ?? "",
      }));

      const storedFarmer = JSON.parse(
        localStorage.getItem("farmer") || "{}"
      );

      localStorage.setItem(
        "farmer",
        JSON.stringify({
          ...storedFarmer,
          fullName: data.farmer.fullName,
          email: data.farmer.email,
          phone: data.farmer.phone,
          province: data.farmer.province,
          district: data.farmer.district,
        })
      );

      setMessage(data.message || "Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        {isEnglish ? "Loading your profile..." : "प्रोफाइल लोड हुँदैछ..."}
      </div>
    );
  }

  return (
    <div className="farmer-profile-page">
      <nav className="profile-nav">
        <Link to="/dashboard" className="profile-logo">
          🌱 Smart Krishi
        </Link>

        <Link to="/dashboard" className="profile-back">
          ← {isEnglish ? "Dashboard" : "ड्यासबोर्ड"}
        </Link>
      </nav>

      <main className="profile-container">
        <header className="profile-heading">
          <span>👨‍🌾 SMART KRISHI</span>

          <h1>
            {isEnglish ? "Farmer Profile" : "किसान प्रोफाइल"}
          </h1>

          <p>
            {isEnglish
              ? "Manage your personal details and farming information."
              : "आफ्नो व्यक्तिगत विवरण र खेतीसम्बन्धी जानकारी व्यवस्थापन गर्नुहोस्।"}
          </p>
        </header>

        {error && <div className="profile-alert error">{error}</div>}
        {message && <div className="profile-alert success">{message}</div>}

        {profile && (
          <div className="profile-account-card">
            <div className="profile-photo-area">
              <div className="profile-avatar">
                {photoPreview || profile.profilePhoto ? (
                  <img
                    src={photoPreview || profile.profilePhoto}
                    alt="Farmer profile"
                    className="profile-avatar-image"
                  />
                ) : (
                  "👨‍🌾"
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoSelect}
                hidden
              />

              <button
                type="button"
                className="profile-photo-button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                {isEnglish ? "Choose Photo" : "फोटो छान्नुहोस्"}
              </button>

              {selectedPhoto && (
                <button
                  type="button"
                  className="profile-photo-upload-button"
                  onClick={handlePhotoUpload}
                  disabled={uploading}
                >
                  {uploading
                    ? isEnglish ? "Uploading..." : "अपलोड हुँदैछ..."
                    : isEnglish ? "Upload Photo" : "फोटो अपलोड गर्नुहोस्"}
                </button>
              )}

              <small>
                {isEnglish
                  ? "JPG, PNG or WEBP • Maximum 5 MB"
                  : "JPG, PNG वा WEBP • अधिकतम ५ MB"}
              </small>
            </div>

            <div>
              <h2>{profile.fullName}</h2>
              <p>{profile.email}</p>
              <span>
                {isEnglish ? "Registered farmer" : "दर्ता गरिएको किसान"}
              </span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="profile-form">
          <section className="profile-section">
            <h2>
              👤 {isEnglish ? "Personal Information" : "व्यक्तिगत जानकारी"}
            </h2>

            <div className="profile-form-grid">
              <label>
                {isEnglish ? "Full Name" : "पूरा नाम"}
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                {isEnglish ? "Email Address" : "इमेल ठेगाना"}
                <input type="email" value={form.email} readOnly disabled />
              </label>

              <label>
                {isEnglish ? "Phone Number" : "फोन नम्बर"}
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
          </section>

          <section className="profile-section">
            <h2>
              📍 {isEnglish ? "Location Information" : "स्थानसम्बन्धी जानकारी"}
            </h2>

            <div className="profile-form-grid">
              <label>
                {isEnglish ? "Province" : "प्रदेश"}
                <select
                  name="province"
                  value={form.province}
                  onChange={handleProvinceChange}
                  required
                >
                  <option value="">
                    {isEnglish ? "Select Province" : "प्रदेश छान्नुहोस्"}
                  </option>

                  {provinces.map((province) => (
                    <option key={province.en} value={province.en}>
                      {isEnglish ? province.en : province.np}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                {isEnglish ? "District" : "जिल्ला"}
                <select
                  name="district"
                  value={form.district}
                  onChange={handleChange}
                  disabled={!form.province}
                  required
                >
                  <option value="">
                    {!form.province
                      ? isEnglish ? "Select a province first" : "पहिले प्रदेश छान्नुहोस्"
                      : isEnglish ? "Select District" : "जिल्ला छान्नुहोस्"}
                  </option>

                  {availableDistricts.map(([english, nepali]) => (
                    <option key={english} value={english}>
                      {isEnglish ? english : nepali}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className="profile-section">
            <h2>
              🌾 {isEnglish ? "Farm Information" : "खेतीसम्बन्धी जानकारी"}
            </h2>

            <div className="profile-form-grid">
              <label>
                {isEnglish ? "Farm Size" : "खेतको क्षेत्रफल"}
                <input
                  type="number"
                  name="farmSize"
                  min="0"
                  step="any"
                  value={form.farmSize}
                  onChange={handleChange}
                  placeholder="e.g. 2"
                />
              </label>

              <label>
                {isEnglish ? "Land Unit" : "जग्गाको एकाइ"}
                <select
                  name="landUnit"
                  value={form.landUnit}
                  onChange={handleChange}
                >
                  <option value="">
                    {isEnglish ? "Select Unit" : "एकाइ छान्नुहोस्"}
                  </option>

                  {landUnits.map((unit) => (
                    <option key={unit} value={unit}>
                      {isEnglish ? unit : landUnitTranslations[unit] || unit}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                {isEnglish
                  ? "Farming Experience (Years)"
                  : "खेतीको अनुभव (वर्ष)"}
                <input
                  type="number"
                  name="farmingExperience"
                  min="0"
                  step="1"
                  value={form.farmingExperience}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                />
              </label>
            </div>

            <div className="crop-selection">
              <h3>
                {isEnglish ? "Select Your Main Crops" : "मुख्य बाली छान्नुहोस्"}
              </h3>

              <div className="crop-options">
                {cropOptions.map((crop) => (
                  <label key={crop} className="crop-option">
                    <input
                      type="checkbox"
                      checked={form.mainCrops.includes(crop)}
                      onChange={() => handleCropChange(crop)}
                    />
                    {isEnglish ? crop : cropTranslations[crop] || crop}
                  </label>
                ))}
              </div>
            </div>
          </section>

          {profile?.createdAt && (
            <p className="profile-registered">
              {isEnglish ? "Member since: " : "सदस्य बनेको मिति: "}
              {new Date(profile.createdAt).toLocaleDateString(
                isEnglish ? "en-IN" : "ne-NP"
              )}
            </p>
          )}

          <button
            type="submit"
            className="profile-save-button"
            disabled={saving}
          >
            {saving
              ? isEnglish ? "Saving..." : "सेभ हुँदैछ..."
              : isEnglish ? "Save Profile" : "प्रोफाइल सेभ गर्नुहोस्"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default FarmerProfile;
