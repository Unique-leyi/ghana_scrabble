const HEIGHT_PATTERN = [
  "h-80",
  "h-60",
  "h-72",
  "h-96",
  "h-64",
  "h-80",
];

const RAW_PHOTOS = [
  // 13th African Games — Accra (14 photos)
  { id: "aag-1", src: "/images/gallery/aag_1.jpg", category: "African Games", year: "2024", title: "13th African Games Scrabble Hall Setup", location: "Accra, Ghana" },
  { id: "aag-1b", src: "/images/gallery/aag_1b.jpg", category: "African Games", year: "2024", title: "Championship Tables Ready for Play", location: "Accra, Ghana" },
  { id: "aag-2", src: "/images/gallery/aag_2.jpg", category: "African Games", year: "2024", title: "Continental Contenders in Action", location: "Accra, Ghana" },
  { id: "aag-3", src: "/images/gallery/aag_3.jpg", category: "African Games", year: "2024", title: "High-Stakes Board Concentration", location: "Accra, Ghana" },
  { id: "aag-4", src: "/images/gallery/aag_4.jpg", category: "African Games", year: "2024", title: "Accra 2023 Scrabble Arena Floor", location: "Accra, Ghana" },
  { id: "aag-5", src: "/images/gallery/aag_5.jpg", category: "African Games", year: "2024", title: "Table One Feature Matchup", location: "Accra, Ghana" },
  { id: "aag-6", src: "/images/gallery/aag_6.jpg", category: "African Games", year: "2024", title: "Team Ghana Representing with Pride", location: "Accra, Ghana" },
  { id: "aag-7", src: "/images/gallery/aag_7.jpg", category: "African Games", year: "2024", title: "Mid-Round Clock & Rack Strategy", location: "Accra, Ghana" },
  { id: "aag-8", src: "/images/gallery/aag_8.jpg", category: "African Games", year: "2024", title: "PANASA & SCAG Officials on Duty", location: "Accra, Ghana" },
  { id: "aag-8a", src: "/images/gallery/aag_8a.jpg", category: "African Games", year: "2024", title: "Scorecard & Pairings Review", location: "Accra, Ghana" },
  { id: "aag-9", src: "/images/gallery/aag_9.jpg", category: "African Games", year: "2024", title: "Endgame Precision Under the Lights", location: "Accra, Ghana" },
  { id: "aag-10", src: "/images/gallery/aag_10.jpg", category: "African Games", year: "2024", title: "African Games Delegates & Players", location: "Accra, Ghana" },
  { id: "aag-11", src: "/images/gallery/aag_11.jpg", category: "African Games", year: "2024", title: "Medal Contention Rounds", location: "Accra, Ghana" },
  { id: "aag-12", src: "/images/gallery/aag_12.jpg", category: "African Games", year: "2024", title: "13th African Games Closing Moments", location: "Accra, Ghana" },

  // Team Ghana & SCAG International (8 photos)
  { id: "scag-1", src: "/images/gallery/scag_1.jpg", category: "SCAG Showcase", year: "2024", title: "Ghanaian Heritage on the World Stage", location: "International" },
  { id: "scag-2", src: "/images/gallery/scag_2.jpg", category: "SCAG Showcase", year: "2024", title: "Team Ghana Championship Delegation", location: "Accra, Ghana" },
  { id: "scag-3", src: "/images/gallery/scag_3.jpg", category: "SCAG Showcase", year: "2024", title: "SCAG Masters & Officials", location: "Accra, Ghana" },
  { id: "scag-4", src: "/images/gallery/scag_4.jpg", category: "SCAG Showcase", year: "2024", title: "National Championship Highlight", location: "Accra, Ghana" },
  { id: "scag-5", src: "/images/gallery/scag_5.jpg", category: "SCAG Showcase", year: "2024", title: "Competitive Play & Sportsmanship", location: "Accra, Ghana" },
  { id: "scag-6", src: "/images/gallery/scag_6.jpg", category: "SCAG Showcase", year: "2024", title: "SCAG Tournament Community", location: "Accra, Ghana" },
  { id: "scag-7", src: "/images/gallery/scag_7.jpg", category: "SCAG Showcase", year: "2024", title: "Trophy & Recognition Moments", location: "Accra, Ghana" },
  { id: "scag-8", src: "/images/gallery/scag_8.jpg", category: "SCAG Showcase", year: "2024", title: "Scrabble Association of Ghana Family", location: "Accra, Ghana" },

  // Side Events & Arena (7 photos)
  { id: "side-1", src: "/images/gallery/side_1.jpg", category: "Side Events", year: "2024", title: "Tournament Desk & Main Hall", location: "Accra, Ghana" },
  { id: "side-2", src: "/images/gallery/side_2.jpg", category: "Side Events", year: "2024", title: "Side Event Opening Rounds", location: "Accra, Ghana" },
  { id: "side-3", src: "/images/gallery/side_3.jpg", category: "Side Events", year: "2024", title: "Focused Matchup on the Floor", location: "Accra, Ghana" },
  { id: "side-4", src: "/images/gallery/side_4.jpg", category: "Side Events", year: "2024", title: "Players Analyzing the Board", location: "Accra, Ghana" },
  { id: "side-5", src: "/images/gallery/side_5.jpg", category: "Side Events", year: "2024", title: "Afternoon Session Competition", location: "Accra, Ghana" },
  { id: "side-6", src: "/images/gallery/side_6.jpg", category: "Side Events", year: "2024", title: "Post-Game Discussion & Camaraderie", location: "Accra, Ghana" },
  { id: "side-7", src: "/images/gallery/side_7.jpg", category: "Side Events", year: "2024", title: "Side Event Closing Highlights", location: "Accra, Ghana" },

  // Board Craft & Community (6 photos)
  { id: "comm-1", src: "/images/gallery/news3.jpeg", category: "Community", year: "2024", title: "SCAG Federation Spotlight", location: "Accra, Ghana" },
  { id: "comm-2", src: "/images/gallery/news4.jpeg", category: "Community", year: "2024", title: "Ghana Scrabble Community Gathering", location: "Accra, Ghana" },
  { id: "comm-3", src: "/images/gallery/scrabble_1.png", category: "Community", year: "2024", title: "Classic Championship Scrabble Board", location: "Accra, Ghana" },
  { id: "comm-4", src: "/images/gallery/scrabble_2.png", category: "Community", year: "2024", title: "Tournament Tiles in Motion", location: "Accra, Ghana" },
  { id: "comm-5", src: "/images/gallery/scrabble_3.png", category: "Community", year: "2024", title: "Precision Word Craftsmanship", location: "Accra, Ghana" },
  { id: "comm-6", src: "/images/gallery/scrabble_4.jpg", category: "Community", year: "2024", title: "Close-Up on the Scrabble Grid", location: "Accra, Ghana" },
];

export const GALLERY_PHOTOS = RAW_PHOTOS.map((item, idx) => ({
  ...item,
  heightClass: HEIGHT_PATTERN[idx % HEIGHT_PATTERN.length],
}));

export const GALLERY_CATEGORIES = [
  "All",
  "African Games",
  "SCAG Showcase",
  "Side Events",
  "Community",
];
