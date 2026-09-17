export interface ItineraryStop {
  time: string;
  title: string;
  description: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  summary: string;
  stops: ItineraryStop[];
}

export interface Package {
  id: string;
  name: string;
  tagline: string;
  theme: string;
  emoji: string;
  gradient: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  duration: string;
  groupSize: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: ItineraryDay[];
}

export const themes = [
  "All",
  "Classic",
  "Family",
  "Food & Culture",
  "Pop Culture",
  "Nature & Wellness",
  "Luxury",
] as const;

export const packages: Package[] = [
  {
    id: "classic-tokyo-explorer",
    name: "Classic Tokyo Explorer",
    tagline: "Icons of the city — temples, towers, and neon crossings",
    theme: "Classic",
    emoji: "🗼",
    gradient: "from-rose-500 to-orange-400",
    price: 1099,
    originalPrice: 1399,
    rating: 4.8,
    reviews: 2143,
    duration: "7 days / 6 nights",
    groupSize: "Up to 15 travelers",
    highlights: [
      "Senso-ji Temple & Nakamise shopping street",
      "Shibuya Crossing and Hachiko statue",
      "Tokyo Tower observation deck at sunset",
      "Meiji Shrine forest walk",
      "Tsukiji Outer Market food tasting",
    ],
    included: [
      "6 nights hotel in Shinjuku (3-star)",
      "Daily breakfast",
      "Airport transfers",
      "English-speaking local guide on Days 1-3",
      "All entrance fees per itinerary",
      "7-day Tokyo Metro pass",
    ],
    excluded: ["International flights", "Travel insurance", "Lunch & dinner (except Day 3)", "Personal expenses"],
    itinerary: [
      {
        day: 1,
        title: "Asakusa & Old Tokyo",
        summary: "Arrive and dive into Tokyo's traditional heart.",
        stops: [
          { time: "10:00", title: "Airport pickup & hotel check-in", description: "Private transfer from Narita/Haneda to your Shinjuku hotel." },
          { time: "14:00", title: "Senso-ji Temple", description: "Explore Tokyo's oldest temple and the bustling Nakamise-dori shopping street." },
          { time: "16:30", title: "Tokyo Skytree view", description: "Photo stop at the base of Japan's tallest structure across the Sumida River." },
          { time: "19:00", title: "Welcome dinner", description: "Group izakaya dinner to kick off the trip." },
        ],
      },
      {
        day: 2,
        title: "Shibuya & Harajuku",
        summary: "Modern Tokyo's fashion and youth culture districts.",
        stops: [
          { time: "09:30", title: "Meiji Shrine", description: "Peaceful morning walk through the forested shrine grounds." },
          { time: "11:30", title: "Takeshita Street, Harajuku", description: "Browse quirky boutiques, crepe stalls, and street fashion." },
          { time: "14:00", title: "Shibuya Crossing & Hachiko", description: "Cross the world's busiest intersection and visit the famous loyal dog statue." },
          { time: "16:00", title: "Shibuya Sky observation deck", description: "360-degree rooftop views over the city skyline." },
        ],
      },
      {
        day: 3,
        title: "Tsukiji & Tokyo Tower",
        summary: "A day of food, markets, and iconic skyline views.",
        stops: [
          { time: "08:00", title: "Tsukiji Outer Market", description: "Guided food-tasting walk: fresh sushi, tamagoyaki, and street snacks." },
          { time: "11:00", title: "Hamarikyu Gardens", description: "Traditional garden teahouse break beside the bay." },
          { time: "14:00", title: "Tokyo Tower", description: "Ride to the main observation deck for panoramic city views." },
          { time: "18:00", title: "Roppongi dinner", description: "Group dinner included in a Roppongi Hills restaurant." },
        ],
      },
      {
        day: 4,
        title: "Odaiba & teamLab",
        summary: "Futuristic island district and digital art.",
        stops: [
          { time: "10:00", title: "teamLab Planets/Borderless", description: "Immersive digital art museum experience (tickets included)." },
          { time: "13:00", title: "Odaiba seaside free time", description: "Explore DiverCity, the Gundam statue, and Rainbow Bridge views at your own pace." },
          { time: "17:00", title: "Free evening", description: "Optional Akihabara electronics & anime district add-on available." },
        ],
      },
      {
        day: 5,
        title: "Ueno & Akihabara",
        summary: "Museums, pandas, and an evening in electric town.",
        stops: [
          { time: "09:30", title: "Ueno Park & Zoo", description: "Morning stroll through the park and a visit to see the giant pandas." },
          { time: "12:30", title: "Ameya-Yokocho Market", description: "Browse the lively street market for snacks and bargains." },
          { time: "15:00", title: "Akihabara electronics district", description: "Explore multi-floor anime, manga, and gadget stores." },
        ],
      },
      {
        day: 6,
        title: "Kamakura Day Trip",
        summary: "A coastal escape to Tokyo's historic former capital.",
        stops: [
          { time: "08:30", title: "Train to Kamakura", description: "Scenic ride south to the seaside town of Kamakura." },
          { time: "10:00", title: "Great Buddha of Kamakura", description: "Visit the towering bronze Daibutsu at Kotoku-in." },
          { time: "12:00", title: "Hase-dera Temple", description: "Explore the hillside temple gardens overlooking the coast." },
          { time: "15:00", title: "Komachi-dori shopping street", description: "Browse local snacks and crafts before the train back to Tokyo." },
        ],
      },
      {
        day: 7,
        title: "Shinjuku & Departure",
        summary: "Last views and a relaxed send-off.",
        stops: [
          { time: "09:00", title: "Shinjuku Gyoen National Garden", description: "Stroll through one of Tokyo's most beautiful gardens." },
          { time: "11:30", title: "Omoide Yokocho", description: "Walk through the atmospheric alley of tiny eateries." },
          { time: "13:00", title: "Free time for last-minute shopping", description: "Depachika basements or Don Quijote for souvenirs." },
          { time: "16:00", title: "Airport transfer", description: "Private transfer to Narita/Haneda for departure." },
        ],
      },
    ],
  },
  {
    id: "tokyo-with-kids",
    name: "Tokyo with Kids: Family Magic",
    tagline: "Theme parks, aquariums, and family-friendly fun",
    theme: "Family",
    emoji: "🎡",
    gradient: "from-sky-500 to-cyan-400",
    price: 1699,
    originalPrice: 1999,
    rating: 4.9,
    reviews: 1587,
    duration: "7 days / 6 nights",
    groupSize: "Families & small groups",
    highlights: [
      "Full day at Tokyo DisneySea",
      "Sumida Aquarium penguin encounter",
      "Odaiba Legoland Discovery Center",
      "Ueno Zoo with giant pandas",
      "Pokemon Center shopping stop",
    ],
    included: [
      "6 nights family room hotel near Tokyo Bay",
      "Daily breakfast",
      "Airport transfers with car seats on request",
      "Tokyo DisneySea 1-day passport",
      "All attraction entrance fees",
      "Kid-friendly local guide",
    ],
    excluded: ["International flights", "Travel insurance", "Lunch & dinner", "Souvenirs & optional games"],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Odaiba Fun",
        summary: "Easy first day with indoor family attractions.",
        stops: [
          { time: "11:00", title: "Airport pickup & check-in", description: "Comfortable transfer with child seats available." },
          { time: "15:00", title: "Legoland Discovery Center Tokyo", description: "Build, play, and ride the Lego Factory Tour." },
          { time: "18:00", title: "DiverCity food court dinner", description: "Easy family dining with plenty of choice." },
        ],
      },
      {
        day: 2,
        title: "Tokyo DisneySea",
        summary: "A magical full day at one of the world's most unique Disney parks.",
        stops: [
          { time: "08:30", title: "Early park entry", description: "Beat the queues with early admission." },
          { time: "09:00", title: "Tokyo DisneySea, full day", description: "Rides, shows, and character meet-and-greets all day." },
          { time: "20:00", title: "Evening light show", description: "Watch the nighttime harbor show before heading back." },
        ],
      },
      {
        day: 3,
        title: "Aquarium & Animals",
        summary: "Marine life and gentle wildlife encounters.",
        stops: [
          { time: "09:30", title: "Sumida Aquarium", description: "Walk-through penguin and jellyfish exhibits near Skytree." },
          { time: "12:00", title: "Tokyo Skytree lunch", description: "Family restaurant with skyline views." },
          { time: "14:30", title: "Ueno Zoo", description: "Visit the giant pandas and Ueno Park playgrounds." },
        ],
      },
      {
        day: 4,
        title: "Pokemon & Playful Tokyo",
        summary: "A fun-filled day for young fans and families.",
        stops: [
          { time: "10:00", title: "Pokemon Center Shibuya", description: "Meet Pikachu-themed displays and shop for exclusives." },
          { time: "12:30", title: "Kiddy Land Harajuku", description: "Multi-floor toy wonderland." },
          { time: "15:00", title: "Yoyogi Park picnic & play", description: "Open green space for kids to run around." },
        ],
      },
      {
        day: 5,
        title: "Sanrio Puroland",
        summary: "A full day with Hello Kitty and friends.",
        stops: [
          { time: "09:30", title: "Sanrio Puroland", description: "Character parades, shows, and rides at the indoor Sanrio theme park." },
          { time: "15:00", title: "Ikebukuro arcade time", description: "Family-friendly arcades and claw machines in Ikebukuro." },
          { time: "18:00", title: "Kid-friendly buffet dinner", description: "Easy all-you-can-eat dinner with plenty of choice for picky eaters." },
        ],
      },
      {
        day: 6,
        title: "Yokohama Family Day Trip",
        summary: "Noodles, harbors, and bay views just outside Tokyo.",
        stops: [
          { time: "09:00", title: "Cup Noodles Museum", description: "Design and make your own custom instant noodle cup." },
          { time: "12:00", title: "Minato Mirai waterfront", description: "Lunch with views of the Yokohama Landmark Tower and Ferris wheel." },
          { time: "14:30", title: "Yokohama Hakkeijima Sea Paradise", description: "Aquarium and gentle rides right on the water." },
        ],
      },
      {
        day: 7,
        title: "Souvenirs & Departure",
        summary: "Relaxed morning before heading home.",
        stops: [
          { time: "09:30", title: "Asakusa rickshaw ride", description: "A fun, gentle family activity through Asakusa's streets." },
          { time: "12:00", title: "Last-minute souvenir shopping", description: "Nakamise-dori stalls for snacks and gifts." },
          { time: "15:00", title: "Airport transfer", description: "Private transfer to the airport." },
        ],
      },
    ],
  },
  {
    id: "food-and-culture",
    name: "Tokyo Food & Culture Immersion",
    tagline: "Sushi masterclasses, sake tasting, and hidden izakayas",
    theme: "Food & Culture",
    emoji: "🍣",
    gradient: "from-amber-500 to-red-500",
    price: 1299,
    originalPrice: 1550,
    rating: 4.9,
    reviews: 986,
    duration: "7 days / 6 nights",
    groupSize: "Up to 10 travelers",
    highlights: [
      "Sushi-making class with a professional chef",
      "Sake brewery tour & tasting",
      "Tea ceremony in a traditional house",
      "Depachika gourmet food hall tour",
      "Golden Gai bar hopping night",
    ],
    included: [
      "6 nights boutique ryokan-style hotel",
      "Daily breakfast + 3 dinners + 2 tastings",
      "Airport transfers",
      "All workshop and class fees",
      "Local food-expert guide",
    ],
    excluded: ["International flights", "Travel insurance", "Alcoholic drinks beyond tastings", "Personal expenses"],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Izakaya Night",
        summary: "Settle in and taste real Tokyo nightlife food culture.",
        stops: [
          { time: "12:00", title: "Airport pickup & check-in", description: "Transfer to your boutique hotel in Kagurazaka." },
          { time: "17:00", title: "Kagurazaka backstreet walk", description: "Explore Tokyo's 'Little Kyoto' cobblestone alleys." },
          { time: "19:00", title: "Izakaya dinner tour", description: "Sample yakitori, sashimi, and local sake across two spots." },
        ],
      },
      {
        day: 2,
        title: "Tsukiji & Sushi Class",
        summary: "From market to masterclass.",
        stops: [
          { time: "07:00", title: "Tsukiji Outer Market tour", description: "Source fresh ingredients with your chef-guide." },
          { time: "10:00", title: "Sushi-making class", description: "Hands-on class making nigiri and rolls with a professional chef." },
          { time: "13:00", title: "Free afternoon", description: "Relax or explore Ginza's department stores." },
        ],
      },
      {
        day: 3,
        title: "Tea Ceremony & Sake Brewery",
        summary: "Traditional rituals and craft beverages.",
        stops: [
          { time: "10:00", title: "Traditional tea ceremony", description: "Learn the etiquette and philosophy of chado in a historic tea house." },
          { time: "13:00", title: "Sake brewery tour", description: "Visit a Tokyo-area brewery for a tour and tasting flight." },
          { time: "18:00", title: "Kappabashi kitchen town", description: "Browse the famous street of kitchenware and plastic food replicas." },
        ],
      },
      {
        day: 4,
        title: "Depachika & Golden Gai",
        summary: "Gourmet food halls by day, tiny bars by night.",
        stops: [
          { time: "11:00", title: "Depachika food hall tour", description: "Explore the legendary basement food floors of a Shinjuku department store." },
          { time: "14:00", title: "Ramen tasting crawl", description: "Sample three distinct ramen styles across Shinjuku." },
          { time: "20:00", title: "Golden Gai bar hopping", description: "Visit two of the tiny, atmospheric bars in this legendary alley." },
        ],
      },
      {
        day: 5,
        title: "Yanaka & Wagashi Making",
        summary: "Old Tokyo backstreets and traditional sweets.",
        stops: [
          { time: "10:00", title: "Yanaka Ginza old town", description: "Wander one of Tokyo's last surviving pre-war shopping streets." },
          { time: "13:00", title: "Wagashi-making workshop", description: "Hands-on class crafting traditional Japanese sweets with a local artisan." },
          { time: "16:00", title: "Nezu Shrine", description: "Quiet, colorful shrine grounds just off the beaten path." },
        ],
      },
      {
        day: 6,
        title: "Yokohama Chinatown Day Trip",
        summary: "A second food culture, just a short ride from Tokyo.",
        stops: [
          { time: "09:30", title: "Train to Yokohama", description: "Short scenic ride to Japan's largest Chinatown." },
          { time: "11:00", title: "Yokohama Chinatown food crawl", description: "Sample dim sum, buns, and street snacks across the district." },
          { time: "14:30", title: "Craft beer & sake tasting", description: "Flight tasting at a Yokohama brewery before heading back to Tokyo." },
        ],
      },
      {
        day: 7,
        title: "Markets & Departure",
        summary: "A final taste of Tokyo before flying home.",
        stops: [
          { time: "10:00", title: "Ameya-Yokocho Market", description: "Browse Ueno's lively street market for last snacks and gifts." },
          { time: "13:00", title: "Farewell lunch", description: "Included final group meal." },
          { time: "16:00", title: "Airport transfer", description: "Private transfer to the airport." },
        ],
      },
    ],
  },
  {
    id: "anime-pop-culture",
    name: "Tokyo Anime & Pop Culture Quest",
    tagline: "Akihabara, Ghibli Museum, and otaku culture deep-dive",
    theme: "Pop Culture",
    emoji: "🎮",
    gradient: "from-fuchsia-500 to-purple-500",
    price: 1199,
    originalPrice: 1399,
    rating: 4.7,
    reviews: 1324,
    duration: "7 days / 6 nights",
    groupSize: "Up to 12 travelers",
    highlights: [
      "Ghibli Museum guided visit",
      "Akihabara electronics & anime district",
      "Retro arcade & capsule toy crawl",
      "Nakano Broadway collectibles hunt",
      "Themed cafe experience",
    ],
    included: [
      "6 nights hotel in Akihabara",
      "Daily breakfast",
      "Airport transfers",
      "Ghibli Museum tickets",
      "Themed cafe reservation",
      "Otaku-culture expert guide",
    ],
    excluded: ["International flights", "Travel insurance", "Lunch & dinner (except cafe day)", "Merchandise purchases"],
    itinerary: [
      {
        day: 1,
        title: "Akihabara Arrival",
        summary: "Straight into the heart of otaku culture.",
        stops: [
          { time: "13:00", title: "Airport pickup & check-in", description: "Transfer to your Akihabara hotel." },
          { time: "16:00", title: "Akihabara electronics district", description: "Explore multi-floor anime, manga, and gadget stores." },
          { time: "19:00", title: "Retro arcade night", description: "Classic and modern arcade games, purikura photo booths." },
        ],
      },
      {
        day: 2,
        title: "Ghibli Museum & Kichijoji",
        summary: "A magical day for Studio Ghibli fans.",
        stops: [
          { time: "10:00", title: "Ghibli Museum, Mitaka", description: "Guided tour of the whimsical museum (tickets pre-booked)." },
          { time: "13:00", title: "Inokashira Park stroll", description: "Relax by the pond near the museum." },
          { time: "15:30", title: "Kichijoji shopping street", description: "Independent boutiques and character stores." },
        ],
      },
      {
        day: 3,
        title: "Nakano Broadway & Cafes",
        summary: "Collectibles, retro finds, and themed dining.",
        stops: [
          { time: "10:30", title: "Nakano Broadway", description: "Legendary multi-floor mall for vintage manga, figures, and collectibles." },
          { time: "13:30", title: "Themed cafe lunch", description: "Reserved seating at a popular anime-themed cafe." },
          { time: "16:00", title: "Capsule toy (gacha) crawl", description: "Hunt for rare capsule toys across Akihabara's gacha halls." },
        ],
      },
      {
        day: 4,
        title: "Shibuya & Ikebukuro",
        summary: "Pop culture beyond Akihabara.",
        stops: [
          { time: "10:00", title: "Shibuya's pop-culture stores", description: "Character goods flagship stores and gaming centers." },
          { time: "13:00", title: "Ikebukuro Otome Road", description: "The female-focused counterpart to Akihabara." },
          { time: "16:00", title: "Sunshine City Pokemon & J-World", description: "Themed attractions inside Sunshine City complex." },
        ],
      },
      {
        day: 5,
        title: "Odaiba Pop Culture",
        summary: "Life-size mechs and virtual worlds by the bay.",
        stops: [
          { time: "10:00", title: "Gundam Base Tokyo", description: "Explore the life-size Gundam statue and exhibition at DiverCity." },
          { time: "13:00", title: "VR Zone / Joypolis", description: "Immersive VR attractions and arcade games at Odaiba's indoor park." },
          { time: "17:00", title: "Anime-themed shopping", description: "Character goods stores across the Odaiba malls." },
        ],
      },
      {
        day: 6,
        title: "Yokohama Anime & Noodles",
        summary: "A day-trip mix of collectibles and comfort food.",
        stops: [
          { time: "09:30", title: "Cup Noodles Museum", description: "Interactive museum with a make-your-own noodle cup workshop." },
          { time: "12:30", title: "Yokohama anime & collectible shops", description: "Browse specialty stores in the Yokohama Station area." },
          { time: "15:30", title: "Minato Mirai free time", description: "Relax by the waterfront before heading back to Tokyo." },
        ],
      },
      {
        day: 7,
        title: "Last Hunt & Departure",
        summary: "Final shopping run before flying out.",
        stops: [
          { time: "09:30", title: "Final Akihabara shopping run", description: "Grab any last collectibles or exclusives." },
          { time: "12:00", title: "Farewell lunch", description: "Casual lunch near the hotel." },
          { time: "15:00", title: "Airport transfer", description: "Private transfer to the airport." },
        ],
      },
    ],
  },
  {
    id: "nature-and-wellness",
    name: "Tokyo Nature & Wellness Retreat",
    tagline: "Gardens, onsen day-trips, and quiet mornings",
    theme: "Nature & Wellness",
    emoji: "🌸",
    gradient: "from-emerald-500 to-teal-400",
    price: 1249,
    originalPrice: 1499,
    rating: 4.8,
    reviews: 742,
    duration: "7 days / 6 nights",
    groupSize: "Up to 10 travelers",
    highlights: [
      "Hakone day trip with Mt. Fuji views",
      "Traditional onsen hot spring experience",
      "Shinjuku Gyoen & Rikugien gardens",
      "Morning meditation at a Zen temple",
      "Kawagoe 'Little Edo' countryside day",
    ],
    included: [
      "6 nights hotel near Shinjuku Gyoen",
      "Daily breakfast",
      "Airport transfers",
      "Hakone day-trip transport & ropeway",
      "Onsen entrance fee",
      "Wellness guide",
    ],
    excluded: ["International flights", "Travel insurance", "Lunch & dinner (except Hakone day)", "Spa upgrades"],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Garden Calm",
        summary: "Ease into Tokyo with green spaces.",
        stops: [
          { time: "12:00", title: "Airport pickup & check-in", description: "Transfer to hotel near Shinjuku Gyoen." },
          { time: "15:00", title: "Shinjuku Gyoen National Garden", description: "Quiet afternoon walk among traditional and English-style gardens." },
          { time: "18:00", title: "Light welcome dinner", description: "Simple, healthy izakaya-style meal." },
        ],
      },
      {
        day: 2,
        title: "Zen Morning & Rikugien",
        summary: "Mindfulness and classical garden design.",
        stops: [
          { time: "07:00", title: "Guided meditation session", description: "Morning zazen meditation at a local temple." },
          { time: "10:00", title: "Rikugien Garden", description: "One of Tokyo's most celebrated Edo-period landscape gardens." },
          { time: "14:00", title: "Free afternoon", description: "Optional spa treatments at the hotel." },
        ],
      },
      {
        day: 3,
        title: "Hakone & Mt. Fuji",
        summary: "A full-day escape to hot spring country.",
        stops: [
          { time: "08:00", title: "Depart for Hakone", description: "Scenic transport to the Hakone hot spring region." },
          { time: "10:30", title: "Lake Ashi cruise & ropeway", description: "Views of Mt. Fuji weather permitting, plus volcanic Owakudani valley." },
          { time: "15:00", title: "Onsen hot spring experience", description: "Relax in traditional hot spring baths before returning to Tokyo." },
        ],
      },
      {
        day: 4,
        title: "Kawagoe Little Edo",
        summary: "A step back into Edo-period Japan just outside Tokyo.",
        stops: [
          { time: "09:30", title: "Kawagoe old town", description: "Wander preserved Edo-era warehouse streets and the Bell of Time." },
          { time: "12:30", title: "Local sweet potato treats", description: "Sample Kawagoe's famous sweet potato snacks." },
          { time: "15:00", title: "Return to Tokyo, free evening", description: "Rest or explore nearby gardens at your own pace." },
        ],
      },
      {
        day: 5,
        title: "Nikko Day Trip",
        summary: "Ancient shrines and waterfalls in the mountains.",
        stops: [
          { time: "07:30", title: "Depart for Nikko", description: "Scenic train ride north into the forested mountains of Nikko." },
          { time: "10:00", title: "Toshogu Shrine", description: "Explore the ornate, UNESCO-listed shrine complex." },
          { time: "13:00", title: "Kegon Falls", description: "View one of Japan's most dramatic waterfalls." },
          { time: "16:30", title: "Return to Tokyo", description: "Relaxed evening back at the hotel." },
        ],
      },
      {
        day: 6,
        title: "Mt. Takao Forest Bathing",
        summary: "A gentle hike and quiet nature immersion.",
        stops: [
          { time: "09:00", title: "Mt. Takao cable car & trail", description: "Guided forest-bathing walk up one of Tokyo's sacred mountains." },
          { time: "12:30", title: "Summit views & shrine", description: "Panoramic views and a visit to Yakuo-in Temple." },
          { time: "15:00", title: "Onsen foot bath", description: "Relax tired feet at a hot spring foot bath near the base." },
        ],
      },
      {
        day: 7,
        title: "Slow Morning & Departure",
        summary: "A gentle close to a restorative trip.",
        stops: [
          { time: "09:00", title: "Meiji Shrine forest walk", description: "A final peaceful walk through the shrine's forested grounds." },
          { time: "11:30", title: "Omotesando cafe break", description: "Relaxed coffee and pastries on a tree-lined boulevard." },
          { time: "14:00", title: "Airport transfer", description: "Private transfer to the airport." },
        ],
      },
    ],
  },
  {
    id: "luxury-tokyo",
    name: "Luxury Tokyo Signature Experience",
    tagline: "Private guides, Michelin dining, and five-star stays",
    theme: "Luxury",
    emoji: "🥂",
    gradient: "from-slate-700 to-yellow-500",
    price: 3999,
    originalPrice: 4499,
    rating: 5.0,
    reviews: 318,
    duration: "7 days / 6 nights",
    groupSize: "Private, 1-6 travelers",
    highlights: [
      "Private car & driver throughout",
      "Michelin-starred omakase dinner",
      "Private tea ceremony with a tea master",
      "Helicopter view of Tokyo skyline",
      "Personal shopper in Ginza",
    ],
    included: [
      "6 nights 5-star hotel suite",
      "Daily breakfast + 2 fine-dining dinners",
      "Private airport transfers in a luxury vehicle",
      "Dedicated private guide & driver every day",
      "All exclusive experience fees",
    ],
    excluded: ["International flights (business/first class arrangeable)", "Travel insurance", "Personal shopping budget", "Additional gratuities"],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Style",
        summary: "A seamless, luxurious start to the trip.",
        stops: [
          { time: "12:00", title: "Private luxury transfer", description: "Chauffeured car from the airport to your five-star suite." },
          { time: "16:00", title: "Private Tokyo Tower access", description: "Skip-the-line access with a dedicated guide." },
          { time: "19:30", title: "Michelin-starred dinner", description: "Reserved omakase counter seats at a renowned sushi restaurant." },
        ],
      },
      {
        day: 2,
        title: "Culture, Privately",
        summary: "Exclusive access to Tokyo's cultural heart.",
        stops: [
          { time: "09:00", title: "Private tea ceremony", description: "One-on-one session with a tea master in a historic tea house." },
          { time: "12:00", title: "Senso-ji with private guide", description: "Skip the crowds with early, guided access." },
          { time: "15:00", title: "Ginza personal shopping", description: "Curated shopping experience with a personal stylist." },
        ],
      },
      {
        day: 3,
        title: "Skyline & Bay",
        summary: "See Tokyo from above and along the water.",
        stops: [
          { time: "10:00", title: "Helicopter skyline tour", description: "A bird's-eye view over Tokyo Bay and the city skyline." },
          { time: "13:00", title: "Private yacht cruise", description: "Lunch cruise around Tokyo Bay." },
          { time: "19:00", title: "Fine dining in Roppongi Hills", description: "Reserved table with skyline views." },
        ],
      },
      {
        day: 4,
        title: "Art & Design",
        summary: "Tokyo's design-forward, contemporary side.",
        stops: [
          { time: "10:00", title: "teamLab Planets private slot", description: "Reserved early access before public opening." },
          { time: "13:00", title: "Roppongi art district", description: "Private curator-led tour of contemporary galleries." },
          { time: "16:00", title: "Omotesando architecture walk", description: "Guided tour of flagship stores by renowned architects." },
        ],
      },
      {
        day: 5,
        title: "Private Hakone Escape",
        summary: "A chauffeured day trip to hot spring country.",
        stops: [
          { time: "09:00", title: "Private car to Hakone", description: "Door-to-door chauffeured transfer, no group transport." },
          { time: "11:00", title: "Private Lake Ashi cruise", description: "A reserved boat with Mt. Fuji views, weather permitting." },
          { time: "14:00", title: "Exclusive ryokan lunch & onsen", description: "Private-use hot spring bath and a kaiseki lunch at a luxury ryokan." },
        ],
      },
      {
        day: 6,
        title: "Kamakura & Yokohama, Privately",
        summary: "History and harbor views with a dedicated guide.",
        stops: [
          { time: "10:00", title: "Private Kamakura tour", description: "Skip-the-line access to the Great Buddha and Hase-dera with a private guide." },
          { time: "13:30", title: "Michelin lunch in Yokohama", description: "Reserved table at a Michelin-recognized restaurant overlooking the bay." },
          { time: "16:00", title: "Private Minato Mirai cruise", description: "An evening cruise along the Yokohama waterfront." },
        ],
      },
      {
        day: 7,
        title: "Farewell",
        summary: "A relaxed, elegant departure.",
        stops: [
          { time: "10:00", title: "Private onsen suite morning", description: "In-hotel spa and onsen facilities before check-out." },
          { time: "13:00", title: "Farewell lunch", description: "Final reserved dining experience." },
          { time: "16:00", title: "Private airport transfer", description: "Chauffeured transfer for departure." },
        ],
      },
    ],
  },
];

export const getPackageById = (id: string) => packages.find((p) => p.id === id);
