import React, { useState, useEffect, useRef } from "react";

export default function App() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState({
    name: "Shubham Kumar",
    email: "shubham@example.com",
  });
  const [activeTab, setActiveTab] = useState("dashboard");
  const [userLevel, setUserLevel] = useState(1);
  const [levelProgress, setLevelProgress] = useState(0);
  const [difficulty, setDifficulty] = useState("Simple");
  const [selectedLanguage, setSelectedLanguage] = useState("hi-IN");
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [activeBook, setActiveBook] = useState(null);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [activePuzzle, setActivePuzzle] = useState(null);
  const [puzzleAnswer, setPuzzleAnswer] = useState("");

  // Mascot welcome character
  const [showMascot, setShowMascot] = useState(false);

  // AI Study Buddy assistant
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantMessages, setAssistantMessages] = useState([]);
  const [assistantInput, setAssistantInput] = useState("");
  const [assistantLoading, setAssistantLoading] = useState(false);
  const assistantScrollRef = useRef(null);

  const languages = [
    { code: "en-US", name: "English" },
    { code: "hi-IN", name: "हिन्दी (Hindi)" },
    { code: "ur-IN", name: "اردو (Urdu)" },
    { code: "mr-IN", name: "मराठी (Marathi)" },
    { code: "ta-IN", name: "தமிழ் (Tamil)" },
  ];

  const levels = [
    { name: "Simple", threshold: 0 },
    { name: "Moderate", threshold: 1 },
    { name: "Hard", threshold: 2 },
    { name: "Extreme", threshold: 3 },
    { name: "God Level", threshold: 4 },
  ];

  const uiTexts = {
    "en-US": {
      dashboard: "Dashboard",
      books: "Engineering Quotes & Stories",
      quiz: "Real Animal Quiz",
      words: "Word Finder",
      puzzle: "Number Puzzle",
      welcome: "Welcome back",
      assistantTitle: "Study Buddy AI",
      assistantPlaceholder: "Ask me anything about your studies...",
      assistantEmpty:
        "Stuck on a concept, a bug, or homework? Ask me anything!",
      assistantThinking: "Thinking...",
      send: "Send",
    },
    "hi-IN": {
      dashboard: "डैशबोर्ड",
      books: "इंजीनियरिंग कोट्स और कहानियां",
      quiz: "रियल एनिमल क्विज़",
      words: "वर्ड फाइंडर",
      puzzle: "नंबर पज़ल",
      welcome: "वापस स्वागत है",
      assistantTitle: "स्टडी बडी AI",
      assistantPlaceholder: "पढ़ाई से जुड़ा कुछ भी पूछें...",
      assistantEmpty:
        "कोई कॉन्सेप्ट, बग या होमवर्क में अटके हैं? कुछ भी पूछें!",
      assistantThinking: "सोच रहा हूं...",
      send: "भेजें",
    },
    "ur-IN": {
      dashboard: "ڈैش بورڈ",
      books: "انجینئرنگ کی کہانیاں",
      quiz: "جانوروں کا کوئز",
      words: "ورڈ فائنڈر",
      puzzle: "نمبر پہیلی",
      welcome: "خوش آمدید",
      assistantTitle: "اسٹڈی بڈی AI",
      assistantPlaceholder: "پڑھائی سے متعلق کچھ بھی پوچھیں...",
      assistantEmpty: "کسی موضوع، بگ یا ہوم ورک میں پھنسے ہیں؟ کچھ بھی پوچھیں!",
      assistantThinking: "سوچ رہا ہوں...",
      send: "بھیجیں",
    },
    "mr-IN": {
      dashboard: "डॅशबोर्ड",
      books: "अभियांत्रिकी कोट्स",
      quiz: "प्राणी क्विझ",
      words: "शब्द शोधक",
      puzzle: "संख्या कोडे",
      welcome: "पुन्हा स्वागत आहे",
      assistantTitle: "स्टडी बडी AI",
      assistantPlaceholder: "अभ्यासाबद्दल काहीही विचारा...",
      assistantEmpty:
        "एखाद्या संकल्पनेत, बगमध्ये किंवा गृहपाठात अडकलात? काहीही विचारा!",
      assistantThinking: "विचार करत आहे...",
      send: "पाठवा",
    },
    "ta-IN": {
      dashboard: "ड्याशबोर्ड",
      books: "பொறியியல் கதைகள்",
      quiz: "விலங்கு வினாடி வினா",
      words: "சொல் கண்டுபிடிப்பான்",
      puzzle: "எண் புதிர்",
      welcome: "நல்வரவு",
      assistantTitle: "ஸ்டடி பட்டி AI",
      assistantPlaceholder: "படிப்பு பற்றி எதுவும் கேளுங்கள்...",
      assistantEmpty:
        "ஒரு கருத்து, பிழை அல்லது ஹோம்வொர்க்கில் சிக்கியிருக்கிறீர்களா? எதுவும் கேளுங்கள்!",
      assistantThinking: "யோசிக்கிறேன்...",
      send: "அனுப்பு",
    },
  };

  const t = uiTexts[selectedLanguage] || uiTexts["en-US"];

  // Mascot greeting shown once the student lands on the dashboard after login
  const mascotTexts = {
    "en-US":
      "Study on! 📚⚡ Every bug you fix today is tomorrow's breakthrough.",
    "hi-IN": "पढ़ाई जारी रखो! 📚⚡ आज का हर बग कल की बड़ी सफलता है।",
    "ur-IN": "پڑھائی جاری رکھیں! 📚⚡ آج کا ہر بگ کل کی کامیابی ہے۔",
    "mr-IN": "अभ्यास सुरू ठेवा! 📚⚡ आजचा प्रत्येक बग उद्याचे यश आहे.",
    "ta-IN": "படிப்பைத் தொடருங்கள்! 📚⚡ இன்றைய பிழை நாளைய வெற்றி.",
  };

  const books = [
    {
      id: 1,
      title: {
        "en-US": "Engineering Motivation & Hard Work",
        "hi-IN": "इंजीनियरिंग प्रेरणा और मेहनत",
      },
      content: {
        "en-US":
          'Quote: "The greatest glory in living lies not in never falling, but in rising every time we fall." - Nelson Mandela. As an engineering student, debugging code and failing equations are just stepping stones to building breakthrough innovations. Never give up on your code or your dreams!',
        "hi-IN":
          'कोट: "जीवन में सबसे बड़ी महानता कभी न गिरने में नहीं, बल्कि हर बार गिरकर उठने में है।" एक इंजीनियरिंग छात्र के रूप में, कोड में एरर आना और समीकरणों का असफल होना केवल बड़ी सफलताओं की सीढ़ियां हैं। कभी भी हार न मानें!',
      },
    },
    {
      id: 2,
      title: {
        "en-US": "The Visionary Developer Story",
        "hi-IN": "विज़नरी डेवलपर की लंबी कहानी",
      },
      content: {
        "en-US":
          "Long Story: In a world driven by artificial intelligence and automated systems, a young engineer decided to build a platform that could teach millions. Working late nights on an HP Victus laptop, fixing terminal bugs, and writing complex C and React code, he realized that consistency beats raw talent every single time. Persistence is the true algorithm of success.",
        "hi-IN":
          "लंबी कहानी: आर्टिफिशियल इंटेलिजेंस और ऑटोमेटेड सिस्टम की इस दुनिया में, एक युवा इंजीनियर ने एक ऐसा प्लेटफॉर्म बनाने की ठानी जो लाखों लोगों को सिखा सके। रात भर लैपटॉप पर कोडिंग करना और बग्स ठीक करना ही सफलता का असली एल्गोरिथ्म है।",
      },
    },
  ];

  // All quiz audio below is real recorded animal sound (no text-to-speech / synthetic voice)
  const animalQuizzes = [
    {
      id: 1,
      question: {
        "en-US": "Identify this animal from its real sound:",
        "hi-IN": "इस असली आवाज़ से जानवर को पहचानें:",
      },
      options: ["Lion", "Elephant", "Wolf", "Cat"],
      correct: "Lion",
      audioUrl: "https://actions.google.com/sounds/v1/animals/lion_roar.ogg",
      img: "https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=400",
    },
    {
      id: 2,
      question: {
        "en-US": "Whose trumpet or call is this?",
        "hi-IN": "यह किस विशाल जानवर की आवाज़ है?",
      },
      options: ["Monkey", "Elephant", "Tiger", "Dog"],
      correct: "Elephant",
      audioUrl:
        "https://actions.google.com/sounds/v1/animals/elephant_call.ogg",
      img: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=400",
    },
    {
      id: 3,
      question: {
        "en-US": "Listen to this loyal pet animal sound:",
        "hi-IN": "इस वफादार पालतू जानवर की आवाज़ पहचानें:",
      },
      options: ["Dog", "Cat", "Lion", "Wolf"],
      correct: "Dog",
      audioUrl: "https://actions.google.com/sounds/v1/animals/dog_barking.ogg",
      img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400",
    },
    {
      id: 4,
      question: {
        "en-US": "Identify this domestic feline sound:",
        "hi-IN": "इस म्याऊं करने वाले पालतू जानवर को पहचानें:",
      },
      options: ["Tiger", "Cat", "Elephant", "Dog"],
      correct: "Cat",
      audioUrl:
        "https://actions.google.com/sounds/v1/animals/cat_purring_litter.ogg",
      img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400",
    },
    {
      id: 5,
      question: {
        "en-US": "Which wild animal howls like this?",
        "hi-IN": "जंगल में ऐसा हूटर या हउल कौन करता है?",
      },
      options: ["Wolf", "Lion", "Elephant", "Cat"],
      correct: "Wolf",
      audioUrl: "https://actions.google.com/sounds/v1/animals/wolf_howling.ogg",
      img: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=400",
    },
  ];

  const numberPuzzles = [
    { level: 1, type: "Sum", question: "Solve: 15 + 27 - 8 = ?", answer: "34" },
    {
      level: 2,
      type: "Multiplication",
      question: "Solve: 12 * 6 + 10 = ?",
      answer: "82",
    },
    {
      level: 3,
      type: "Complex Math",
      question: "Solve: (25 * 4) + (50 / 2) - 15 = ?",
      answer: "110",
    },
    {
      level: 4,
      type: "God Level Math",
      question: "Solve: (12 * 12) - (15 * 5) + 45 = ?",
      answer: "114",
    },
  ];

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => setIsAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  // Auto-dismiss the welcome mascot after a few seconds
  useEffect(() => {
    if (showMascot) {
      const timer = setTimeout(() => setShowMascot(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [showMascot]);

  // Keep the assistant chat scrolled to the latest message
  useEffect(() => {
    if (assistantScrollRef.current) {
      assistantScrollRef.current.scrollTop =
        assistantScrollRef.current.scrollHeight;
    }
  }, [assistantMessages, assistantLoading]);

  const playRealAnimalSound = (url) => {
    const audio = new Audio(url);
    audio.play().catch((e) => console.log("Audio play error:", e));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (userData.name) {
      setIsAnimating(true);
      setTimeout(() => {
        setIsLoggedIn(true);
        setShowMascot(true);
      }, 1000);
    }
  };

  const advanceLevel = () => {
    const nextLevelIndex = userLevel;
    if (nextLevelIndex < levels.length) {
      setUserLevel(userLevel + 1);
      setLevelProgress(0);
      setDifficulty(levels[userLevel].name);
      alert(`Congratulations! Level Up: ${levels[userLevel].name}`);
    }
  };

  const completeActivity = (points) => {
    const newProgress = levelProgress + points;
    if (newProgress >= 100) {
      advanceLevel();
    } else {
      setLevelProgress(newProgress);
    }
  };

  // AI Study Buddy — calls the Claude API so it can genuinely help with any doubt
  const sendAssistantMessage = async () => {
    const question = assistantInput.trim();
    if (!question || assistantLoading) return;

    const nextMessages = [
      ...assistantMessages,
      { role: "user", content: question },
    ];
    setAssistantMessages(nextMessages);
    setAssistantInput("");
    setAssistantLoading(true);

    try {
      const langName =
        languages.find((l) => l.code === selectedLanguage)?.name || "English";

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: `You are "Study Buddy", a friendly, encouraging AI tutor inside an engineering student's learning app called DeshShala Pro. Help with any doubt: coding, math, concepts, or general study/homework problems. Keep answers clear, concise, and encouraging. Reply primarily in ${langName} unless the student writes in a different language, in which case match their language.`,
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();
      const replyText =
        (data.content || [])
          .map((block) => (block.type === "text" ? block.text : ""))
          .filter(Boolean)
          .join("\n") || "Sorry, I couldn't find an answer right now.";

      setAssistantMessages((prev) => [
        ...prev,
        { role: "assistant", content: replyText },
      ]);
    } catch (err) {
      setAssistantMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong reaching Study Buddy. Please try again.",
        },
      ]);
    } finally {
      setAssistantLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div style={styles.loginContainer}>
        <div
          style={{
            ...styles.card,
            ...(isAnimating ? styles.animateLogin : {}),
          }}
        >
          <h1 style={styles.loginTitle}>⚡ DeshShala Pro</h1>
          <p style={styles.loginSubtitle}>
            Enter your credentials to access Engineering Hub
          </p>
          <form onSubmit={handleLogin} style={styles.form}>
            <input
              type="text"
              placeholder="Your Name"
              value={userData.name}
              onChange={(e) =>
                setUserData({ ...userData, name: e.target.value })
              }
              style={styles.input}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={userData.email}
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
              style={styles.input}
              required
            />
            <button type="submit" style={styles.primaryBtn}>
              Launch Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.appContainer}>
      <style>{`
        @keyframes mascotPop {
          0% { transform: translate(-50%, -20px) scale(0.7); opacity: 0; }
          60% { transform: translate(-50%, 4px) scale(1.03); opacity: 1; }
          100% { transform: translate(-50%, 0) scale(1); opacity: 1; }
        }
        @keyframes mascotBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes assistantPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(76,201,240,0.5); }
          50% { box-shadow: 0 0 0 10px rgba(76,201,240,0); }
        }
      `}</style>

      <aside style={styles.sidebar}>
        <h2 style={styles.brand}>⚡ DeshShala</h2>
        <nav style={styles.navMenu}>
          <button
            onClick={() => setActiveTab("dashboard")}
            style={
              activeTab === "dashboard" ? styles.activeNavLink : styles.navLink
            }
          >
            📊 {t.dashboard}
          </button>
          <button
            onClick={() => setActiveTab("books")}
            style={
              activeTab === "books" ? styles.activeNavLink : styles.navLink
            }
          >
            📖 {t.books}
          </button>
          <button
            onClick={() => setActiveTab("quiz")}
            style={activeTab === "quiz" ? styles.activeNavLink : styles.navLink}
          >
            🦁 {t.quiz}
          </button>
          <button
            onClick={() => setActiveTab("puzzle")}
            style={
              activeTab === "puzzle" ? styles.activeNavLink : styles.navLink
            }
          >
            🔢 {t.puzzle}
          </button>
          <button
            onClick={() => setActiveTab("words")}
            style={
              activeTab === "words" ? styles.activeNavLink : styles.navLink
            }
          >
            🔍 {t.words}
          </button>
        </nav>

        <div style={styles.settingsGroup}>
          <label style={styles.label}>🌐 Language:</label>
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            style={styles.select}
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
          <p style={styles.audioNote}>
            🔊 Animal quiz sounds are real recorded audio, not a synthetic
            voice.
          </p>
        </div>
      </aside>

      <main style={styles.dashboardContent}>
        <header style={styles.dashboardHeader}>
          <h2>
            {t.welcome},{" "}
            <span style={{ color: "#ffb703" }}>{userData.name}</span>!
          </h2>
          <div style={styles.headerRight}>
            <div style={styles.userBadge}>
              <span style={styles.levelBadge}>
                Lvl {userLevel} ({difficulty})
              </span>
            </div>

            <div style={styles.profileContainer}>
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                style={styles.profileIconBtn}
              >
                👤 ⚙️
              </button>
              {showProfileMenu && (
                <div style={styles.dropdownMenu}>
                  <p style={styles.dropItem}>
                    <b>Name:</b> {userData.name}
                  </p>
                  <p style={styles.dropItem}>
                    <b>Email:</b> {userData.email}
                  </p>
                  <hr style={{ borderColor: "#2b2d42", margin: "8px 0" }} />
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    style={styles.logoutBtn}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Welcome mascot: appears once when the dashboard loads after login */}
        {showMascot && (
          <div style={styles.mascotWrap} onClick={() => setShowMascot(false)}>
            <div style={styles.mascotBubble}>
              {mascotTexts[selectedLanguage] || mascotTexts["en-US"]}
            </div>
            <div style={styles.mascotAvatar}>🦉</div>
            <div style={styles.mascotCaption}>
              {mascotTexts[selectedLanguage] || mascotTexts["en-US"]}
            </div>
          </div>
        )}

        <section style={styles.mainSection}>
          {activeTab === "dashboard" && (
            <div style={styles.sectionCard}>
              <h3 style={{ color: "#4cc9f0" }}>
                🚀 Student Progress & Core Hub
              </h3>
              <p style={{ color: "#8d99ae", marginTop: "5px" }}>
                Track your daily engineering learning progress and level ups.
              </p>
              <div style={styles.progressContainer}>
                <p>
                  Level Progress: <b>{levelProgress}%</b>
                </p>
                <div style={styles.progressBarBg}>
                  <div
                    style={{
                      ...styles.progressBarFill,
                      width: `${levelProgress}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "books" && (
            <div style={styles.sectionCard}>
              <h3 style={{ color: "#f72585" }}>
                📖 Engineering Quotes & Long Stories
              </h3>
              {!activeBook ? (
                <div style={styles.grid}>
                  {books.map((book) => (
                    <button
                      key={book.id}
                      onClick={() => setActiveBook(book)}
                      style={styles.actionBtn}
                    >
                      {book.title["en-US"]}
                    </button>
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    background: "#1b1b2f",
                    padding: "20px",
                    borderRadius: "12px",
                  }}
                >
                  <h4
                    style={{
                      color: "#4cc9f0",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    {activeBook.title[selectedLanguage] ||
                      activeBook.title["en-US"]}
                  </h4>
                  <p style={{ marginTop: "15px", lineHeight: "1.6" }}>
                    {activeBook.content["en-US"]}
                  </p>
                  {activeBook.content[selectedLanguage] && (
                    <p
                      style={{
                        marginTop: "10px",
                        color: "#ffb703",
                        fontStyle: "italic",
                      }}
                    >
                      {activeBook.content[selectedLanguage]}
                    </p>
                  )}
                  <button
                    onClick={() => {
                      completeActivity(40);
                      setActiveBook(null);
                    }}
                    style={{
                      ...styles.actionBtn,
                      background: "#4cc9f0",
                      color: "#0b090a",
                    }}
                  >
                    Complete Reading & Claim Points
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "quiz" && (
            <div style={styles.sectionCard}>
              <h3 style={{ color: "#7209b7" }}>
                🦁 Real Animal Voice & Photo Quiz (5 Levels)
              </h3>
              {!activeQuiz ? (
                <div style={styles.grid}>
                  {animalQuizzes.map((q, idx) => (
                    <button
                      key={q.id}
                      onClick={() => setActiveQuiz(q)}
                      style={{
                        ...styles.actionBtn,
                        background: "#7209b7",
                        color: "#fff",
                      }}
                    >
                      Start Animal Quiz #{idx + 1}
                    </button>
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    textAlign: "center",
                    background: "#1b1b2f",
                    padding: "20px",
                    borderRadius: "12px",
                  }}
                >
                  <img
                    src={activeQuiz.img}
                    alt="Animal"
                    style={styles.quizImg}
                  />
                  <p
                    style={{
                      fontSize: "18px",
                      fontWeight: "bold",
                      color: "#f8f9fa",
                    }}
                  >
                    {activeQuiz.question[selectedLanguage] ||
                      activeQuiz.question["en-US"]}
                  </p>

                  <button
                    onClick={() => playRealAnimalSound(activeQuiz.audioUrl)}
                    style={{
                      ...styles.voiceBtn,
                      background: "#f72585",
                      color: "#fff",
                      padding: "12px 20px",
                      margin: "15px 0",
                      fontSize: "15px",
                    }}
                  >
                    🔊 Play Real Animal Audio
                  </button>

                  <div style={styles.grid}>
                    {activeQuiz.options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          if (option === activeQuiz.correct) {
                            completeActivity(30);
                            alert(
                              "Correct! You recognized the real animal voice."
                            );
                          } else {
                            alert(
                              "Wrong! Listen to the real animal voice again."
                            );
                          }
                          setActiveQuiz(null);
                        }}
                        style={styles.optionBtn}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "puzzle" && (
            <div style={styles.sectionCard}>
              <h3 style={{ color: "#f8961e" }}>
                🔢 Multi-Level Number Puzzles (Sum & Multiplication)
              </h3>
              {!activePuzzle ? (
                <div style={styles.grid}>
                  {numberPuzzles.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePuzzle(p)}
                      style={{
                        ...styles.actionBtn,
                        background: "#f8961e",
                        color: "#0b090a",
                      }}
                    >
                      Level {p.level} Puzzle ({p.type})
                    </button>
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    textAlign: "center",
                    background: "#1b1b2f",
                    padding: "20px",
                    borderRadius: "12px",
                  }}
                >
                  <h4 style={{ color: "#f9844a" }}>
                    Level {activePuzzle.level} - {activePuzzle.type}
                  </h4>
                  <p style={{ fontSize: "20px", margin: "20px 0" }}>
                    {activePuzzle.question}
                  </p>
                  <input
                    type="text"
                    placeholder="Enter final answer"
                    value={puzzleAnswer}
                    onChange={(e) => setPuzzleAnswer(e.target.value)}
                    style={styles.input}
                  />
                  <button
                    onClick={() => {
                      if (puzzleAnswer.trim() === activePuzzle.answer) {
                        completeActivity(40);
                        alert("Brilliant! Math Puzzle Solved!");
                        setPuzzleAnswer("");
                        setActivePuzzle(null);
                      } else {
                        alert(
                          "Incorrect answer. Double check your calculation!"
                        );
                      }
                    }}
                    style={{
                      ...styles.primaryBtn,
                      background: "#f9844a",
                      color: "#000",
                    }}
                  >
                    Submit Answer
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "words" && (
            <div style={styles.sectionCard}>
              <h3 style={{ color: "#43aa8b" }}>
                🔍 Hardcore Word Finder (Shuffled Matrix)
              </h3>
              <p style={{ color: "#adb5bd", fontSize: "14px" }}>
                Find hidden advanced technical words from the shuffled matrix:
              </p>

              <div style={styles.wordGrid}>
                {[
                  "X",
                  "Q",
                  "T",
                  "A",
                  "L",
                  "G",
                  "O",
                  "R",
                  "I",
                  "N",
                  "U",
                  "E",
                  "U",
                  "R",
                  "A",
                  "L",
                  "M",
                  "P",
                  "Z",
                  "Y",
                  "S",
                  "Y",
                  "N",
                  "A",
                  "P",
                  "S",
                  "E",
                  "C",
                  "O",
                  "D",
                  "E",
                  "Q",
                  "U",
                  "A",
                  "N",
                  "T",
                ].map((ch, i) => (
                  <span key={i}>{ch}</span>
                ))}
              </div>
              <input
                type="text"
                placeholder="Type a found hidden word & press Enter"
                style={styles.input}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const word = e.target.value.toUpperCase();
                    if (
                      [
                        "ALGORITHM",
                        "QUANTUM",
                        "NEURAL",
                        "SYNAPSE",
                        "CODE",
                      ].includes(word)
                    ) {
                      completeActivity(30);
                      alert(`Awesome! Correct hidden word found: ${word}`);
                      e.target.value = "";
                    } else {
                      alert(
                        "Incorrect word! Look closely at the shuffled matrix."
                      );
                    }
                  }
                }}
              />
            </div>
          )}
        </section>
      </main>

      {/* Floating AI Study Buddy assistant */}
      <div style={styles.assistantFab}>
        {assistantOpen && (
          <div style={styles.assistantPanel}>
            <div style={styles.assistantHeader}>
              <span>🤖 {t.assistantTitle}</span>
              <button
                onClick={() => setAssistantOpen(false)}
                style={styles.assistantCloseBtn}
              >
                ✕
              </button>
            </div>
            <div style={styles.assistantBody} ref={assistantScrollRef}>
              {assistantMessages.length === 0 && (
                <p style={styles.assistantEmptyText}>{t.assistantEmpty}</p>
              )}
              {assistantMessages.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    ...styles.assistantMsg,
                    ...(m.role === "user"
                      ? styles.assistantMsgUser
                      : styles.assistantMsgBot),
                  }}
                >
                  {m.content}
                </div>
              ))}
              {assistantLoading && (
                <div
                  style={{ ...styles.assistantMsg, ...styles.assistantMsgBot }}
                >
                  {t.assistantThinking}
                </div>
              )}
            </div>
            <div style={styles.assistantInputRow}>
              <input
                type="text"
                value={assistantInput}
                onChange={(e) => setAssistantInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendAssistantMessage()}
                placeholder={t.assistantPlaceholder}
                style={styles.assistantInput}
              />
              <button
                onClick={sendAssistantMessage}
                disabled={assistantLoading}
                style={styles.assistantSendBtn}
              >
                {t.send}
              </button>
            </div>
          </div>
        )}
        <button
          onClick={() => setAssistantOpen(!assistantOpen)}
          style={styles.assistantToggleBtn}
        >
          🤖
        </button>
      </div>
    </div>
  );
}

const styles = {
  loginContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#0b090a",
    color: "#fff",
  },
  card: {
    background: "#161a1d",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
    width: "380px",
    textAlign: "center",
    border: "1px solid #212529",
  },
  animateLogin: { animation: "fadeIn 1s ease-in-out" },
  loginTitle: { color: "#4cc9f0", marginBottom: "10px", fontSize: "28px" },
  loginSubtitle: { color: "#adb5bd", fontSize: "13px", marginBottom: "25px" },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    textAlign: "left",
  },
  input: {
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid #343a40",
    background: "#212529",
    color: "#fff",
    fontSize: "15px",
    width: "100%",
    boxSizing: "border-box",
    marginBottom: "10px",
  },
  primaryBtn: {
    background: "#4cc9f0",
    color: "#0b090a",
    padding: "14px",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
    width: "100%",
  },

  appContainer: {
    display: "flex",
    minHeight: "100vh",
    background: "#0b090a",
    color: "#f8f9fa",
    fontFamily: "Segoe UI, sans-serif",
    position: "relative",
  },
  sidebar: {
    width: "280px",
    background: "#161a1d",
    padding: "25px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    borderRight: "1px solid #212529",
    boxShadow: "5px 0 15px rgba(0,0,0,0.3)",
  },
  brand: {
    fontSize: "24px",
    color: "#4cc9f0",
    margin: 0,
    textAlign: "center",
    fontWeight: "bold",
  },
  navMenu: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    flexGrow: 1,
  },
  navLink: {
    padding: "13px 16px",
    color: "#adb5bd",
    background: "transparent",
    border: "none",
    borderRadius: "8px",
    textAlign: "left",
    fontSize: "14px",
    cursor: "pointer",
    transition: "0.3s",
  },
  activeNavLink: {
    padding: "13px 16px",
    color: "#0b090a",
    background: "#4cc9f0",
    border: "none",
    borderRadius: "8px",
    textAlign: "left",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(76,201,240,0.4)",
  },
  settingsGroup: { borderTop: "1px solid #212529", paddingTop: "15px" },
  label: {
    fontSize: "12px",
    color: "#adb5bd",
    display: "block",
    marginBottom: "5px",
  },
  select: {
    padding: "10px",
    borderRadius: "8px",
    background: "#212529",
    color: "#fff",
    border: "1px solid #343a40",
    width: "100%",
    cursor: "pointer",
  },
  audioNote: {
    fontSize: "11px",
    color: "#6c757d",
    marginTop: "12px",
    lineHeight: "1.4",
  },

  dashboardContent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    background: "#0b090a",
    position: "relative",
  },
  dashboardHeader: {
    padding: "20px 40px",
    background: "#161a1d",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #212529",
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  },
  headerRight: { display: "flex", alignItems: "center", gap: "20px" },
  userBadge: {
    background: "#212529",
    padding: "8px 16px",
    borderRadius: "20px",
    fontSize: "13px",
    border: "1px solid #343a40",
  },
  levelBadge: { color: "#ffb703", fontWeight: "bold" },

  profileContainer: { position: "relative" },
  profileIconBtn: {
    background: "#212529",
    border: "1px solid #343a40",
    color: "#fff",
    padding: "8px 14px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "15px",
  },
  dropdownMenu: {
    position: "absolute",
    right: 0,
    top: "45px",
    background: "#161a1d",
    border: "1px solid #343a40",
    borderRadius: "10px",
    padding: "15px",
    width: "220px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
    zIndex: 10,
  },
  dropItem: {
    fontSize: "12px",
    color: "#adb5bd",
    margin: "6px 0",
    wordBreak: "break-all",
  },
  logoutBtn: {
    background: "#ef233c",
    color: "#fff",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
    width: "100%",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "8px",
  },

  mainSection: { padding: "30px 40px", flexGrow: 1 },
  sectionCard: {
    background: "#161a1d",
    padding: "35px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    border: "1px solid #212529",
  },
  progressContainer: { margin: "20px 0" },
  progressBarBg: {
    background: "#212529",
    borderRadius: "10px",
    height: "10px",
    width: "100%",
    marginTop: "8px",
    overflow: "hidden",
  },
  progressBarFill: {
    background: "#4cc9f0",
    height: "100%",
    transition: "width 0.5s ease-in-out",
  },
  actionBtn: {
    background: "#ffb703",
    color: "#0b090a",
    border: "none",
    padding: "14px 24px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "bold",
    width: "100%",
    marginTop: "12px",
    transition: "0.3s",
  },
  optionBtn: {
    background: "#212529",
    color: "#4cc9f0",
    border: "1px solid #4cc9f0",
    padding: "12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    width: "100%",
    marginTop: "10px",
  },
  quizImg: {
    width: "100%",
    maxWidth: "260px",
    height: "160px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "15px",
    border: "2px solid #343a40",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "12px",
    marginTop: "15px",
  },
  voiceBtn: {
    background: "#212529",
    color: "#ffb703",
    border: "1px solid #ffb703",
    padding: "8px 14px",
    borderRadius: "6px",
    fontSize: "13px",
    cursor: "pointer",
  },
  wordGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(9, 1fr)",
    gap: "6px",
    fontSize: "17px",
    fontWeight: "bold",
    textAlign: "center",
    margin: "20px auto",
    maxWidth: "420px",
    background: "#212529",
    padding: "15px",
    borderRadius: "10px",
    color: "#4cc9f0",
    letterSpacing: "2px",
  },

  // Mascot
  mascotWrap: {
    position: "absolute",
    top: "14px",
    left: "50%",
    transform: "translate(-50%, 0)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 20,
    cursor: "pointer",
    animation: "mascotPop 0.5s ease-out",
  },
  mascotBubble: {
    background: "#fff",
    color: "#0b090a",
    padding: "10px 16px",
    borderRadius: "14px",
    fontSize: "13px",
    fontWeight: "bold",
    maxWidth: "320px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
    marginBottom: "6px",
  },
  mascotAvatar: {
    fontSize: "48px",
    animation: "mascotBob 2s ease-in-out infinite",
  },
  mascotCaption: {
    marginTop: "6px",
    fontSize: "12px",
    color: "#ffb703",
    fontWeight: "bold",
    textAlign: "center",
    maxWidth: "300px",
  },

  // AI Assistant
  assistantFab: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "12px",
    zIndex: 50,
  },
  assistantToggleBtn: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    background: "#4cc9f0",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    boxShadow: "0 6px 20px rgba(76,201,240,0.5)",
    animation: "assistantPulse 2.5s infinite",
  },
  assistantPanel: {
    width: "320px",
    maxWidth: "85vw",
    height: "420px",
    background: "#161a1d",
    border: "1px solid #343a40",
    borderRadius: "14px",
    boxShadow: "0 12px 35px rgba(0,0,0,0.55)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  assistantHeader: {
    background: "#212529",
    color: "#4cc9f0",
    padding: "12px 16px",
    fontWeight: "bold",
    fontSize: "14px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  assistantCloseBtn: {
    background: "transparent",
    border: "none",
    color: "#adb5bd",
    cursor: "pointer",
    fontSize: "14px",
  },
  assistantBody: {
    flex: 1,
    padding: "14px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  assistantEmptyText: {
    color: "#6c757d",
    fontSize: "13px",
    textAlign: "center",
    marginTop: "20px",
  },
  assistantMsg: {
    padding: "10px 12px",
    borderRadius: "10px",
    fontSize: "13px",
    lineHeight: "1.4",
    maxWidth: "85%",
    whiteSpace: "pre-wrap",
  },
  assistantMsgUser: {
    background: "#4cc9f0",
    color: "#0b090a",
    alignSelf: "flex-end",
  },
  assistantMsgBot: {
    background: "#212529",
    color: "#f8f9fa",
    alignSelf: "flex-start",
    border: "1px solid #343a40",
  },
  assistantInputRow: {
    display: "flex",
    gap: "8px",
    padding: "12px",
    borderTop: "1px solid #212529",
    background: "#1b1b2f",
  },
  assistantInput: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #343a40",
    background: "#212529",
    color: "#fff",
    fontSize: "13px",
  },
  assistantSendBtn: {
    background: "#4cc9f0",
    color: "#0b090a",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "13px",
  },
};
