document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const body = document.body;
  const navLinks = document.querySelectorAll(".mobile-link");

  const toggleMenu = () => {
    menuBtn.classList.toggle("menu-active");
    mobileMenu.classList.toggle("open");
    body.classList.toggle("no-scroll");
  };

  menuBtn.addEventListener("click", toggleMenu);

  // Close menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuBtn.classList.remove("menu-active");
      mobileMenu.classList.remove("open");
      body.classList.remove("no-scroll");
    });
  });
});
// Default configuration
const defaultConfig = {
  site_title: "BEN 10",
  poster_title: "BEN 10",
  quote_1:
    '"With great power comes great responsibility... to kick some alien butt!"',
  quote_2:
    '"When you can turn into almost any alien, the universe is your playground."',
  hero_title: "BEN 10",
  hero_tagline: "ALIEN FORCE HUB",
  aliens_title: "ALIEN DATABASE",
  quiz_title: "ALIEN KNOWLEDGE QUIZ",
  evaluation_title: "BEN 10 EVALUATION",
  story_title: "THE ULTIMATRIX",
  primary_color: "#00ff66",
  background_color: "#050505",
  text_color: "#ffffff",
  card_color: "#0b0b0b",
  accent_color: "#00cc52",
};

/* ====================================================================
 * IMAGE CONFIGURATION - REPLACE THESE URLs WITH YOUR REAL IMAGES
 * ==================================================================== */

// Poster Background Image -Ben 10 poster image
const posterBackgroundUrl =
  "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/04fd096e-205c-4c04-bdde-7ce9bc718319/df0zvm2-0e88949f-5740-427e-90c0-f21a1732f17e.png/v1/fill/w_1920,h_2716,q_80,strp/ben_10_classic_poster_by_thehawkdown_df0zvm2-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MjcxNiIsInBhdGgiOiIvZi8wNGZkMDk2ZS0yMDVjLTRjMDQtYmRkZS03Y2U5YmM3MTgzMTkvZGYwenZtMi0wZTg4OTQ5Zi01NzQwLTQyN2UtOTBjMC1mMjFhMTczMmYxN2UucG5nIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.kQNxGhyTbLBh-eLqkC9lznMhrafIusUbJVHVJYNE2es";

