// ============================================================
//  EDIT THIS FILE to change the text on the website.
//  Photos are NOT listed here. They are picked up automatically
//  from the folders inside  public/images  (see README.md).
// ============================================================

export const site = {
  name: "Rissa Kwek",
  role: "Photographer",
  location: "Singapore",
  description:
    "Rissa Kwek is a Singapore photographer covering concerts, events, the National Day Parade, street, sports and dance.",

  // Contact details (shown in the footer and the Contact link)
  email: "kwekrissa@gmail.com",
  instagram: "https://www.instagram.com/r1554.k",
  instagramHandle: "@r1554.k",

  // Text on the home page
  homeFeaturedTitle: "Selected work",
  homeBrowseTitle: "Browse the work",
  homeContentTitle: "Content creation",
  homeContentIntro:
    "Short videos, recaps and behind-the-scenes from the shoots.",
};

// The About page. One string = one paragraph. Edit freely.
export const about = {
  heading: "About Rissa",
  paragraphs: [
    "Rissa Kwek is a photographer based in Singapore. She photographs the moments that move fast: the first note of a concert, the crowd on the night of the National Day Parade, a sprint finish, a dancer at the top of a jump.",
    "Her work spans concerts, events, the National Day Parade, street, sports and dance. Across all of it she looks for the same thing: the split second where energy, light and emotion line up, so that people who were there remember it and people who were not can feel it.",
    "Alongside photography, Rissa creates short-form content, including recaps and behind-the-scenes videos, that shows how the pictures get made.",
    "She is available for event coverage, performances, sports and commissioned shoots. Get in touch to talk about your project.",
  ],
};

// ------------------------------------------------------------
//  Categories and events
//
//  slug  = the folder name inside public/images (lowercase, no spaces)
//  Each event's slug = a folder inside its category folder.
//  Example: public/images/concerts/my-first-concert/
// ------------------------------------------------------------
export const categories = [
  {
    slug: "concerts",
    title: "Concerts",
    blurb: "Stage light, sweat and sound, from the front barrier to the back of the hall.",
    events: [
      { slug: "Fusion-26", title: "Fusion '26", date: "2026", location: "Singapore", description: "Youth concert at Scape" },
      { slug: "VOTW-26", title: "Voices of the World International Choir Festival 2026", date: "2026", location: "Singapore", description: "International Choir Festival" },
      ],
  },
  {
    slug: "events",
    title: "Events",
    blurb: "Launches, gatherings and celebrations, covered the way the people in the room remember them.",
    events: [
      { slug: "VOTW-26", title: "Voices of the World International Choir Festival 2026", date: "2026", location: "Singapore", description: "International Choir Festival" },
      { slug: "ictxplore-2026", title: "ICTxplore 2026", date: "2026", location: "Singapore", description: "A few words about this event." },
      { slug: "klc-3", title: "Kids Learn Code 3rd Year Anniversary", date: "2025", location: "Singapore", description: "A few words about this event." },
      { slug: "dcb-ydcd", title: "Digital Citizenship Board Youth Digital Dialogue 2025", date: "2025", location: "Singapore", description: "A few words about this event." },
      { slug: "Chingay 2024", title: "Chingay 2024", date: "2024", location: "Singapore", description: "A few words about this event." },
      { slug: "rideforrations", title: "Ride For Rations 2026", date: "2026", location: "Singapore", description: "A few words about this event." },
    ],
  },
  {
    slug: "national-day-parade",
    title: "National Day Parade",
    blurb: "Rehearsals, the main night and everything in between.",
    events: [
      { slug: "ndp25", title: "NDP 2025", date: "", location: "Singapore", description: "At the Padang." },
      { slug: "ndp26", title: "NDP 2026", date: "", location: "Singapore", description: "At the Kallang." },
    ],
  },
  {
    slug: "street",
    title: "Street",
    blurb: "Ordinary streets, unrepeatable moments.",
    events: [
      { slug: "bnw", title: "Street series bnw", date: "2026", location: "Singapore", description: "A few words about this series." },
      { slug: "non-bnw", title: "Street series colour", date: "2026", location: "Singapore", description: "A few words about this series." },
      { slug: "planes", title: "Aviation", date: "2025-6", location: "Singapore", description: "A few words about this series." },
    ],
  },
  {
    slug: "sports",
    title: "Sports",
    blurb: "Effort, speed and the half second that decides it.",
    events: [
      { slug: "sailing" , title: "Singapore Sailing", date: "2025-6", location: "Singapore", description: "A few words about this event." },
      { slug: "fencing", title: "Fencing Singapore", date: "2025", location: "Singapore", description: "A few words about this event." },
      { slug: "archery", title: "Archery Association of Singapore", date: "2025", location: "Singapore", description: "A few words about this event." },
      { slug: "tnf", title: "Track and Field Singapore", date: "2025", location: "Singapore", description: "A few words about this event." },
      { slug: "others", title: "Others", date: "2025", location: "Singapore", description: "A few words about this event." },
    ],
  },
  {
    slug: "dance",
    title: "Dance",
    blurb: "Movement held still, without losing the motion.",
    events: [
      { slug: "portraits", title: "Portraits for The Presence Project", date: "2026", location: "Singapore", description: "A few words about this performance." },
      { slug: "moedancecamp", title: "MOE Dance Camp 2026", date: "2026", location: "Singapore", description: "A few words about this performance." },
    ],
  },
];

// ------------------------------------------------------------
//  Content creation
//  image = a file name inside  public/images/content/
//  url   = where the video lives (Instagram, TikTok, YouTube...)
// ------------------------------------------------------------
export const contentIntro =
  "Short videos, recaps and behind-the-scenes from the shoots. Tap any piece to watch it on the original platform.";

export const content = [
  { title: "Fireworks behind the scenes reel", platform: "Instagram", url: "https://www.instagram.com/reel/DdVpfYLJtD1/?gwpx=azVzbnd5Mzh3MGl2", image: "fireworks-recap.jpg", blurb: "Highlights from the night." },
  { title: "Behind the scenes at NDP", platform: "Instagram", url: "https://www.instagram.com/reel/Dcvn7qWpV9r/?fqnt=d2s4bTM4NWRueTBx", image: "ndp-bts.jpg", blurb: "What a parade day looks like from the camera side." },
  { title: "Street walk", platform: "Instagram", url: "https://www.instagram.com/reel/DdypKf3JrRt/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA== ", image: "street-walk.jpg", blurb: "One afternoon, one camera." },
];
