export interface Place {
  id: string;
  name: string;
  category: string;
  emoji: string;
  gradient: string;
  description: string;
  area: string;
}

export const places: Place[] = [
  {
    id: "senso-ji",
    name: "Senso-ji Temple",
    category: "Temple",
    emoji: "⛩️",
    gradient: "from-red-500 to-rose-400",
    description: "Tokyo's oldest and most iconic Buddhist temple, fronted by the bustling Nakamise shopping street.",
    area: "Asakusa",
  },
  {
    id: "shibuya-crossing",
    name: "Shibuya Crossing",
    category: "Landmark",
    emoji: "🚦",
    gradient: "from-indigo-500 to-blue-400",
    description: "The world's busiest pedestrian scramble, surrounded by neon screens and city energy.",
    area: "Shibuya",
  },
  {
    id: "tokyo-tower",
    name: "Tokyo Tower",
    category: "Landmark",
    emoji: "🗼",
    gradient: "from-orange-500 to-red-400",
    description: "The red-and-white Eiffel-inspired tower with sweeping observation decks over the city.",
    area: "Minato",
  },
  {
    id: "meiji-shrine",
    name: "Meiji Shrine",
    category: "Shrine",
    emoji: "🌳",
    gradient: "from-green-600 to-emerald-400",
    description: "A tranquil forested shrine dedicated to Emperor Meiji, minutes from busy Harajuku.",
    area: "Shibuya",
  },
  {
    id: "teamlab",
    name: "teamLab Planets/Borderless",
    category: "Digital Art",
    emoji: "🎆",
    gradient: "from-purple-500 to-pink-400",
    description: "Immersive, borderless digital art installations that blur the line between art and space.",
    area: "Odaiba / Toyosu",
  },
  {
    id: "tsukiji",
    name: "Tsukiji Outer Market",
    category: "Food Market",
    emoji: "🍣",
    gradient: "from-amber-500 to-yellow-400",
    description: "A food-lover's paradise of fresh sushi, street snacks, and kitchen tool shops.",
    area: "Tsukiji",
  },
  {
    id: "akihabara",
    name: "Akihabara",
    category: "Pop Culture",
    emoji: "🎮",
    gradient: "from-fuchsia-500 to-violet-400",
    description: "Electric town turned anime and gaming mecca, packed with arcades and character stores.",
    area: "Chiyoda",
  },
  {
    id: "ueno-park",
    name: "Ueno Park & Zoo",
    category: "Park",
    emoji: "🐼",
    gradient: "from-lime-500 to-green-400",
    description: "Sprawling park with museums, a zoo with giant pandas, and stunning cherry blossoms in spring.",
    area: "Ueno",
  },
  {
    id: "odaiba",
    name: "Odaiba",
    category: "Waterfront",
    emoji: "🌉",
    gradient: "from-cyan-500 to-sky-400",
    description: "A futuristic man-made island with the Rainbow Bridge, malls, and the Gundam statue.",
    area: "Tokyo Bay",
  },
  {
    id: "shinjuku-gyoen",
    name: "Shinjuku Gyoen",
    category: "Garden",
    emoji: "🌸",
    gradient: "from-pink-500 to-rose-300",
    description: "One of Tokyo's largest and most beautiful gardens, blending Japanese, French, and English styles.",
    area: "Shinjuku",
  },
  {
    id: "harajuku",
    name: "Harajuku & Takeshita Street",
    category: "Fashion",
    emoji: "🎀",
    gradient: "from-pink-400 to-fuchsia-300",
    description: "The epicenter of Tokyo's youth fashion, crepe stalls, and colorful street style.",
    area: "Shibuya",
  },
  {
    id: "ghibli-museum",
    name: "Ghibli Museum",
    category: "Museum",
    emoji: "🧸",
    gradient: "from-sky-400 to-emerald-300",
    description: "A whimsical museum celebrating the art and worlds of Studio Ghibli, in Mitaka.",
    area: "Mitaka",
  },
];