const aliens = [
  {
    id: "heatblast",
    name: "Heatblast",
    species: "Pyronite",
    planet: "Pyros",
    icon: "🔥",
    image:
      "https://i.pinimg.com/736x/b2/d9/76/b2d976e5ea2d96bcc1b2eea738c39dcd.jpg",
    glow: "#ff6600",
    powers: ["Fire Manipulation", "Heat Absorption", "Flight"],
    strength: 85,
    speed: 60,
    intel: 70,
  },
  {
    id: "fourarms",
    name: "Four Arms",
    species: "Tetramand",
    planet: "Khoros",
    icon: "💪",
    image:
      "https://cdna.artstation.com/p/assets/images/images/074/202/054/large/guiga-prado-4-bracos-final.jpg?1711481542",
    glow: "#ff3333",
    powers: ["Super Strength", "Enhanced Durability", "Shockwave Clap"],
    strength: 100,
    speed: 40,
    intel: 50,
  },
  {
    id: "xlr8",
    name: "XLR8",
    species: "Kineceleran",
    planet: "Kinet",
    icon: "⚡",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeM7V2RIgQ8X0AIUs3rRl1-00-jGhNZ8SMhg&s",
    glow: "#00ccff",
    powers: ["Super Speed", "Enhanced Agility", "Sharp Claws"],
    strength: 50,
    speed: 100,
    intel: 75,
  },
  {
    id: "diamondhead",
    name: "Diamondhead",
    species: "Petrosapien",
    planet: "Petropia",
    icon: "💎",
    image:
      "https://cdnb.artstation.com/p/assets/images/images/029/358/157/large/christian-mack-asset.jpg?1628458562",
    glow: "#00ffcc",
    powers: ["Crystal Projectiles", "Regeneration", "Durability"],
    strength: 80,
    speed: 50,
    intel: 65,
  },
  {
    id: "swampfire",
    name: "Swampfire",
    species: "Methanosian",
    planet: "Methanos",
    icon: "🌿",
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/04fd096e-205c-4c04-bdde-7ce9bc718319/ddkrd3s-e1905692-ca27-45b3-9297-b18f1620e95d.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wNGZkMDk2ZS0yMDVjLTRjMDQtYmRkZS03Y2U5YmM3MTgzMTkvZGRrcmQzcy1lMTkwNTY5Mi1jYTI3LTQ1YjMtOTI5Ny1iMThmMTYyMGU5NWQucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.31HPfOScQXgTWRSy4t5NWNxJEzt1QjW2Sj6T415aXGs",
    glow: "#32CD32",
    powers: ["Fire Blast", "Chlorokinesis", "Regeneration"],
    strength: 85,
    speed: 55,
    intel: 70,
  },
  {
    id: "humungousaur",
    name: "Humungousaur",
    species: "Vaxasaurian",
    planet: "Terradino",
    icon: "🦖",
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/04fd096e-205c-4c04-bdde-7ce9bc718319/dhktp96-a1755fd5-a571-4b37-ad9d-e4ac21cbafc8.png/v1/fill/w_1920,h_1921,q_80,strp/humungousaur_by_thehawkdown_dhktp96-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTkyMSIsInBhdGgiOiIvZi8wNGZkMDk2ZS0yMDVjLTRjMDQtYmRkZS03Y2U5YmM3MTgzMTkvZGhrdHA5Ni1hMTc1NWZkNS1hNTcxLTRiMzctYWQ5ZC1lNGFjMjFjYmFmYzgucG5nIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.jC5ATJ8Wm2ZtVH7k-kS1LR74eQ2cg-qLpXyjkjo9rjw",
    glow: "#D2691E",
    powers: ["Size Growth", "Super Strength", "Armor"],
    strength: 100,
    speed: 35,
    intel: 50,
  },
  {
    id: "bigchill",
    name: "Big Chill",
    species: "Necrofriggian",
    planet: "Kylmyys",
    icon: "❄️",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkjNq8i31-eskaeWJpyg7SkDdY9w8RogS6Eg&s",
    glow: "#00FFFF",
    powers: ["Freeze Breath", "Intangibility", "Flight"],
    strength: 65,
    speed: 75,
    intel: 80,
  },
  {
    id: "jetray",
    name: "Jetray",
    species: "Aerophibian",
    planet: "Aeropela",
    icon: "✈️",
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/04fd096e-205c-4c04-bdde-7ce9bc718319/ddyav88-a9eaa52e-681b-4e0a-a2a6-5e96b8130a6d.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wNGZkMDk2ZS0yMDVjLTRjMDQtYmRkZS03Y2U5YmM3MTgzMTkvZGR5YXY4OC1hOWVhYTUyZS02ODFiLTRlMGEtYTJhNi01ZTk2YjgxMzBhNmQucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.4wjZ5AJqovKx6aN3YpTa1u72LCTjlpSkITItvZWs6rQ",
    glow: "#FFD700",
    powers: ["Hyper-speed Flight", "Neuroshock Beams"],
    strength: 60,
    speed: 100,
    intel: 65,
  },
  {
    id: "echoecho",
    name: "Echo Echo",
    species: "Sonorosian",
    planet: "Sonorosia",
    icon: "🔊",
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/04fd096e-205c-4c04-bdde-7ce9bc718319/ddlccjg-c1630032-d7fd-4037-8098-3e068c2d57c4.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wNGZkMDk2ZS0yMDVjLTRjMDQtYmRkZS03Y2U5YmM3MTgzMTkvZGRsY2NqZy1jMTYzMDAzMi1kN2ZkLTQwMzctODA5OC0zZTA2OGMyZDU3YzQucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.41NAUFZzqb8N-Fs2JmMg4xThRXj2Uitg0XzSUa6BjQY",
    glow: "#FFFFFF",
    powers: ["Sonic Screams", "Self-Duplication"],
    strength: 40,
    speed: 60,
    intel: 75,
  },
  {
    id: "chromastone",
    name: "Chromastone",
    species: "Crystalsapien",
    planet: "Petropia",
    icon: "🌈",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5pkXA2vTPtudld34e7UgL_WHZ4O0LIRt54Q&s",
    glow: "#FF00FF",
    powers: ["Energy Absorption", "Light Blasts"],
    strength: 80,
    speed: 65,
    intel: 70,
  },
  {
    id: "brainstorm",
    name: "Brainstorm",
    species: "Cerebrocrustacean",
    planet: "Encephalonus IV",
    icon: "🦀",
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/04fd096e-205c-4c04-bdde-7ce9bc718319/de4a6xw-53495296-e017-4a3d-8dfd-d985a02b9068.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wNGZkMDk2ZS0yMDVjLTRjMDQtYmRkZS03Y2U5YmM3MTgzMTkvZGU0YTZ4dy01MzQ5NTI5Ni1lMDE3LTRhM2QtOGRmZC1kOTg1YTAyYjkwNjgucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.qStE2AVAwQ97tyU_JZdJmAGuW2HqHssZ7CjhVKg-Sbs",
    glow: "#FFD700",
    powers: ["Electrokinesis", "Super Intellect"],
    strength: 55,
    speed: 45,
    intel: 100,
  },
  {
    id: "spidermonkey",
    name: "Spidermonkey",
    species: "Arachnichimp",
    planet: "Aranhaschimmia",
    icon: "🐵",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc9bqUSEhio_vt53qs5FJkQYZdYLRf19QH1g&s",
    glow: "#4169E1",
    powers: ["Web Shooting", "Wall Crawling", "Agility"],
    strength: 65,
    speed: 90,
    intel: 60,
  },
  {
    id: "goop",
    name: "Goop",
    species: "Polymorph",
    planet: "Viscosia",
    icon: "💧",
    image: "https://preview.redd.it/47090e14kdk71.png?width=471&format=png&auto=webp&s=51a7b93a8e4447990d8cb3ce839ac2aea6062259",
    glow: "#00FF00",
    powers: ["Acid Secretion", "Shapeshifting", "Malleability"],
    strength: 50,
    speed: 70,
    intel: 65,
  },
  {
    id: "alienx",
    name: "Alien X",
    species: "Celestialsapien",
    planet: "Forge of Creation",
    icon: "🌌",
    image: "https://m.media-amazon.com/images/M/MV5BZDEyZmVmZGMtMDAyNi00Zjg1LWEzZjEtM2FmZDcyMmFmNmE0XkEyXkFqcGc@._V1_QL75_UY281_CR155,0,190,281_.jpg",
    glow: "#FFFFFF",
    powers: ["Reality Warping", "Omnipotence"],
    strength: 100,
    speed: 100,
    intel: 100,
  },
  {
    id: "lodestar",
    name: "Lodestar",
    species: "Biosovortian",
    planet: "Unknown",
    icon: "🧲",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-PtGTcikL7M4PtSd0YtUG92RboCjAJE3EEg&s",
    glow: "#FFFF00",
    powers: ["Magnetism", "Regeneration", "Flight"],
    strength: 70,
    speed: 60,
    intel: 85,
  },
  {
    id: "rath",
    name: "Rath",
    species: "Appoplexian",
    planet: "Appoplexia",
    icon: "🐯",
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/04fd096e-205c-4c04-bdde-7ce9bc718319/dekpdab-b1cbe446-52c2-4de8-afb2-b8dbf5f2ca29.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wNGZkMDk2ZS0yMDVjLTRjMDQtYmRkZS03Y2U5YmM3MTgzMTkvZGVrcGRhYi1iMWNiZTQ0Ni01MmMyLTRkZTgtYWZiMi1iOGRiZjVmMmNhMjkucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.3gOFg8rvCBdiZDQYmiDptFfws78BRPYitXQUNq7ICR0",
    glow: "#FF4500",
    powers: ["Expert Combatant", "Wrist Claws", "Fearlessness"],
    strength: 95,
    speed: 80,
    intel: 30,
  },
  {
    id: "waterhazard",
    name: "Water Hazard",
    species: "Orishan",
    planet: "Kiusana",
    icon: "🐚",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuCyCKTLU47i1vYED3ogWMwrUZb8nSGgy5LQ&s",
    glow: "#FF4500",
    powers: ["Hydrokinesis", "Exoskeleton Armor"],
    strength: 75,
    speed: 50,
    intel: 70,
  },
  {
    id: "armodrillo",
    name: "Armodrillo",
    species: "Talpaedan",
    planet: "Terraexcava",
    icon: "🚜",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGj50otxoC8dVllBbpMURHI9s4SDVYVuf97w&s",
    glow: "#FFD700",
    powers: ["Earthquakes", "Digging", "Super Strength"],
    strength: 95,
    speed: 40,
    intel: 55,
  },
];

