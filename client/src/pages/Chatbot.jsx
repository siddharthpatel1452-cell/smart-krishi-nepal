
import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Chatbot() {
  const { language } = useLanguage();
  const isEnglish = language === "English";

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const translations = {
    English: {
      subtitle: "Digital Farm Companion",
      dashboard: "← Dashboard",
      status: "AI FARMING ASSISTANT",
      heading: "Your farm has questions.",
      heading2: " Smart Krish has answers.",
      intro:
        "Get practical farming guidance, explore crop care and learn smarter agricultural practices. Ask in Nepali or English.",
      welcome: "What are we growing today?",
      welcomeText:
        "Tell me about your crops, soil, farming problems or agricultural plans.",
      suggestions: [
        "How can I improve rice production?",
        "Why are my tomato leaves turning yellow?",
        "Which fertilizer is suitable for wheat?",
        "How can I improve soil health?",
      ],
      you: "You",
      ai: "Smart Krish AI",
      thinking: "Thinking about your farm...",
      placeholder: "Ask Smart Krish about your farm...",
      ask: "Ask AI ↑",
      disclaimer:
        "AI-generated farming guidance. Verify important crop treatments and fertilizer recommendations with a local agricultural technician.",
      panelTitle: "Grow with knowledge.",
      panelText:
        "Better farming starts with better information. Ask questions and discover practical ways to care for your crops.",
      topics: "EXPLORE FARMING TOPICS",
      topic1: "🌾 Crop Management",
      topic2: "🧪 Fertilizer Guidance",
      topic3: "💧 Irrigation & Water",
      topic4: "🌿 Soil Health",
      topic5: "🍅 Plant Health",
      error:
        "Sorry, Smart Krish is temporarily unavailable. Please try again.",
    },

    Nepali: {
      subtitle: "तपाईंको डिजिटल कृषि साथी",
      dashboard: "← ड्यासबोर्ड",
      status: "एआई कृषि सहायक",
      heading: "तपाईंको खेतमा प्रश्नहरू छन्।",
      heading2: " स्मार्ट कृषिसँग उत्तरहरू छन्।",
      intro:
        "व्यावहारिक कृषि सुझावहरू पाउनुहोस्, बालीको हेरचाहबारे जान्नुहोस् र आधुनिक कृषि विधिहरू सिक्नुहोस्। नेपाली वा अंग्रेजीमा प्रश्न सोध्नुहोस्।",
      welcome: "आज के खेती गर्दै हुनुहुन्छ?",
      welcomeText:
        "आफ्नो बाली, माटो, खेतीका समस्या वा कृषि योजनाबारे बताउनुहोस्।",
      suggestions: [
        "धान उत्पादन कसरी बढाउन सकिन्छ?",
        "मेरो गोलभेडाको पात किन पहेँलो हुँदैछ?",
        "गहुँका लागि कुन मल उपयुक्त हुन्छ?",
        "माटोको गुणस्तर कसरी सुधार गर्ने?",
      ],
      you: "तपाईं",
      ai: "स्मार्ट कृषि एआई",
      thinking: "तपाईंको खेतबारे सोच्दैछु...",
      placeholder: "आफ्नो खेतीबारे स्मार्ट कृषिलाई सोध्नुहोस्...",
      ask: "एआईलाई सोध्नुहोस् ↑",
      disclaimer:
        "यो एआईद्वारा तयार गरिएको कृषि सुझाव हो। बाली उपचार र मलसम्बन्धी महत्त्वपूर्ण सुझावहरू स्थानीय कृषि प्राविधिकसँग पुष्टि गर्नुहोस्।",
      panelTitle: "ज्ञानसँगै खेती बढाउनुहोस्।",
      panelText:
        "राम्रो खेतीको सुरुवात सही जानकारीबाट हुन्छ। प्रश्न सोध्नुहोस् र आफ्नो बालीको हेरचाह गर्ने व्यावहारिक तरिकाहरू जान्नुहोस्।",
      topics: "कृषि विषयहरू अन्वेषण गर्नुहोस्",
      topic1: "🌾 बाली व्यवस्थापन",
      topic2: "🧪 मलसम्बन्धी सुझाव",
      topic3: "💧 सिँचाइ र पानी",
      topic4: "🌿 माटोको स्वास्थ्य",
      topic5: "🍅 बिरुवाको स्वास्थ्य",
      error:
        "माफ गर्नुहोस्, स्मार्ट कृषि अहिले अस्थायी रूपमा उपलब्ध छैन। कृपया फेरि प्रयास गर्नुहोस्।",
    },
  };

  const t = translations[language] || translations.English;

  const sendMessage = async (question = input) => {
    const text = question.trim();

    if (!text || loading) return;

    const history = messages.map((message) => ({
      role: message.role === "farmer" ? "user" : "model",
      text: message.text,
    }));

    setMessages((previous) => [
      ...previous,
      { role: "farmer", text },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/chat",
        {
          message: text,
          history,
        }
      );

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: response.data.reply,
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: error.response?.data?.message || t.error,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="krish-chat-page">
      <header className="krish-chat-header">
        <Link to="/dashboard" className="krish-brand">
          <span className="krish-brand-icon">🌱</span>
          <span>
            <strong>Smart Krish</strong>
            <small>{t.subtitle}</small>
          </span>
        </Link>

        <Link to="/dashboard" className="dashboard-link">
          {t.dashboard}
        </Link>
      </header>

      <main className="krish-chat-layout">
        <section className="krish-chat-main">
          <div className="krish-chat-intro">
            <span className="ai-status">
              <span className="status-dot"></span>
              {t.status}
            </span>

            <h1>
              {t.heading}
              <span>{t.heading2}</span>
            </h1>

            <p>{t.intro}</p>
          </div>

          <div className="krish-conversation">
            {messages.length === 0 ? (
              <div className="krish-welcome">
                <div className="welcome-leaf">🌿</div>

                <h2>{t.welcome}</h2>

                <p>{t.welcomeText}</p>

                <div className="krish-suggestions">
                  {t.suggestions.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => sendMessage(item)}
                      disabled={loading}
                    >
                      <span>🌱</span>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="krish-messages">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`krish-message ${
                      message.role === "farmer"
                        ? "farmer-message"
                        : "ai-message"
                    }`}
                  >
                    <div className="message-avatar">
                      {message.role === "farmer" ? "👨‍🌾" : "🌱"}
                    </div>

                    <div className="message-content">
                      <strong>
                        {message.role === "farmer" ? t.you : t.ai}
                      </strong>

                      <p>{message.text}</p>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="krish-message ai-message">
                    <div className="message-avatar">🌱</div>

                    <div className="message-content">
                      <strong>{t.ai}</strong>

                      <p className="typing-text">
                        {t.thinking}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <form
            className="krish-input-area"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              rows={2}
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
            >
              {loading ? "..." : t.ask}
            </button>
          </form>

          <p className="krish-disclaimer">
            {t.disclaimer}
          </p>
        </section>

        <aside className="krish-farm-panel">
          <div className="farm-panel-art">
            <span>🌾</span>
            <span>🌿</span>
            <span>🌱</span>
          </div>

          <h3>{t.panelTitle}</h3>

          <p>{t.panelText}</p>

          <div className="farm-topics">
            <h4>{t.topics}</h4>

            <div>{t.topic1}</div>
            <div>{t.topic2}</div>
            <div>{t.topic3}</div>
            <div>{t.topic4}</div>
            <div>{t.topic5}</div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default Chatbot;
