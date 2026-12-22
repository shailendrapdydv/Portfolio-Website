/*
 * ==========================================================
 *  PORTFOLIO CONFIGURATION — edit everything about you here.
 *  Empty strings ("") hide or disable the related element.
 * ==========================================================
 */
window.PORTFOLIO_CONFIG = {
  // ---------- Profile ----------
  name: "Shailendra Prasad Yadav",
  title: "Software Developer",
  headline: "Software Developer | Web Development | AI & Machine Learning Enthusiast",
  heroHeadline: "Building Digital Experiences Through Code, Creativity & Innovation.",
  heroIntro:
    "I'm a final-year B.Tech student and an aspiring software developer. I build web applications and explore intelligent technology solutions, with a focus on practical software that solves real problems.",
  email: "mail@shailendraprasadyadav.com.np",
  github: "https://github.com/shailendrapdydv",
  // Not provided yet. Leave empty to keep LinkedIn hidden everywhere.
  linkedin: "",

  // Resume: place a real PDF at this path to enable the download.
  resumePath: "",
  // Profile photo: place an image at this path (e.g. "assets/profile.jpg").
  // Leave empty to show the placeholder.
  profileImage: "assets/Shailendra_PP.jpeg",

  // ---------- Contact form ----------
  // Optional: URL of a backend or form service (Formspree, Netlify Forms,
  // your own PHP endpoint, etc.) that accepts a JSON POST and returns 2xx on success.
  // If empty, the form opens the visitor's email app with the message pre-filled.
  contact: {
    formEndpoint: "",
  },

  // ---------- About ----------
  about: [
    "I am a final-year B.Tech student at Excel Engineering College, affiliated with Anna University, and an aspiring Software Developer passionate about building practical and innovative software solutions.",
    "I have an interest in web development, artificial intelligence, machine learning, database management, and modern software technologies. I enjoy developing real-world applications, exploring emerging technologies, and solving problems through programming.",
    "My project interests include healthcare management systems, financial applications, cybersecurity, and predictive machine learning solutions. I continuously work on improving my technical knowledge and creating software that solves real-world problems.",
  ],

  // ---------- Education ----------
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    college: "Excel Engineering College",
    university: "Anna University",
    status: "4th Year — currently enrolled",
    // Editable. Replace these placeholders with your real coursework.
    coursework: [
      "Information Technology",
    ],
  },

  // ---------- Skills ----------
  // icon keys: see ICONS in js/main.js
  skills: [
    {
      category: "Frontend",
      icon: "globe",
      items: ["HTML", "CSS", "JavaScript"],
    },
    {
      category: "Backend",
      icon: "server",
      items: ["PHP"],
    },
    {
      category: "Database",
      icon: "database",
      items: ["MySQL"],
    },
    {
      category: "Development Tools & Environment",
      icon: "terminal",
      items: ["Visual Studio Code", "macOS Terminal", "Node.js", "Docker"],
    },
  ],
  technicalInterests: [
    { name: "Artificial Intelligence", icon: "brain" },
    { name: "Machine Learning", icon: "chart" },
    { name: "Cybersecurity", icon: "shield" },
    { name: "Internet of Things", icon: "wifi" },
    { name: "Edge Computing", icon: "cpu" },
    { name: "Web Application Development", icon: "code" },
  ],

  // ---------- Development journey ----------
  // Learning and project milestones only. No employment history.
  journey: [
    {
      title: "Foundations of the web",
      text: "Building a working understanding of HTML, CSS and JavaScript for structuring and styling interactive interfaces.",
    },
    {
      title: "Server-side development & databases",
      text: "Working with PHP and MySQL to build data-driven applications with authentication and record management.",
    },
    {
      title: "Enterprise-style applications",
      text: "Designing a multi-role hospital management system with separate admin, doctor and patient portals.",
    },
    {
      title: "Machine learning in practice",
      text: "Applying data preprocessing, model training and evaluation to projects in cybersecurity and wine quality prediction.",
    },
    {
      title: "Continuous learning",
      text: "Exploring emerging technologies such as IoT, edge computing and containerised development with Docker.",
    },
  ],

  // ---------- Projects ----------
  // Leave github / liveDemo as "" until you have real links.
  // image: optional path to a screenshot, e.g. "assets/projects/healthcare.png"
  projects: [
    {
      id: "healthcare",
      name: "AI-Integrated Healthcare Management System",
      short: "Healthcare",
      description:
        "An enterprise-style web-based hospital management application designed to streamline healthcare operations and provide centralized management of hospital services.",
      tags: ["Web Application", "Database Management", "AI Integration"],
      features: [
        "Separate Admin, Doctor, and Patient login portals",
        "Admin dashboard",
        "Patient registration and management",
        "Doctor management, availability and leave management",
        "Appointment booking and scheduling",
        "Emergency Room management",
        "ICU and hospital bed management",
        "Blood bank management",
        "Oxygen resource management",
        "Ambulance standby management",
        "Patient billing",
        "Laboratory management",
        "Pharmacy management",
        "Hospital financial management",
        "Hospital resource monitoring",
      ],
      github: "",
      liveDemo: "",
      image: "assets/Healthcare.png",
    },
    {
      id: "expense",
      name: "Smart Expense Tracker",
      short: "Expenses",
      description:
        "A web-based personal finance management application that helps users manage their income, expenses, budgets, and financial activities efficiently.",
      tags: ["Web Application", "Database Management", "Data Analytics"],
      features: [
        "Income tracking",
        "Daily expense recording",
        "Expense categorization",
        "Budget management",
        "Financial analytics",
        "Graphical reports and summaries",
        "Secure authentication",
        "Database management",
        "Responsive dashboard",
      ],
      github: "",
      liveDemo: "",
      image: "assets/SmartExpenseTracker.png",
    },
    {
      id: "urlsecurity",
      name: "Smart URL Security Analyzer",
      short: "URL Security",
      description:
        "A machine learning-based cybersecurity application designed to identify potentially malicious and phishing URLs by analyzing URL characteristics.",
      tags: ["Flask", "Machine Learning", "Random Forest", "Cybersecurity"],
      features: [
        "Safe and phishing URL classification",
        "Random Forest classification algorithm",
        "Lexical URL feature extraction",
        "Prediction results",
        "Confidence display",
        "Flask-based web interface",
      ],
      futureEnhancements: [
        "Deep learning integration",
        "Website content analysis",
        "Real-time threat intelligence",
      ],
      github: "",
      liveDemo: "",
      image: "assets/URLAnalyzer.png",
    },
    {
      id: "wine",
      name: "Wine Quality Prediction",
      short: "Wine Quality",
      description:
        "A machine learning project focused on analyzing input features and predicting wine quality using predictive modeling techniques.",
      tags: ["Machine Learning", "Data Analysis", "Predictive Modeling"],
      features: [
        "Dataset analysis",
        "Data preprocessing",
        "Machine learning model development",
        "Quality prediction",
        "Model evaluation",
      ],
      github: "",
      liveDemo: "",
      image: "assets/WinePrediction.png",
    },
  ],
};