/* ==================================================================== */

let currentDialIndex = 0;

// Initialize SDK
async function initApp() {
  if (window.elementSdk) {
    await window.elementSdk.init({
      defaultConfig,
      onConfigChange: async (config) => {
        applyConfig(config);
      },
      mapToCapabilities: (config) => ({
        recolorables: [
          {
            get: () => config.primary_color || defaultConfig.primary_color,
            set: (v) => window.elementSdk.setConfig({ primary_color: v }),
          },
          {
            get: () =>
              config.background_color || defaultConfig.background_color,
            set: (v) => window.elementSdk.setConfig({ background_color: v }),
          },
          {
            get: () => config.text_color || defaultConfig.text_color,
            set: (v) => window.elementSdk.setConfig({ text_color: v }),
          },
          {
            get: () => config.card_color || defaultConfig.card_color,
            set: (v) => window.elementSdk.setConfig({ card_color: v }),
          },
          {
            get: () => config.accent_color || defaultConfig.accent_color,
            set: (v) => window.elementSdk.setConfig({ accent_color: v }),
          },
        ],
        borderables: [],
        fontEditable: undefined,
        fontSizeable: undefined,
      }),
      mapToEditPanelValues: (config) =>
        new Map([
          ["site_title", config.site_title || defaultConfig.site_title],
          ["poster_title", config.poster_title || defaultConfig.poster_title],
          ["quote_1", config.quote_1 || defaultConfig.quote_1],
          ["quote_2", config.quote_2 || defaultConfig.quote_2],
          ["hero_title", config.hero_title || defaultConfig.hero_title],
          ["hero_tagline", config.hero_tagline || defaultConfig.hero_tagline],
          ["aliens_title", config.aliens_title || defaultConfig.aliens_title],
          ["quiz_title", config.quiz_title || defaultConfig.quiz_title],
          [
            "evaluation_title",
            config.evaluation_title || defaultConfig.evaluation_title,
          ],
          ["story_title", config.story_title || defaultConfig.story_title],
        ]),
    });
  }

  initializeUI();
}

