import { Article, Author, Comment } from "../types";

export const DUMMY_AUTHORS: Record<string, Author> = {
  chidi: {
    id: "author-1",
    name: "Chidi Okafor",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    role: "Senior Tech & Fintech Editor",
    bio: "Covering the vibrant tech ecosystem across Yaba, Lagos, and scaling digital infrastructure across West Africa.",
    socials: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
    },
  },
  fatima: {
    id: "author-2",
    name: "Fatima Aliyu",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    role: "Chief Policy & Business Analyst",
    bio: "Specializing in macroeconomic policy, CBN monetary reforms, and international trade treaties out of Abuja.",
    socials: {
      twitter: "https://twitter.com",
      website: "https://fatimaliyu.ng",
    },
  },
  olumide: {
    id: "author-3",
    name: "Olumide Adebayo",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
    role: "Energy & Infrastructure Correspondent",
    bio: "Investigating power grid decentralization, renewable solar transitions, and petroleum sector developments.",
    socials: { linkedin: "https://linkedin.com" },
  },
};

export const DUMMY_ARTICLES: Article[] = [
  {
    id: "1",
    title:
      "Lagos Tech Hubs Surge as Venture Capital Funding Rebounds Across Yaba and Victoria Island",
    slug: "lagos-tech-hubs-surge-vc-funding",
    excerpt:
      "Nigerian startups secure significant foreign and local investments in Q3, signaling renewed confidence in West Africa’s digital economy.",
    content: [
      "The technology landscape across Lagos is experiencing a powerful resurgence. Co-working spaces and innovation hubs from Yaba to Victoria Island are reporting record occupancy rates as early-stage and Series A funding rounds successfully close.",
      "Industry leaders note that homegrown fintech, logistics, and agritech solutions are pivoting toward sustainable revenue models rather than rapid cash burn. This pragmatic shift has attracted major institutional investors looking for scalable impact across the continent.",
      "Local founders are also leveraging artificial intelligence and localized language models to build products tailored specifically for informal retail merchants and small-scale entrepreneurs.",
    ],
    category: "Technology",
    author: DUMMY_AUTHORS.chidi,
    publishedAt: "July 20, 2026",
    readTime: "4 min read",
    imageUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&auto=format&fit=crop&q=80",
    isFeatured: true,
    isTrending: true,
    tags: ["Tech", "Lagos", "Startups", "Fintech", "Yaba"],
    reactions: { like: 420, love: 215, funny: 14, wow: 310, sad: 5, angry: 2 },
    commentsCount: 52,
  },
  {
    id: "2",
    title:
      "Central Bank of Nigeria Unveils New Guidelines to Strengthen Commercial Bank Liquidity",
    slug: "cbn-guidelines-commercial-bank-liquidity",
    excerpt:
      "The apex bank introduces capital adequacy measures aimed at insulating domestic financial institutions against foreign exchange volatility.",
    content: [
      "In a bid to foster long-term macroeconomic stability, the Central Bank of Nigeria (CBN) has released a comprehensive framework governing banking capitalization thresholds and risk management standards.",
      "Financial analysts in Lagos and Abuja have praised the proactive regulatory stance, noting that Nigerian banks maintain strong capital buffers to absorb external shocks while supporting productive sectors like manufacturing and agriculture.",
      "Commercial lenders are already aligning their digital banking infrastructure to comply with the new audit directives ahead of the upcoming quarter.",
    ],
    category: "Business",
    author: DUMMY_AUTHORS.fatima,
    publishedAt: "July 19, 2026",
    readTime: "5 min read",
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&auto=format&fit=crop&q=80",
    isFeatured: false,
    isTrending: true,
    isEditorPick: true,
    tags: ["CBN", "Economy", "Banking", "Finance", "Abuja"],
    reactions: { like: 280, love: 95, funny: 12, wow: 140, sad: 45, angry: 28 },
    commentsCount: 38,
  },
  {
    id: "3",
    title:
      "Solar Energy Adoption Soars Among Residential Estates Across Lekki and Ibadan",
    slug: "solar-energy-adoption-residential-estates",
    excerpt:
      "High demand for independent renewable power systems drives solar component imports and local installation startups across major urban centers.",
    content: [
      "Driven by the need for reliable and cost-effective electricity, homeowners and estate managers are rapidly transitioning to independent solar inverter systems.",
      "Engineering firms specializing in photovoltaic installations report unprecedented backlogs as households seek off-grid independence. The boom has also spurred local technical training programs for young electricians and solar technicians.",
      "Experts emphasize that government tax waivers on renewable energy equipment are accelerating this green transition across Nigerian cities.",
    ],
    category: "Environment",
    author: DUMMY_AUTHORS.olumide,
    publishedAt: "July 18, 2026",
    readTime: "3 min read",
    // Updated reliable solar/panels image link:
    imageUrl:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&auto=format&fit=crop&q=80",
    isFeatured: false,
    isTrending: true,
    tags: ["Solar", "Power", "Energy", "Lagos", "Sustainability"],
    reactions: { like: 610, love: 340, funny: 20, wow: 190, sad: 15, angry: 6 },
    commentsCount: 45,
  },
  {
    id: "4",
    title:
      "Super Eagles Coach Unveils 25-Man Squad Ahead of Crucial World Cup Qualifiers",
    slug: "super-eagles-squad-world-cup-qualifiers",
    excerpt:
      "Fresh talents from the Nigeria Professional Football League join European-based stars in the national team camp in Uyo.",
    content: [
      "Anticipation reaches fever pitch as the technical crew announces the national team roster for the upcoming international fixtures. Fans across the country have expressed excitement over the inclusion of in-form domestic league standouts alongside seasoned international veterans.",
      "Training sessions at the Godswill Akpabio International Stadium in Uyo have commenced under high tactical intensity, with supporters rallying behind the team for maximum points.",
      "Sports analysts predict a fiercely contested fixture as the squad looks to secure vital qualification standing.",
    ],
    category: "Sports",
    author: DUMMY_AUTHORS.chidi,
    publishedAt: "July 17, 2026",
    readTime: "4 min read",
    // Updated reliable football stadium/pitch image link:
    imageUrl:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&auto=format&fit=crop&q=80",
    isEditorPick: true,
    tags: ["Super Eagles", "Football", "Sports", "NFF", "Uyo"],
    reactions: {
      like: 850,
      love: 520,
      funny: 45,
      wow: 230,
      sad: 10,
      angry: 12,
    },
    commentsCount: 94,
  },
  {
    id: "5",
    title:
      "Afrobeats to the World: Nigerian Artists Dominate Global Streaming Charts",
    slug: "afrobeats-global-streaming-dominance",
    excerpt:
      "Record-breaking album releases and sold-out stadium concerts in London, New York, and Tokyo cement Nigerian music as a global cultural powerhouse.",
    content: [
      "The global dominance of Afrobeats continues unabated. Recent chart metrics confirm that Nigerian producers and vocalists are setting streaming records across Spotify, Apple Music, and YouTube.",
      "Music executives attribute this phenomenal growth to relentless creativity, unique percussion fusion, and strategic international collaborations. Major labels are establishing dedicated regional offices in Lagos to tap directly into the source of the sound.",
      "Industry stakeholders are also pushing for improved copyright enforcement and royalty collection frameworks to protect homegrown talent.",
    ],
    category: "Entertainment",
    author: DUMMY_AUTHORS.fatima,
    publishedAt: "July 16, 2026",
    readTime: "5 min read",
    imageUrl:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80",
    tags: ["Afrobeats", "Music", "Entertainment", "Culture", "Lagos"],
    reactions: { like: 920, love: 740, funny: 30, wow: 410, sad: 2, angry: 4 },
    commentsCount: 78,
  },
];

export const DUMMY_COMMENTS: Comment[] = [
  {
    id: "c1",
    articleId: "1",
    author: {
      name: "Emeka Nwosu",
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
    },
    content:
      "Very inspiring report! The energy in Yaba right now is unmatched. Tech founders are really building solutions that solve our immediate local challenges.",
    createdAt: "1 hour ago",
    reactions: { like: 34, love: 12, funny: 0, wow: 3, sad: 0, angry: 0 },
    replies: [
      {
        id: "c1-r1",
        articleId: "1",
        author: {
          name: "Chidi Okafor",
          avatar:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
        },
        content:
          "Exactly, Emeka. The focus has shifted from mere hype to sustainable unit economics.",
        createdAt: "30 mins ago",
        reactions: { like: 15, love: 5, funny: 0, wow: 1, sad: 0, angry: 0 },
      },
    ],
  },
  {
    id: "c2",
    articleId: "1",
    author: {
      name: "Zainab Bello",
      avatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80",
    },
    content:
      "I hope more venture funds also look beyond Lagos to support tech talents in cities like Abuja, Port Harcourt, and Ibadan.",
    createdAt: "2 hours ago",
    reactions: { like: 28, love: 6, funny: 0, wow: 2, sad: 1, angry: 0 },
  },
];
