// Event definitions. Add future events (Hockey India League, National Games…) here.

export const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

// Spellings seen on official and media tables -> canonical name
export const TEAM_ALIASES = {
  "andhara pradesh": "Andhra Pradesh", "ap": "Andhra Pradesh",
  "orissa": "Odisha", "pondicherry": "Puducherry", "uttaranchal": "Uttarakhand",
  "nct of delhi": "Delhi", "new delhi": "Delhi",
  "j&k": "Jammu and Kashmir", "j & k": "Jammu and Kashmir", "jammu & kashmir": "Jammu and Kashmir",
  "jammu kashmir": "Jammu and Kashmir",
  "andaman & nicobar": "Andaman and Nicobar Islands", "andaman and nicobar": "Andaman and Nicobar Islands",
  "andaman & nicobar islands": "Andaman and Nicobar Islands", "a&n islands": "Andaman and Nicobar Islands",
  "dnh & dd": "Dadra and Nagar Haveli and Daman and Diu", "dnhdd": "Dadra and Nagar Haveli and Daman and Diu",
  "dadra & nagar haveli and daman & diu": "Dadra and Nagar Haveli and Daman and Diu",
  "dadra and nagar haveli": "Dadra and Nagar Haveli and Daman and Diu",
  "tn": "Tamil Nadu", "up": "Uttar Pradesh", "mp": "Madhya Pradesh", "wb": "West Bengal",
  "hp": "Himachal Pradesh"
};

export const SPORT_ALIASES = {
  "table tennis": "Table tennis", "tt": "Table tennis", "kho-kho": "Kho Kho", "khokho": "Kho Kho",
  "weight lifting": "Weightlifting", "thang-ta": "Thang Ta", "thangta": "Thang Ta",
  "kalaripayattu": "Kalarippayattu",
  "mallakhamba": "Mallakhamb", "yoga": "Yogasana", "yogasan": "Yogasana", "soft ball": "Softball",
  "track and field": "Athletics", "aquatics": "Swimming"
};

export const EVENTS = {
  "kiyg-2026": {
    id: "kiyg-2026",
    name: "Khelo India Youth Games 2026",
    short: "KIYG 2026",
    type: "domestic",
    host: "Telangana",
    edition: 8,
    start: "2026-12-11",
    end: "2026-12-22",
    timezone: "Asia/Kolkata",
    teams: STATES,
    cities: [
      ["Hyderabad", ["Badminton", "Basketball", "Boxing", "Cycling", "Fencing", "Football", "Gatka",
        "Gymnastics", "Hockey", "Kalarippayattu", "Kho Kho", "Mallakhamb", "Rowing", "Shooting",
        "Softball", "Swimming", "Tennis", "Thang Ta", "Volleyball", "Weightlifting", "Wrestling", "Yogasana"]],
      ["Hanamkonda", ["Athletics"]], ["Khammam", ["Archery"]], ["Karimnagar", ["Judo"]],
      ["Nizamabad", ["Table tennis"]], ["Mahbubnagar", ["Kabaddi"]]
    ],
    demo: ["Sailing"],
    defending: "Maharashtra",
    keywords: ["khelo india youth games", "kiyg", "khelo india"],
    defaults: {
      watch: [
        { name: "DD Sports", how: "TV channel · live telecast" },
        { name: "Prasar Bharati Sports", how: "YouTube · free live streams", url: "https://www.youtube.com/@prasarbharatisports" },
        { name: "Waves", how: "Prasar Bharati's OTT app" },
        { name: "Khelo India", how: "Official schedule and results", url: "https://www.kheloindia.gov.in" }
      ],
      config: {
        // Official medal tally page or its data URL. Set from the admin page once it's live.
        tallyUrl: "",
        // Press-release feeds. PIB's English national feed; filtered to Khelo India items.
        feeds: [
          { url: "https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3", official: true }
        ],
        // Pages (not feeds) to read for results, e.g. a results page on kheloindia.gov.in
        pages: [],
        youtubeHandle: "@prasarbharatisports",
        searchSweep: true,           // Gemini + Google Search sweep -> review queue only
        collectors: { medals: true, results: true, highlights: true },
        activeHoursIST: [7, 24],     // collectors run 07:00–24:00 India time on Games days
        limits: { maxTeamJump: 25, maxTotalJump: 150 },
        extraTeams: []               // approved non-state teams, added when you approve them
      }
    }
  }
};

export const OFFICIAL_DOMAINS = [
  "pib.gov.in", "kheloindia.gov.in", "sportsauthorityofindia.gov.in", "yas.gov.in", "yas.nic.in",
  "sports.yas.gov.in", "newsonair.gov.in", "prasarbharati.gov.in"
];

export const sportsOf = ev => ev.cities.flatMap(c => c[1]).sort((a, b) => a.localeCompare(b));