function applyConfig(config) {
  const siteTitle = document.getElementById("site-title");
  const posterTitle = document.getElementById("poster-title");
  const quote1 = document.getElementById("quote-1");
  const quote2 = document.getElementById("quote-2");
  const heroTitle = document.getElementById("hero-title");
  const heroTagline = document.getElementById("hero-tagline");
  const aliensTitle = document.getElementById("aliens-title");
  const quizTitle = document.getElementById("quiz-title");
  const evaluationTitle = document.getElementById("evaluation-title");
  const storyTitle = document.getElementById("story-title");

  if (siteTitle)
    siteTitle.textContent = config.site_title || defaultConfig.site_title;
  if (posterTitle)
    posterTitle.textContent = config.poster_title || defaultConfig.poster_title;
  if (quote1) quote1.textContent = config.quote_1 || defaultConfig.quote_1;
  if (quote2) quote2.textContent = config.quote_2 || defaultConfig.quote_2;
  if (heroTitle)
    heroTitle.textContent = config.hero_title || defaultConfig.hero_title;
  if (heroTagline)
    heroTagline.textContent = config.hero_tagline || defaultConfig.hero_tagline;
  if (aliensTitle)
    aliensTitle.textContent = config.aliens_title || defaultConfig.aliens_title;
  if (quizTitle)
    quizTitle.textContent = config.quiz_title || defaultConfig.quiz_title;
  if (evaluationTitle)
    evaluationTitle.textContent =
      config.evaluation_title || defaultConfig.evaluation_title;
  if (storyTitle)
    storyTitle.textContent = config.story_title || defaultConfig.story_title;

  // Apply colors
  document.documentElement.style.setProperty(
    "--primary",
    config.primary_color || defaultConfig.primary_color,
  );
  document.documentElement.style.setProperty(
    "--bg-dark",
    config.background_color || defaultConfig.background_color,
  );
  document.documentElement.style.setProperty(
    "--text-main",
    config.text_color || defaultConfig.text_color,
  );
  document.documentElement.style.setProperty(
    "--bg-card",
    config.card_color || defaultConfig.card_color,
  );
  document.documentElement.style.setProperty(
    "--accent",
    config.accent_color || defaultConfig.accent_color,
  );
}

function initializeUI() {
  // Apply poster background image
  const posterBgImg = document.getElementById("posterBackgroundImg");
  if (posterBgImg) {
    posterBgImg.src = posterBackgroundUrl;
  }

  generateAlienCards();
  generateDial();
  setupEventListeners();
  setupQuiz();
  setupEvaluation();
  setupScrollAnimations();
  createParticles();
  updateDial();
}

// Quiz Questions
const quizQuestions = [
  {
    question: "Which alien can control fire and fly using fire jets?",
    options: ["Heatblast", "Four Arms", "Diamondhead", "XLR8"],
    correct: 0,
  },
  {
    question: "What planet is Diamondhead from?",
    options: ["Khoros", "Petropia", "Pyros", "Kinet"],
    correct: 1,
  },
  {
    question: "Which alien is known for super speed?",
    options: ["Wildmutt", "Stinkfly", "XLR8", "Ghostfreak"],
    correct: 2,
  },
  {
    question: "What is Four Arms' species called?",
    options: ["Tetramand", "Pyronite", "Kineceleran", "Galvan"],
    correct: 0,
  },
  {
    question: "Which alien has the highest intelligence?",
    options: ["Upgrade", "Grey Matter", "Heatblast", "Ripjaws"],
    correct: 1,
  },
];

let currentQuizQuestion = 0;
let quizScore = 0;

function setupQuiz() {
  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (currentQuizQuestion >= quizQuestions.length) {
    showQuizResults();
    return;
  }

  const question = quizQuestions[currentQuizQuestion];
  document.getElementById("currentQuestion").textContent =
    currentQuizQuestion + 1;
  document.getElementById("totalQuestions").textContent = quizQuestions.length;
  document.getElementById("questionText").textContent = question.question;
  document.getElementById("quizScore").textContent = quizScore;

  const progress = ((currentQuizQuestion + 1) / quizQuestions.length) * 100;
  document.getElementById("quizProgress").style.width = progress + "%";

  const optionsContainer = document.getElementById("answerOptions");
  optionsContainer.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className =
      "w-full text-left px-6 py-4 bg-gray-800 hover:bg-emerald-600/20 border border-emerald-500/30 rounded-lg transition-all text-white";
    button.textContent = option;
    button.onclick = () => selectAnswer(index);
    optionsContainer.appendChild(button);
  });
}

