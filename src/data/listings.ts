export interface Listing {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  categorySlug: string;
  website: string;
  logo: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  sponsored: boolean;
  verified: boolean;
  tags: string[];
  location: string;
  founded: string;
  employees: string;
  pricing: string;
  affiliateUrl?: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  {
    id: "1",
    slug: "music-production",
    name: "Music Production",
    description: "Studios, producers, and beat makers for your sound.",
    icon: "🎵",
    count: 5,
  },
  {
    id: "2",
    slug: "recording-studios",
    name: "Recording Studios",
    description: "Professional recording spaces for artists and bands.",
    icon: "🎙️",
    count: 4,
  },
  {
    id: "3",
    slug: "music-marketing",
    name: "Music Marketing",
    description: "Promotion, PR, and playlist pitching services.",
    icon: "📣",
    count: 4,
  },
  {
    id: "4",
    slug: "distribution",
    name: "Distribution",
    description: "Get your music on every platform worldwide.",
    icon: "🌐",
    count: 3,
  },
  {
    id: "5",
    slug: "music-videos",
    name: "Music Videos",
    description: "Directors, cinematographers, and video production.",
    icon: "🎬",
    count: 3,
  },
  {
    id: "6",
    slug: "mixing-mastering",
    name: "Mixing & Mastering",
    description: "Polish your tracks to a professional finish.",
    icon: "🎚️",
    count: 3,
  },
  {
    id: "7",
    slug: "artist-management",
    name: "Artist Management",
    description: "Managers and agencies to guide your career.",
    icon: "🤝",
    count: 2,
  },
  {
    id: "8",
    slug: "music-licensing",
    name: "Music Licensing",
    description: "License your music for TV, film, ads, and games.",
    icon: "📋",
    count: 2,
  },
];

