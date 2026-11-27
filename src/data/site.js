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
  email: "kwekrissa@example.com",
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
      { slug: "event-1", title: "Concert name one", date: "2026", location: "Singapore", description: "A few words about this show." },
      { slug: "event-2", title: "Concert name two", date: "2026", location: "Singapore", description: "A few words about this show." },
    ],
  },
  {
    slug: "events",
    title: "Events",
    blurb: "Launches, gatherings and celebrations, covered the way the people in the room remember them.",
    events: [
      { slug: "event-1", title: "Event name one", date: "2026", location: "Singapore", description: "A few words about this event." },
      { slug: "event-2", title: "Event name two", date: "2026", location: "Singapore", description: "A few words about this event." },
    ],
  },
  {
    slug: "national-day-parade",
    title: "National Day Parade",
    blurb: "Rehearsals, the main night and everything in between.",
    events: [
      { slug: "gun-salute", title: "Ceremonial gun salute", date: "", location: "Singapore", description: "The gun crews, the salute and the flypast, from the pontoon at the water's edge." },
      { slug: "stands-and-fireworks", title: "The stands and the fireworks", date: "", location: "Singapore", description: "Empty seats waiting for the crowd, and the night sky when the show ends." },
    ],
  },
  {
    slug: "street",
    title: "Street",
    blurb: "Ordinary streets, unrepeatable moments.",
    events: [
      { slug: "event-1", title: "Street series one", date: "2026", location: "Singapore", description: "A few words about this series." },
      { slug: "event-2", title: "Street series two", date: "2026", location: "Singapore", description: "A few words about this series." },
    ],
  },
  {
    slug: "sports",
    title: "Sports",
    blurb: "Effort, speed and the half second that decides it.",
    events: [
      { slug: "event-1", title: "Sports event one", date: "2026", location: "Singapore", description: "A few words about this event." },
      { slug: "event-2", title: "Sports event two", date: "2026", location: "Singapore", description: "A few words about this event." },
    ],
  },
  {
    slug: "dance",
    title: "Dance",
    blurb: "Movement held still, without losing the motion.",
    events: [
      { slug: "event-1", title: "Dance performance one", date: "2026", location: "Singapore", description: "A few words about this performance." },
      { slug: "event-2", title: "Dance performance two", date: "2026", location: "Singapore", description: "A few words about this performance." },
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
  { title: "Concert recap reel", platform: "Instagram", url: "https://www.instagram.com/", image: "concert-recap.jpg", blurb: "Highlights from the night." },
  { title: "Behind the scenes at NDP", platform: "Instagram", url: "https://www.tiktok.com/", image: "ndp-bts.jpg", blurb: "What a parade day looks like from the camera side." },
  { title: "Street walk", platform: "Instagram", url: "https://www.youtube.com/", image: "street-walk.jpg", blurb: "One afternoon, one camera." },
];