function selectAnswer(selectedIndex) {
  const question = quizQuestions[currentQuizQuestion];
  const buttons = document.querySelectorAll("#answerOptions button");

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === question.correct) {
      btn.classList.add("bg-emerald-600", "border-emerald-400");
      btn.classList.remove("bg-gray-800");
    } else if (idx === selectedIndex && selectedIndex !== question.correct) {
      btn.classList.add("bg-red-600", "border-red-400");
      btn.classList.remove("bg-gray-800");
    }
  });

  if (selectedIndex === question.correct) {
    quizScore++;
    document.getElementById("quizScore").textContent = quizScore;
  }

  setTimeout(() => {
    currentQuizQuestion++;
    renderQuizQuestion();
  }, 1500);
}

function showQuizResults() {
  document.getElementById("questionSection").classList.add("hidden");
  document.getElementById("quizResult").classList.remove("hidden");

  document.getElementById("finalScore").textContent = quizScore;
  document.getElementById("finalTotal").textContent = quizQuestions.length;

  let emoji = "🏆";
  let message = "";

  if (quizScore === quizQuestions.length) {
    emoji = "🏆";
    message = "Omnitrix Master!";
  } else if (quizScore >= quizQuestions.length * 0.8) {
    emoji = "⭐";
    message = "Alien Expert!";
  } else if (quizScore >= quizQuestions.length * 0.6) {
    emoji = "💪";
    message = "Hero in Training!";
  } else {
    emoji = "📚";
    message = "Keep Learning!";
  }

  document.getElementById("resultEmoji").textContent = emoji;
  document.getElementById("resultMessage").textContent = message;
}

function restartQuiz() {
  currentQuizQuestion = 0;
  quizScore = 0;
  document.getElementById("questionSection").classList.remove("hidden");
  document.getElementById("quizResult").classList.add("hidden");
  renderQuizQuestion();
}

// Evaluation Logic - Trait-based matching
const alienTraits = {
  heatblast: ["strength", "elemental", "flight"],
  fourarms: ["strength", "durability"],
  xlr8: ["speed", "agility"],
  diamondhead: ["durability", "elemental"],
  swampfire: ["strength", "elemental", "agility"],
  humungousaur: ["strength", "durability"],
  bigchill: ["flight", "stealth", "elemental"],
  jetray: ["speed", "flight", "aquatic"],
  echoecho: ["agility", "intelligence"],
  chromastone: ["durability", "elemental", "flight"],
  brainstorm: ["intelligence", "tech", "elemental"],
  spidermonkey: ["agility", "speed"],
  goop: ["agility", "stealth"],
  alienx: ["intelligence", "strength", "flight"],
  lodestar: ["tech", "flight"],
  rath: ["strength", "agility"],
  waterhazard: ["aquatic", "durability", "elemental"],
  armodrillo: ["strength", "durability", "tech"],
};
function setupEvaluation() {
  const toggles = document.querySelectorAll(".eval-toggle");

  toggles.forEach((toggle) => {
    toggle.addEventListener("change", () => {
      calculateMatches();
    });
  });
}

function calculateMatches() {
  const selectedTraits = [];

  // Collect selected traits
  document.querySelectorAll(".eval-toggle:checked").forEach((toggle) => {
    selectedTraits.push(toggle.dataset.trait);
  });

  if (selectedTraits.length === 0) {
    // Show empty state
    const container = document.getElementById("matchesContainer");
    container.innerHTML = `
          <div class="text-center text-gray-500 col-span-full py-12">
            <div class="text-5xl mb-4">🔍</div>
            <p class="font-orbitron">Select traits above to discover your alien matches!</p>
          </div>
        `;
    return;
  }

  // Calculate match scores
  const matches = [];
  Object.keys(alienTraits).forEach((alienId) => {
    const traits = alienTraits[alienId];
    const matchCount = traits.filter((t) => selectedTraits.includes(t)).length;

    if (matchCount > 0) {
      const alien = aliens.find((a) => a.id === alienId);
      if (alien) {
        matches.push({
          alien,
          score: matchCount,
          percentage: Math.round((matchCount / selectedTraits.length) * 100),
        });
      }
    }
  });

  // Sort by score
  matches.sort((a, b) => b.score - a.score);

  // Display matches
  displayMatches(matches);
}

