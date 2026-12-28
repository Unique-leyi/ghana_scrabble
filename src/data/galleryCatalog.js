const HEIGHT_PATTERN = [
  "h-80",
  "h-60",
  "h-72",
  "h-96",
  "h-64",
  "h-80",
];

const RAW_PHOTOS = [
  // SCAG Trials (9 unique photos)
  { id: "trial-1", src: require("../assets/images/trial_1.jpg"), category: "SCAG Trials", year: "2023", title: "SCAG National Trials — Opening Boards", location: "Accra, Ghana" },
  { id: "trial-2", src: require("../assets/images/trial_2.jpg"), category: "SCAG Trials", year: "2023", title: "Table One Concentration", location: "Accra, Ghana" },
  { id: "trial-3", src: require("../assets/images/trial_3.jpg"), category: "SCAG Trials", year: "2023", title: "Clock Management Under Pressure", location: "Accra, Ghana" },
  { id: "trial-4", src: require("../assets/images/trial_4.jpg"), category: "SCAG Trials", year: "2023", title: "Qualifying Rounds in Full Swing", location: "Accra, Ghana" },
  { id: "trial-5", src: require("../assets/images/trial_5.jpg"), category: "SCAG Trials", year: "2023", title: "SCAG Contenders Reviewing Pairings", location: "Accra, Ghana" },
  { id: "trial-6", src: require("../assets/images/trial_6.jpg"), category: "SCAG Trials", year: "2023", title: "Endgame Tile Tracking", location: "Accra, Ghana" },
  { id: "trial-7", src: require("../assets/images/trial_7.jpg"), category: "SCAG Trials", year: "2023", title: "Championship Hall Focus", location: "Accra, Ghana" },
  { id: "trial-8", src: require("../assets/images/trial_8.jpg"), category: "SCAG Trials", year: "2023", title: "National Squad Selection Desk", location: "Accra, Ghana" },
  { id: "trial-9", src: require("../assets/images/trial_9.jpg"), category: "SCAG Trials", year: "2023", title: "Post-Round Camaraderie", location: "Accra, Ghana" },

  // Abuja (9 unique photos)
  { id: "abuja-1", src: require("../assets/images/gallery_1.jpg"), category: "Abuja", year: "2022", title: "Abuja Championship Arena", location: "Abuja" },
  { id: "abuja-2", src: require("../assets/images/gallery_2.jpg"), category: "Abuja", year: "2022", title: "Team Ghana on Continental Duty", location: "Abuja" },
  { id: "abuja-3", src: require("../assets/images/gallery_3.jpg"), category: "Abuja", year: "2022", title: "West African Matchup", location: "Abuja" },
  { id: "abuja-4", src: require("../assets/images/gallery_4.jpg"), category: "Abuja", year: "2022", title: "High-Stakes Round Action", location: "Abuja" },
  { id: "abuja-5", src: require("../assets/images/gallery_5.jpg"), category: "Abuja", year: "2022", title: "Tournament Floor Overview", location: "Abuja" },
  { id: "abuja-6", src: require("../assets/images/gallery_9.jpg"), category: "Abuja", year: "2022", title: "Masters Division Showdown", location: "Abuja" },
  { id: "abuja-7", src: require("../assets/images/gallery_10.jpg"), category: "Abuja", year: "2022", title: "Mid-Round Board Analysis", location: "Abuja" },
  { id: "abuja-8", src: require("../assets/images/gallery_11.jpg"), category: "Abuja", year: "2022", title: "Continental Delegates & Players", location: "Abuja" },
  { id: "abuja-9", src: require("../assets/images/gallery_12.jpg"), category: "Abuja", year: "2022", title: "Abuja Closing Highlights", location: "Abuja" },

  // Edo (8 unique photos)
  { id: "edo-1", src: require("../assets/images/gallery_6.jpg"), category: "Edo", year: "2022", title: "Edo Open Championship Tables", location: "Benin City" },
  { id: "edo-2", src: require("../assets/images/gallery_7.jpg"), category: "Edo", year: "2022", title: "Precision Play on the Main Floor", location: "Benin City" },
  { id: "edo-3", src: require("../assets/images/gallery_8.jpg"), category: "Edo", year: "2022", title: "Regional Rivals Face Off", location: "Benin City" },
  { id: "edo-4", src: require("../assets/images/gallery_13.jpg"), category: "Edo", year: "2022", title: "Ghana Delegation in Edo", location: "Benin City" },
  { id: "edo-5", src: require("../assets/images/gallery_14.jpg"), category: "Edo", year: "2022", title: "Scorecard Verification", location: "Benin City" },
  { id: "edo-6", src: require("../assets/images/gallery_15.jpg"), category: "Edo", year: "2022", title: "Late-Round Tension", location: "Benin City" },
  { id: "edo-7", src: require("../assets/images/gallery_16.jpg"), category: "Edo", year: "2022", title: "Awards & Recognition", location: "Benin City" },
  { id: "edo-8", src: require("../assets/images/gallery_17.jpg"), category: "Edo", year: "2022", title: "Tournament Community Portrait", location: "Benin City" },

  // Ilorin (11 unique photos)
  { id: "ilorin-1", src: require("../assets/images/ilorin_1.jpg"), category: "Ilorin", year: "2022", title: "Ilorin Championship Opening", location: "Ilorin" },
  { id: "ilorin-2", src: require("../assets/images/ilorin_2.jpg"), category: "Ilorin", year: "2022", title: "Classic Board Craftsmanship", location: "Ilorin" },
  { id: "ilorin-3", src: require("../assets/images/ilorin_3.jpg"), category: "Ilorin", year: "2022", title: "Strategic Opening Moves", location: "Ilorin" },
  { id: "ilorin-4", src: require("../assets/images/ilorin_4.jpg"), category: "Ilorin", year: "2022", title: "Focused Match Play", location: "Ilorin" },
  { id: "ilorin-5", src: require("../assets/images/ilorin_5.jpg"), category: "Ilorin", year: "2022", title: "PANASA Players Gathering", location: "Ilorin" },
  { id: "ilorin-6", src: require("../assets/images/ilorin_6.jpg"), category: "Ilorin", year: "2022", title: "Championship Round Pairings", location: "Ilorin" },
  { id: "ilorin-7", src: require("../assets/images/ilorin_7.jpg"), category: "Ilorin", year: "2022", title: "Deep Endgame Calculation", location: "Ilorin" },
  { id: "ilorin-8", src: require("../assets/images/ilorin_8.jpg"), category: "Ilorin", year: "2022", title: "Afternoon Session Intensity", location: "Ilorin" },
  { id: "ilorin-9", src: require("../assets/images/ilorin_9.jpg"), category: "Ilorin", year: "2022", title: "Podium Contenders in Action", location: "Ilorin" },
  { id: "ilorin-10", src: require("../assets/images/ilorin_10.jpg"), category: "Ilorin", year: "2022", title: "Officials & Players Showcase", location: "Ilorin" },
  { id: "ilorin-11", src: require("../assets/images/ilorin_11.jpg"), category: "Ilorin", year: "2022", title: "Closing Ceremony Celebration", location: "Ilorin" },
];

export const GALLERY_PHOTOS = RAW_PHOTOS.map((item, idx) => ({
  ...item,
  heightClass: HEIGHT_PATTERN[idx % HEIGHT_PATTERN.length],
}));

export const GALLERY_CATEGORIES = [
  "All",
  "SCAG Trials",
  "Abuja",
  "Edo",
  "Ilorin",
];
