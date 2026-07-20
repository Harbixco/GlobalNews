import { Article, Author, Comment } from '../types';

export const DUMMY_AUTHORS: Record<string, Author> = {
  sarah: {
    id: 'author-1',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    role: 'Senior Tech & AI Editor',
    bio: 'Covering artificial intelligence, quantum computing, and the ethical frontiers of modern software engineering across Silicon Valley and Europe.',
    socials: { twitter: 'https://twitter.com', linkedin: 'https://linkedin.com' },
  },
  marcus: {
    id: 'author-2',
    name: 'Marcus Vance',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    role: 'Chief Global Affairs Analyst',
    bio: 'Former foreign correspondent with over 15 years reporting on geopolitical shifts, economic treaties, and international diplomacy.',
    socials: { twitter: 'https://twitter.com', website: 'https://marcusvance.com' },
  },
  elena: {
    id: 'author-3',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    role: 'Environmental & Science Journalist',
    bio: 'Investigating climate action, renewable energy breakthroughs, and space exploration milestones for global publications.',
    socials: { linkedin: 'https://linkedin.com' },
  },
};

export const DUMMY_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'The Quantum Leap: How Next-Gen Processors Are Reshaping Global Cryptography',
    slug: 'quantum-leap-next-gen-processors',
    excerpt: 'As quantum supremacy transitions from theoretical physics to commercial hardware, financial institutions and governments scramble to upgrade security protocols.',
    content: [
      'The landscape of digital security is experiencing its most profound seismic shift since the invention of public-key cryptography. Laboratories across Zurich, MIT, and Tokyo have successfully sustained multi-qubit coherence states for record-breaking intervals, paving the way for commercially viable quantum accelerators.',
      'Industry leaders argue that traditional RSA encryption standards could soon become vulnerable to brute-force decryption via Shor’s algorithm running on scalable quantum architectures. In response, international standards bodies are fast-tracking post-quantum cryptography (PQC) frameworks.',
      'Financial powerhouses in Frankfurt and New York have already initiated multi-year migration roadmaps. While complete systemic transition remains complex and capital-intensive, the proactive measures signal a decisive acknowledgment of the incoming cryptographic reality.'
    ],
    category: 'Technology',
    author: DUMMY_AUTHORS.sarah,
    publishedAt: 'July 19, 2026',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&auto=format&fit=crop&q=80',
    isFeatured: true,
    isTrending: true,
    tags: ['Quantum Computing', 'Cybersecurity', 'Technology', 'Encryption'],
    reactions: { like: 342, love: 189, funny: 12, wow: 520, sad: 4, angry: 2 },
    commentsCount: 48,
  },
  {
    id: '2',
    title: 'Global Climate Summit Reaches Landmark Accord on Deep-Ocean Conservation',
    slug: 'global-climate-summit-ocean-conservation',
    excerpt: 'Delegates from 192 nations finalize a legally binding treaty to protect international marine sanctuaries and curb deep-sea mining exploration.',
    content: [
      'Following two weeks of grueling negotiations in Geneva, the United Nations Environmental Assembly has ratified the High Seas Biodiversity Treaty. The historic agreement establishes a rigid enforcement framework for international waters previously lacking unified jurisdiction.',
      'Conservation groups have hailed the accord as a monumental victory for marine ecosystems. Key provisions include zero-impact zones across vital migratory corridors and rigorous environmental audits for commercial maritime operations.',
      'Economic implications are immediate. Shares in several deep-sea exploration firms fell sharply during Asian trading hours, while clean-tech and sustainable aquaculture enterprises experienced renewed investor enthusiasm.'
    ],
    category: 'Environment',
    author: DUMMY_AUTHORS.elena,
    publishedAt: 'July 18, 2026',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&auto=format&fit=crop&q=80',
    isFeatured: false,
    isTrending: true,
    isEditorPick: true,
    tags: ['Climate', 'Environment', 'UN', 'Sustainability'],
    reactions: { like: 512, love: 430, funny: 5, wow: 180, sad: 12, angry: 8 },
    commentsCount: 64,
  },
  {
    id: '3',
    title: 'Economic Horizons: Central Banks Signal Synchronized Interest Rate Adjustments',
    slug: 'central-banks-synchronized-rate-adjustments',
    excerpt: 'Amid stabilizing inflation metrics and robust employment figures, monetary policymakers hint at a calibrated easing cycle heading into Q4.',
    content: [
      'Central banking authorities in North America, the Eurozone, and the UK have signaled a unified pivot toward neutral monetary stances. Consumer price indices across major developed economies have returned comfortably within targeted band limits.',
      'Market analysts project gradual quarter-point reductions over the upcoming two policy meetings. Bond yields experienced moderate downward pressure as institutional investors rebalanced portfolios to lock in long-term fixed income returns.',
      'Corporate borrowers and real estate developers are reacting with cautious optimism, anticipating lower capital acquisition costs and improved project financing viability.'
    ],
    category: 'Business',
    author: DUMMY_AUTHORS.marcus,
    publishedAt: 'July 18, 2026',
    readTime: '3 min read',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&auto=format&fit=crop&q=80',
    isFeatured: false,
    isTrending: true,
    tags: ['Economy', 'Finance', 'Banking', 'Markets'],
    reactions: { like: 198, love: 45, funny: 8, wow: 89, sad: 23, angry: 34 },
    commentsCount: 22,
  },
  {
    id: '4',
    title: 'Autonomous Urban Transit Networks Go Live in Three European Capitals',
    slug: 'autonomous-urban-transit-networks-europe',
    excerpt: 'Commuters in Berlin, Copenhagen, and Vienna step into driverless electric shuttles integrated directly into municipal light rail systems.',
    content: [
      'Urban mobility has crossed a major threshold as commercial-scale autonomous vehicle grids begin daily public operations. Utilizing redundant LiDAR, computer vision, and real-time V2X communication, the shuttles navigate complex downtown intersections seamlessly.',
      'Public reception during the preliminary rollout has exceeded expectations. Passenger surveys cite punctuality, quiet electric cabins, and intuitive smartphone hailing kiosks as standout features.',
      'Municipal transit boards report a 35% reduction in last-mile transit times during morning peak hours.'
    ],
    category: 'World',
    author: DUMMY_AUTHORS.sarah,
    publishedAt: 'July 17, 2026',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?w=1200&auto=format&fit=crop&q=80',
    isEditorPick: true,
    tags: ['Urban Planning', 'Transportation', 'Technology', 'Europe'],
    reactions: { like: 410, love: 230, funny: 15, wow: 310, sad: 2, angry: 6 },
    commentsCount: 35,
  },
  {
    id: '5',
    title: 'The AI Revolution in Classroom Education: Personalized Tutors for Every Student',
    slug: 'ai-revolution-classroom-education',
    excerpt: 'Adaptive learning models are helping educators bridge achievement gaps by tailoring curriculum pacing to individual student cognitive styles.',
    content: [
      'Schools adopting specialized generative tutoring assistants report remarkable gains in foundational mathematics and literacy scores. Rather than replacing teachers, AI tools act as real-time co-pilots handling repetitive drill work.',
      'Privacy safeguards remain paramount. Leading ed-tech providers have implemented strict zero-retention data policies compliant with international student protection statutes.'
    ],
    category: 'Education',
    author: DUMMY_AUTHORS.elena,
    publishedAt: 'July 16, 2026',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&auto=format&fit=crop&q=80',
    tags: ['Education', 'Artificial Intelligence', 'EdTech', 'Schools'],
    reactions: { like: 289, love: 310, funny: 3, wow: 145, sad: 1, angry: 4 },
    commentsCount: 19,
  }
];

export const DUMMY_COMMENTS: Comment[] = [
  {
    id: 'c1',
    articleId: '1',
    author: {
      name: 'Dr. Julian Thorne',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    },
    content: 'Fascinating analysis! The transition timeline for post-quantum cryptography is much tighter than most enterprise executives realize. Excellent reporting.',
    createdAt: '2 hours ago',
    reactions: { like: 24, love: 8, funny: 0, wow: 5, sad: 0, angry: 0 },
    replies: [
      {
        id: 'c1-r1',
        articleId: '1',
        author: {
          name: 'Sarah Jenkins',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
        },
        content: 'Spot on, Julian. CISO briefings in Q3 will definitely need to prioritize budget reallocation for algorithm agility.',
        createdAt: '1 hour ago',
        reactions: { like: 12, love: 3, funny: 0, wow: 2, sad: 0, angry: 0 },
      }
    ]
  },
  {
    id: 'c2',
    articleId: '1',
    author: {
      name: 'Amina Bello',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80',
    },
    content: 'I wonder how small and medium tech enterprises will afford the transition costs without government subsidies.',
    createdAt: '3 hours ago',
    reactions: { like: 15, love: 2, funny: 0, wow: 4, sad: 6, angry: 1 },
  }
];