function displayMatches(matches) {
  const container = document.getElementById("matchesContainer");

  if (matches.length === 0) {
    container.innerHTML = `
          <div class="text-center text-gray-500 col-span-full py-12">
            <div class="text-5xl mb-4">😔</div>
            <p class="font-orbitron">No perfect matches found. Try selecting different traits!</p>
          </div>
        `;
    return;
  }

  container.innerHTML = matches
    .slice(0, 6)
    .map(
      (match, index) => `
        <div class="bg-gray-800/50 rounded-xl p-6 border border-emerald-500/20 hover:border-emerald-500/50 transition-all animate-fade-up cursor-pointer" 
             style="animation-delay: ${index * 0.1}s;"
             onclick="openModal(aliens.find(a => a.id === '${match.alien.id}'))">
          <div class="text-center mb-4">
            <img src="${match.alien.image}" 
                 loading="lazy"
                 class="h-32 mx-auto mb-3" 
                 style="filter: drop-shadow(0 0 15px ${match.alien.glow}); object-fit: contain;"
                 alt="${match.alien.name}"
                 onerror="console.error('Match image failed to load:', this.src); this.style.opacity='0.3';">
            <h4 class="font-orbitron text-lg font-bold" style="color: ${match.alien.glow}">${match.alien.name}</h4>
            <p class="text-gray-500 text-xs">${match.alien.species}</p>
          </div>
          
          <div class="mb-3">
            <div class="flex justify-between text-xs mb-1">
              <span class="text-gray-400">Match Score</span>
              <span class="text-emerald-400">${match.percentage}%</span>
            </div>
            <div class="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-1000" style="width: ${match.percentage}%; background: linear-gradient(90deg, ${match.alien.glow}, ${match.alien.glow}88)"></div>
            </div>
          </div>
          
          <div class="flex justify-center gap-1">
            ${alienTraits[match.alien.id]
              .map((trait) => {
                const isMatch = document.querySelector(
                  `.eval-toggle[data-trait="${trait}"]`,
                )?.checked;
                return `<span class="text-xs px-2 py-1 rounded ${isMatch ? "bg-emerald-500/20 text-emerald-400" : "bg-gray-700/50 text-gray-500"}">${getTraitIcon(trait)}</span>`;
              })
              .join("")}
          </div>
        </div>
      `,
    )
    .join("");
}

function getTraitIcon(trait) {
  const icons = {
    strength: "💪",
    speed: "⚡",
    intelligence: "🧠",
    elemental: "🔥",
    durability: "💎",
    flight: "🦅",
    tech: "🤖",
    stealth: "👻",
    aquatic: "🦈",
    agility: "🐕",
  };
  return icons[trait] || "⭐";
}

// Generate Alien Cards
function generateAlienCards() {
  const grid = document.getElementById("alienGrid");
  grid.innerHTML = "";

  aliens.forEach((alien, index) => {
    const card = document.createElement("div");
    card.className = `card-container animate-zoom`;
    card.style.animationDelay = `${index * 0.1}s`;

    card.innerHTML = `
          <div class="card-inner relative w-full h-80">
            <!-- Front -->
            <div class="card-front absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-emerald-500/30 p-6 flex flex-col items-center justify-center">
              <img src="${alien.image}" 
                   loading="lazy"
                   class="w-32 h-32 object-contain mb-4" 
                   style="filter: drop-shadow(0 0 15px ${alien.glow})"
                   alt="${alien.name}"
                   onerror="console.error('Image failed to load:', this.src); this.style.opacity='0.3'; this.alt='${alien.icon}';">
              <h3 class="font-orbitron text-xl font-bold text-emerald-400">${alien.name}</h3>
              <p class="text-gray-500 text-sm mt-1">${alien.species}</p>
              <div class="absolute bottom-4 text-gray-600 text-xs">Hover to flip</div>
            </div>
            
            <!-- Back -->
            <div class="card-back absolute inset-0 bg-gradient-to-br from-gray-900 to-black rounded-xl border border-emerald-500/30 p-6">
              <h3 class="font-orbitron text-lg font-bold text-emerald-400 mb-2">${alien.name}</h3>
              <p class="text-gray-400 text-sm mb-1">🌍 ${alien.planet}</p>
              <p class="text-gray-500 text-xs mb-4">Species: ${alien.species}</p>
              
              <div class="space-y-2 mb-4">
                <div>
                  <span class="text-xs text-gray-400">Strength</span>
                  <div class="h-1.5 bg-gray-700 rounded-full">
                    <div class="h-full rounded-full" style="width: ${alien.strength}%; background: ${alien.glow}"></div>
                  </div>
                </div>
                <div>
                  <span class="text-xs text-gray-400">Speed</span>
                  <div class="h-1.5 bg-gray-700 rounded-full">
                    <div class="h-full rounded-full" style="width: ${alien.speed}%; background: ${alien.glow}"></div>
                  </div>
                </div>
                <div>
                  <span class="text-xs text-gray-400">Intelligence</span>
                  <div class="h-1.5 bg-gray-700 rounded-full">
                    <div class="h-full rounded-full" style="width: ${alien.intel}%; background: ${alien.glow}"></div>
                  </div>
                </div>
              </div>
              
              <div class="text-xs text-gray-400">
                <p class="font-semibold text-emerald-400 mb-1">Powers:</p>
                ${alien.powers.map((p) => `<span class="inline-block mr-1 mb-1">• ${p}</span>`).join("")}
              </div>
            </div>
          </div>
        `;

    card.addEventListener("click", () => openModal(alien));
    grid.appendChild(card);
  });
}