export const listings: Listing[] = [
  // Music Production
  {
    id: "1",
    slug: "kobraa-beats",
    name: "KOBRAA Beats",
    tagline: "Trap, Drill & Hip-Hop Instrumentals",
    description:
      "Premium beats crafted for independent artists. Exclusive and non-exclusive licenses available. Custom production on request. Trusted by artists across the country.",
    category: "Music Production",
    categorySlug: "music-production",
    website: "https://kobraabeats.com",
    logo: "🐍",
    rating: 4.9,
    reviewCount: 128,
    featured: true,
    sponsored: true,
    verified: true,
    tags: ["trap", "drill", "hip-hop", "custom beats", "exclusive"],
    location: "Atlanta, GA",
    founded: "2018",
    employees: "1-10",
    pricing: "From $29",
  },
  {
    id: "2",
    slug: "streetwave-productions",
    name: "StreetWave Productions",
    tagline: "West Coast Vibes, World Class Beats",
    description:
      "LA-based production house specializing in West Coast hip-hop, R&B, and melodic trap. Over 500 beats in catalog. Fast turnaround on custom orders.",
    category: "Music Production",
    categorySlug: "music-production",
    website: "https://streetwavepro.com",
    logo: "🌊",
    rating: 4.7,
    reviewCount: 94,
    featured: true,
    sponsored: false,
    verified: true,
    tags: ["west coast", "r&b", "melodic trap", "custom"],
    location: "Los Angeles, CA",
    founded: "2020",
    employees: "1-10",
    pricing: "From $49",
  },
  {
    id: "3",
    slug: "midnight-sound-lab",
    name: "Midnight Sound Lab",
    tagline: "Dark Atmospheric Beats for Visionaries",
    description:
      "Specializing in dark, cinematic, and atmospheric production. Ideal for artists with a unique aesthetic. Sample packs also available.",
    category: "Music Production",
    categorySlug: "music-production",
    website: "https://midnightsoundlab.com",
    logo: "🌙",
    rating: 4.6,
    reviewCount: 61,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["dark", "cinematic", "atmospheric", "sample packs"],
    location: "Chicago, IL",
    founded: "2019",
    employees: "1-10",
    pricing: "From $39",
  },
  {
    id: "4",
    slug: "trap-nation-studio",
    name: "Trap Nation Studio",
    tagline: "Hard-Hitting Trap Bangers",
    description:
      "Home of the hardest trap beats in the game. Co-signs from major label artists. Beats ready for commercial release.",
    category: "Music Production",
    categorySlug: "music-production",
    website: "https://trapnationstudio.com",
    logo: "🔥",
    rating: 4.5,
    reviewCount: 83,
    featured: false,
    sponsored: false,
    verified: false,
    tags: ["trap", "hard", "commercial", "major label"],
    location: "Houston, TX",
    founded: "2017",
    employees: "1-10",
    pricing: "From $59",
  },
  {
    id: "5",
    slug: "golden-era-productions",
    name: "Golden Era Productions",
    tagline: "Classic Hip-Hop & Boom Bap",
    description:
      "Bringing the golden age of hip-hop into the modern era. Sample-based production, boom bap, and East Coast flavor.",
    category: "Music Production",
    categorySlug: "music-production",
    website: "https://goldnerapro.com",
    logo: "🏆",
    rating: 4.8,
    reviewCount: 47,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["boom bap", "sample-based", "east coast", "classic hip-hop"],
    location: "New York, NY",
    founded: "2016",
    employees: "1-10",
    pricing: "From $35",
  },

  // Recording Studios
  {
    id: "6",
    slug: "apex-recording-studio",
    name: "Apex Recording Studio",
    tagline: "Pro-Level Recording in the Heart of Atlanta",
    description:
      "Fully equipped SSL console, Neve preamps, and a world-class vocal booth. Hourly and block booking available. In-house engineer included.",
    category: "Recording Studios",
    categorySlug: "recording-studios",
    website: "https://apexrecordingstudio.com",
    logo: "🎙️",
    rating: 4.8,
    reviewCount: 112,
    featured: true,
    sponsored: true,
    verified: true,
    tags: ["ssl console", "neve", "vocal booth", "in-house engineer"],
    location: "Atlanta, GA",
    founded: "2015",
    employees: "11-50",
    pricing: "From $75/hr",
  },
  {
    id: "7",
    slug: "diamond-cut-studios",
    name: "Diamond Cut Studios",
    tagline: "Where Stars Are Made",
    description:
      "Multi-room recording facility in Miami. State-of-the-art gear, comfortable lounge, and in-house video capabilities.",
    category: "Recording Studios",
    categorySlug: "recording-studios",
    website: "https://diamondcutstudios.com",
    logo: "💎",
    rating: 4.7,
    reviewCount: 88,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["multi-room", "video", "miami", "state-of-the-art"],
    location: "Miami, FL",
    founded: "2018",
    employees: "11-50",
    pricing: "From $85/hr",
  },
  {
    id: "8",
    slug: "northside-studio",
    name: "Northside Studio",
    tagline: "Affordable Pro Recording",
    description:
      "Budget-friendly professional recording for independent artists. Friendly staff, fast turnaround, and quality results.",
    category: "Recording Studios",
    categorySlug: "recording-studios",
    website: "https://northsidestudio.com",
    logo: "🎤",
    rating: 4.4,
    reviewCount: 56,
    featured: false,
    sponsored: false,
    verified: false,
    tags: ["affordable", "independent", "fast turnaround"],
    location: "Detroit, MI",
    founded: "2020",
    employees: "1-10",
    pricing: "From $45/hr",
  },
  {
    id: "9",
    slug: "sound-vault-studios",
    name: "Sound Vault Studios",
    tagline: "Legendary Rooms, Legendary Sound",
    description:
      "Historic studio with rooms that have hosted platinum artists. Analog warmth meets modern workflow.",
    category: "Recording Studios",
    categorySlug: "recording-studios",
    website: "https://soundvaultstudios.com",
    logo: "🏛️",
    rating: 4.9,
    reviewCount: 203,
    featured: true,
    sponsored: false,
    verified: true,
    tags: ["analog", "platinum", "legendary", "historic"],
    location: "Nashville, TN",
    founded: "2008",
    employees: "11-50",
    pricing: "From $150/hr",
  },

  // Music Marketing
  {
    id: "10",
    slug: "viral-push-media",
    name: "Viral Push Media",
    tagline: "Playlist Pitching & Organic Growth",
    description:
      "Specializing in Spotify playlist pitching, Instagram promotion, and TikTok content strategy for independent artists.",
    category: "Music Marketing",
    categorySlug: "music-marketing",
    website: "https://viralpushmedia.com",
    logo: "📣",
    rating: 4.6,
    reviewCount: 74,
    featured: true,
    sponsored: true,
    verified: true,
    tags: ["spotify", "playlist pitching", "instagram", "tiktok"],
    location: "Remote",
    founded: "2021",
    employees: "1-10",
    pricing: "From $199/mo",
    affiliateUrl: "https://viralpushmedia.com?ref=kobraa",
  },
  {
    id: "11",
    slug: "kobraa-pr",
    name: "KOBRAA PR",
    tagline: "Hip-Hop PR That Gets Results",
    description:
      "Press releases, blog placements, and interview bookings for independent hip-hop artists. Network of 200+ media contacts.",
    category: "Music Marketing",
    categorySlug: "music-marketing",
    website: "https://kobraapr.com",
    logo: "📰",
    rating: 4.8,
    reviewCount: 42,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["pr", "press release", "blog", "media"],
    location: "New York, NY",
    founded: "2022",
    employees: "1-10",
    pricing: "From $299/mo",
  },
  {
    id: "12",
    slug: "streamline-promotions",
    name: "Streamline Promotions",
    tagline: "Radio & Digital Promotion",
    description:
      "Urban radio promotion, digital playlisting, and streaming strategy. Relationships with program directors across 50+ markets.",
    category: "Music Marketing",
    categorySlug: "music-marketing",
    website: "https://streamlinepromo.com",
    logo: "📻",
    rating: 4.5,
    reviewCount: 58,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["radio", "digital", "streaming", "urban"],
    location: "Los Angeles, CA",
    founded: "2019",
    employees: "11-50",
    pricing: "From $499/mo",
  },
  {
    id: "13",
    slug: "fanbase-builders",
    name: "Fanbase Builders",
    tagline: "Build a Real, Loyal Fanbase",
    description:
      "Audience growth strategy, email list building, and community management. No bots, no fake streams — real fans only.",
    category: "Music Marketing",
    categorySlug: "music-marketing",
    website: "https://fanbasebuilders.com",
    logo: "👥",
    rating: 4.7,
    reviewCount: 31,
    featured: false,
    sponsored: false,
    verified: false,
    tags: ["audience growth", "email", "community", "organic"],
    location: "Remote",
    founded: "2023",
    employees: "1-10",
    pricing: "From $149/mo",
    affiliateUrl: "https://fanbasebuilders.com?ref=kobraa",
  },

  // Distribution
  {
    id: "14",
    slug: "drop-empire",
    name: "Drop Empire",
    tagline: "Distribute to 150+ Platforms",
    description:
      "Independent music distribution to Spotify, Apple Music, Tidal, and 150+ platforms. Keep 100% of your royalties.",
    category: "Distribution",
    categorySlug: "distribution",
    website: "https://dropempire.com",
    logo: "🌐",
    rating: 4.7,
    reviewCount: 189,
    featured: true,
    sponsored: false,
    verified: true,
    tags: ["distribution", "spotify", "apple music", "royalties"],
    location: "Remote",
    founded: "2020",
    employees: "11-50",
    pricing: "From $19.99/yr",
    affiliateUrl: "https://dropempire.com?ref=kobraa",
  },
  {
    id: "15",
    slug: "independent-release",
    name: "Independent Release",
    tagline: "Simple, Fast, No Middlemen",
    description:
      "The fastest way to get your music live. Upload today, live in 24 hours on major platforms. Free tier available.",
    category: "Distribution",
    categorySlug: "distribution",
    website: "https://independentrelease.com",
    logo: "🚀",
    rating: 4.5,
    reviewCount: 97,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["fast", "free tier", "upload", "24 hours"],
    location: "Remote",
    founded: "2021",
    employees: "1-10",
    pricing: "Free / From $9.99/yr",
    affiliateUrl: "https://independentrelease.com?ref=kobraa",
  },
  {
    id: "16",
    slug: "crown-distribution",
    name: "Crown Distribution",
    tagline: "Label-Level Distribution for Indies",
    description:
      "Premium distribution with analytics dashboard, playlist pitching support, sync licensing opportunities, and dedicated account manager.",
    category: "Distribution",
    categorySlug: "distribution",
    website: "https://crowndistribution.com",
    logo: "👑",
    rating: 4.8,
    reviewCount: 63,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["premium", "analytics", "sync", "account manager"],
    location: "New York, NY",
    founded: "2018",
    employees: "11-50",
    pricing: "From $49.99/yr",
  },

  // Music Videos
  {
    id: "17",
    slug: "lens-royale",
    name: "Lens Royale",
    tagline: "Cinematic Music Video Production",
    description:
      "Full music video production from concept to delivery. Red camera, drone footage, color grading included. Credits with major artists.",
    category: "Music Videos",
    categorySlug: "music-videos",
    website: "https://lensroyale.com",
    logo: "🎬",
    rating: 4.9,
    reviewCount: 71,
    featured: true,
    sponsored: true,
    verified: true,
    tags: ["cinematic", "red camera", "drone", "color grading"],
    location: "Atlanta, GA",
    founded: "2019",
    employees: "1-10",
    pricing: "From $1,500",
  },
  {
    id: "18",
    slug: "street-vision-films",
    name: "Street Vision Films",
    tagline: "Authentic Street-Level Visual Storytelling",
    description:
      "Guerrilla-style music video production with a raw, authentic aesthetic. Perfect for hip-hop and rap artists.",
    category: "Music Videos",
    categorySlug: "music-videos",
    website: "https://streetvisionfilms.com",
    logo: "📹",
    rating: 4.6,
    reviewCount: 44,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["guerrilla", "authentic", "street", "hip-hop"],
    location: "Chicago, IL",
    founded: "2021",
    employees: "1-10",
    pricing: "From $500",
  },
  {
    id: "19",
    slug: "vivid-creative-studios",
    name: "Vivid Creative Studios",
    tagline: "Bold Visuals for Bold Artists",
    description:
      "Creative video production with artistic direction, custom sets, and post-production. We make art, not just videos.",
    category: "Music Videos",
    categorySlug: "music-videos",
    website: "https://vividcreativestudios.com",
    logo: "🎨",
    rating: 4.7,
    reviewCount: 38,
    featured: false,
    sponsored: false,
    verified: false,
    tags: ["creative", "artistic", "custom sets", "post-production"],
    location: "Los Angeles, CA",
    founded: "2020",
    employees: "1-10",
    pricing: "From $1,000",
  },

  // Mixing & Mastering
  {
    id: "20",
    slug: "clarity-mix",
    name: "Clarity Mix",
    tagline: "Mix & Master That Hits Every Speaker",
    description:
      "Professional mixing and mastering for hip-hop, R&B, and trap. Stems accepted. 48-hour turnaround. Revisions included.",
    category: "Mixing & Mastering",
    categorySlug: "mixing-mastering",
    website: "https://claritymix.com",
    logo: "🎚️",
    rating: 4.8,
    reviewCount: 156,
    featured: true,
    sponsored: false,
    verified: true,
    tags: ["mixing", "mastering", "hip-hop", "48hr turnaround"],
    location: "Remote",
    founded: "2019",
    employees: "1-10",
    pricing: "From $75/track",
    affiliateUrl: "https://claritymix.com?ref=kobraa",
  },
  {
    id: "21",
    slug: "loud-and-clear-audio",
    name: "Loud & Clear Audio",
    tagline: "Radio-Ready Masters Every Time",
    description:
      "LANDR-alternative with a human touch. Every master checked by a certified engineer. Streaming, radio, and vinyl ready.",
    category: "Mixing & Mastering",
    categorySlug: "mixing-mastering",
    website: "https://loudandclearaudio.com",
    logo: "🔊",
    rating: 4.6,
    reviewCount: 82,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["mastering", "radio-ready", "streaming", "certified engineer"],
    location: "Nashville, TN",
    founded: "2020",
    employees: "1-10",
    pricing: "From $49/track",
  },
  {
    id: "22",
    slug: "bass-pressure-audio",
    name: "Bass Pressure Audio",
    tagline: "Punchy Low End That Knocks",
    description:
      "Mixing specialist with expertise in making hip-hop and trap hit hard. Trusted by beatmakers and artists on SoundCloud and Spotify.",
    category: "Mixing & Mastering",
    categorySlug: "mixing-mastering",
    website: "https://basspressureaudio.com",
    logo: "💥",
    rating: 4.7,
    reviewCount: 64,
    featured: false,
    sponsored: false,
    verified: false,
    tags: ["mixing", "low end", "trap", "hip-hop"],
    location: "Remote",
    founded: "2021",
    employees: "1-10",
    pricing: "From $60/track",
  },

  // Artist Management
  {
    id: "23",
    slug: "rise-management-group",
    name: "Rise Management Group",
    tagline: "Strategic Career Development for Artists",
    description:
      "Full-service artist management including booking, branding, label deals, and strategy. We invest in your long-term success.",
    category: "Artist Management",
    categorySlug: "artist-management",
    website: "https://risemanagementgroup.com",
    logo: "🤝",
    rating: 4.8,
    reviewCount: 27,
    featured: true,
    sponsored: false,
    verified: true,
    tags: ["management", "booking", "branding", "label deals"],
    location: "Atlanta, GA",
    founded: "2017",
    employees: "11-50",
    pricing: "15-20% commission",
  },
  {
    id: "24",
    slug: "indie-artist-collective",
    name: "Indie Artist Collective",
    tagline: "Management for the Independent Mindset",
    description:
      "Boutique management group focused on artists who want to stay independent while growing their fanbase and income.",
    category: "Artist Management",
    categorySlug: "artist-management",
    website: "https://indieartistcollective.com",
    logo: "🌱",
    rating: 4.6,
    reviewCount: 19,
    featured: false,
    sponsored: false,
    verified: true,
    tags: ["indie", "boutique", "independent", "fanbase"],
    location: "Remote",
    founded: "2022",
    employees: "1-10",
    pricing: "10-15% commission",
  },

  // Music Licensing
  {
    id: "25",
    slug: "sync-vault",
    name: "Sync Vault",
    tagline: "Get Your Music in TV, Film & Ads",
    description:
      "Sync licensing platform connecting independent artists with music supervisors. Non-exclusive submissions accepted.",
    category: "Music Licensing",
    categorySlug: "music-licensing",
    website: "https://syncvault.com",
    logo: "📋",
    rating: 4.7,
    reviewCount: 53,
    featured: true,
    sponsored: false,
    verified: true,
    tags: ["sync", "tv", "film", "music supervisors"],
    location: "Los Angeles, CA",
    founded: "2020",
    employees: "11-50",
    pricing: "Free / 30% commission",
    affiliateUrl: "https://syncvault.com?ref=kobraa",
  },
  {
    id: "26",
    slug: "license-my-beat",
    name: "License My Beat",
    tagline: "Automated Beat Licensing for Producers",
    description:
      "Sell beat licenses on autopilot. Set your prices, upload your beats, and earn while you sleep. Integrates with your website.",
    category: "Music Licensing",
    categorySlug: "music-licensing",
    website: "https://licensemybeat.com",
    logo: "⚙️",
    rating: 4.5,
    reviewCount: 41,
    featured: false,
    sponsored: false,
    verified: false,
    tags: ["beat licensing", "automated", "producer", "website integration"],
    location: "Remote",
    founded: "2021",
    employees: "1-10",
    pricing: "From $19/mo",
    affiliateUrl: "https://licensemybeat.com?ref=kobraa",
  },
];

// Helper functions
export function getFeaturedListings(): Listing[] {
  return listings.filter((l) => l.featured);
}

export function getSponsoredListings(): Listing[] {
  return listings.filter((l) => l.sponsored);
}

export function getListingBySlug(slug: string): Listing | undefined {
  return listings.find((l) => l.slug === slug);
}

export function getListingsByCategory(categorySlug: string): Listing[] {
  return listings.filter((l) => l.categorySlug === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function searchListings(query: string): Listing[] {
  const q = query.toLowerCase();
  return listings.filter(
    (l) =>
      l.name.toLowerCase().includes(q) ||
      l.tagline.toLowerCase().includes(q) ||
      l.description.toLowerCase().includes(q) ||
      l.tags.some((t) => t.toLowerCase().includes(q)) ||
      l.category.toLowerCase().includes(q) ||
      l.location.toLowerCase().includes(q)
  );
}
