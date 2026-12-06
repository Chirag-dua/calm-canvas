// The moods we know about. Each one is a small recipe for how the picture should look.
const MOODS = [
  { key: "rain", name: "Rain", words: ["rain", "rainy", "monsoon", "drizzle", "storm", "stormy", "cloud", "cloudy", "grey"],
    bg: "#0f2a3a", colours: ["#a8dadc", "#8ecae6", "#bde0fe", "#cdb4db", "#9db4c0"], speed: 0.006, density: 1.0 },
  { key: "ocean", name: "Ocean", words: ["ocean", "sea", "beach", "wave", "waves", "water", "calm", "peaceful", "quiet", "relax", "relaxed"],
    bg: "#023047", colours: ["#8ecae6", "#219ebc", "#a8dadc", "#bde0fe", "#caf0f8"], speed: 0.008, density: 1.0 },
  { key: "forest", name: "Forest", words: ["forest", "green", "garden", "plants", "plant", "tree", "trees", "nature", "leaf", "leaves", "grass"],
    bg: "#14281d", colours: ["#b7e4c7", "#95d5b2", "#74c69d", "#d8f3dc", "#e9edc9"], speed: 0.007, density: 1.1 },
  { key: "sunset", name: "Sunset", words: ["sunset", "evening", "golden", "warm", "cozy", "diwali", "lamp", "candle", "festival"],
    bg: "#2b1a2e", colours: ["#ffb4a2", "#ffcdb2", "#e5989b", "#ffd6a5", "#b5838d"], speed: 0.007, density: 0.9 },
  { key: "night", name: "Night", words: ["night", "sleep", "sleepy", "moon", "stars", "star", "dark", "midnight", "dream"],
    bg: "#0b1026", colours: ["#c8b6ff", "#b8c0ff", "#bbd0ff", "#e7c6ff", "#ffffff"], speed: 0.005, density: 0.85 },
  { key: "sunrise", name: "Sunrise", words: ["sunrise", "morning", "dawn", "fresh", "spring", "new", "hope", "happy"],
    bg: "#1d2f4a", colours: ["#ffd6a5", "#fdffb6", "#ffadad", "#caffbf", "#9bf6ff"], speed: 0.008, density: 1.0 }
];

// Turn what the person typed into a mood.
// Returns { mood, matched }. If nothing matches, we pick a random calm mood and say matched: false.
// If two moods match equally well, the one earlier in the list wins.
function matchMood(text, random) {
  const pick = random || Math.random;
  const clean = String(text || "").toLowerCase().slice(0, 40);
  const tokens = clean.split(/[^a-z]+/).filter(Boolean);
  let best = null;
  let bestScore = 0;
  for (const m of MOODS) {
    let score = 0;
    for (const t of tokens) {
      if (m.words.includes(t)) score = score + 1;
    }
    if (score > bestScore) {
      best = m;
      bestScore = score;
    }
  }
  if (best) return { mood: best, matched: true };
  return { mood: MOODS[Math.floor(pick() * MOODS.length)], matched: false };
}