// Generate Dial
function generateDial() {
  // No circular icons needed - we use the center display
  updateDialInfo();
}

function updateDial() {
  const dialCore = document.getElementById("dialCore");
  const dialHourglass = document.getElementById("dialHourglass");
  const dialAlienDisplay = document.getElementById("dialAlienDisplay");

  // Add rotation animation
  if (dialCore) {
    dialCore.classList.add("dial-rotating");
    setTimeout(() => dialCore.classList.remove("dial-rotating"), 500);
  }

  // Show alien
  if (dialHourglass) dialHourglass.style.opacity = "0";
  if (dialAlienDisplay) dialAlienDisplay.style.opacity = "1";

  updateDialInfo();
}

function updateDialInfo() {
  const alien = aliens[currentDialIndex];

  const dialCenterIcon = document.getElementById("dialCenterIcon");
  const dialAlienName = document.getElementById("dialAlienName");
  const dialStatus = document.getElementById("dialStatus");

  if (dialCenterIcon) {
    dialCenterIcon.textContent = alien.icon;
    dialCenterIcon.style.color = alien.glow;
  }

  if (dialAlienName) {
    dialAlienName.textContent = alien.name.toUpperCase();
  }

  if (dialStatus) {
    dialStatus.innerHTML = `◆ ${alien.name.toUpperCase()}`;
    dialStatus.classList.remove("pulse-animation");
  }

  document.getElementById("selectedAlienImg").src = alien.image;
  document.getElementById("selectedAlienImg").style.filter =
    `drop-shadow(0 0 20px ${alien.glow})`;
  document.getElementById("selectedAlienImg").alt = alien.name;
  document.getElementById("selectedAlienName").textContent =
    alien.name.toUpperCase();
  document.getElementById("selectedAlienSpecies").textContent = alien.species;
  document.getElementById("selectedStrength").textContent =
    `${alien.strength}%`;
  document.getElementById("selectedSpeed").textContent = `${alien.speed}%`;
  document.getElementById("selectedIntel").textContent = `${alien.intel}%`;

  // Animate progress bars
  setTimeout(() => {
    document.getElementById("strengthBar").style.width = `${alien.strength}%`;
    document.getElementById("speedBar").style.width = `${alien.speed}%`;
    document.getElementById("intelBar").style.width = `${alien.intel}%`;
  }, 100);
}

// Modal Functions
function openModal(alien) {
  const modal = document.getElementById("alienModal");
  const content = document.getElementById("modalContent");

  content.innerHTML = `
        <div class="text-center mb-8">
          <img src="${alien.image}" 
               loading="lazy"
               class="h-64 mx-auto mb-6" 
               style="filter: drop-shadow(0 0 30px ${alien.glow}); object-fit: contain;"
               alt="${alien.name}"
               onerror="console.error('Modal image failed to load:', this.src); this.style.opacity='0.3';">
          <h2 class="font-orbitron text-4xl font-black" style="color: ${alien.glow}">${alien.name}</h2>
          <p class="text-gray-400 text-lg">${alien.species}</p>
        </div>
        
        <div class="grid md:grid-cols-2 gap-6 mb-8">
          <div class="bg-gray-800/50 rounded-xl p-4">
            <h4 class="font-orbitron text-sm text-emerald-400 mb-3">ORIGIN</h4>
            <p class="text-gray-300">🌍 Planet: <span class="text-white">${alien.planet}</span></p>
            <p class="text-gray-300 mt-1">🧬 Species: <span class="text-white">${alien.species}</span></p>
          </div>
          
          <div class="bg-gray-800/50 rounded-xl p-4">
            <h4 class="font-orbitron text-sm text-emerald-400 mb-3">POWERS</h4>
            <ul class="space-y-1">
              ${alien.powers.map((p) => `<li class="text-gray-300">⚡ ${p}</li>`).join("")}
            </ul>
          </div>
        </div>
        
        <div class="space-y-4">
          <h4 class="font-orbitron text-sm text-emerald-400">STATS</h4>
          
          <div>
            <div class="flex justify-between text-sm mb-1">
              <span class="text-gray-400">💪 Strength</span>
              <span style="color: ${alien.glow}">${alien.strength}%</span>
            </div>
            <div class="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-1000" style="width: 0%; background: linear-gradient(90deg, ${alien.glow}, ${alien.glow}88)"></div>
            </div>
          </div>
          
          <div>
            <div class="flex justify-between text-sm mb-1">
              <span class="text-gray-400">⚡ Speed</span>
              <span style="color: ${alien.glow}">${alien.speed}%</span>
            </div>
            <div class="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-1000" style="width: 0%; background: linear-gradient(90deg, ${alien.glow}, ${alien.glow}88)"></div>
            </div>
          </div>
          
          <div>
            <div class="flex justify-between text-sm mb-1">
              <span class="text-gray-400">🧠 Intelligence</span>
              <span style="color: ${alien.glow}">${alien.intel}%</span>
            </div>
            <div class="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-1000" style="width: 0%; background: linear-gradient(90deg, ${alien.glow}, ${alien.glow}88)"></div>
            </div>
          </div>
        </div>
      `;

  modal.classList.add("active");

  // Animate stats
  setTimeout(() => {
    const bars = content.querySelectorAll(".h-3 > div");
    bars[0].style.width = `${alien.strength}%`;
    bars[1].style.width = `${alien.speed}%`;
    bars[2].style.width = `${alien.intel}%`;
  }, 100);
}

function closeModal() {
  document.getElementById("alienModal").classList.remove("active");
}

// Event Listeners
function setupEventListeners() {
  // Activate button
  document.getElementById("activateBtn").addEventListener("click", () => {
    document.getElementById("aliens").scrollIntoView({ behavior: "smooth" });
  });

  // Dial controls
  document.getElementById("dialPrev").addEventListener("click", () => {
    currentDialIndex = (currentDialIndex - 1 + aliens.length) % aliens.length;
    updateDial();
  });

  document.getElementById("dialNext").addEventListener("click", () => {
    currentDialIndex = (currentDialIndex + 1) % aliens.length;
    updateDial();
  });

  // Transform button
  document.getElementById('transformBtn').addEventListener('click', () => {
  if (omnitrixAudio) {
    omnitrixAudio.currentTime = 0;
    omnitrixAudio.play();
  }
  const alien = aliens[currentDialIndex];
  openModal(alien);
});

  // Dial core click to transform
const dialCore = document.getElementById('dialCore');
const omnitrixAudio = document.getElementById('omnitrixSound'); // Get the audio element

if (dialCore) {
  dialCore.addEventListener('click', () => {
    // Play the classic beep
    if (omnitrixAudio) {
      omnitrixAudio.currentTime = 0; // Reset to start if clicked rapidly
      omnitrixAudio.play();
    }

    const alien = aliens[currentDialIndex];
    const flashEffect = document.getElementById('dialFlashEffect');
    const dialStatus = document.getElementById('dialStatus');
    
    // ... rest of your existing flash and status logic ...
    if (flashEffect) {
      flashEffect.classList.remove('dial-flash');
      void flashEffect.offsetWidth; 
      flashEffect.classList.add('dial-flash');
    }
    
    setTimeout(() => {
      openModal(alien);
    }, 900);
  });
}
  // Quiz restart
  document.getElementById("restartQuiz").addEventListener("click", restartQuiz);

  // Close modal
  document.getElementById("closeModal").addEventListener("click", closeModal);
  document.getElementById("alienModal").addEventListener("click", (e) => {
    if (e.target.id === "alienModal") closeModal();
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") {
      currentDialIndex = (currentDialIndex + 1) % aliens.length;
      updateDial();
    }
    if (e.key === "ArrowLeft") {
      currentDialIndex = (currentDialIndex - 1 + aliens.length) % aliens.length;
      updateDial();
    }
  });
}

// Scroll Animations
function setupScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
  );

  document.querySelectorAll(".animate-fade-up, .animate-zoom").forEach((el) => {
    observer.observe(el);
  });
}

// Particles
function createParticles() {
  const container = document.getElementById("particles");

  setInterval(() => {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animation = `particleFloat ${2 + Math.random() * 2}s ease-out forwards`;
    container.appendChild(particle);

    setTimeout(() => particle.remove(), 4000);
  }, 200);
}

// Initialize
initApp();

(function () {
  function c() {
    var b = a.contentDocument || a.contentWindow.document;
    if (b) {
      var d = b.createElement("script");
      d.innerHTML =
        "window.__CF$cv$params={r:'9c84724d858148e3',t:'MTc3MDE0ODExMy4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";
      b.getElementsByTagName("head")[0].appendChild(d);
    }
  }
  if (document.body) {
    var a = document.createElement("iframe");
    a.height = 1;
    a.width = 1;
    a.style.position = "absolute";
    a.style.top = 0;
    a.style.left = 0;
    a.style.border = "none";
    a.style.visibility = "hidden";
    document.body.appendChild(a);
    if ("loading" !== document.readyState) c();
    else if (window.addEventListener)
      document.addEventListener("DOMContentLoaded", c);
    else {
      var e = document.onreadystatechange || function () {};
      document.onreadystatechange = function (b) {
        e(b);
        "loading" !== document.readyState &&
          ((document.onreadystatechange = e), c());
      };
    }
  }
})();
