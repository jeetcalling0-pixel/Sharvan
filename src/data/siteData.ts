import { Article, MemePost, ContactInfo, CommentItem } from '../types';

export const SITE_CONFIG = {
  brandName: "Soch. Satire. Sanskar.",
  tagline: "Where Faith Meets Thought, Satire Meets Sense, and Politics Meets Reality.",
  subTagline: "Stories, ideas, memes and conversations that make you pause, smile and think.",
  established: "2026",
  description: "A modern Indian digital magazine and social commentary platform exploring the crossroads of ancient wisdom, advertising absurdity, and democratic reality.",
  philosophy: "Sharp but not abusive. Funny but not childish. Spiritual but not preachy. Political but not partisan. Opinionated but intellectually honest.",
};

export const CONTACT_INFO: ContactInfo = {
  email: "hello@soch-satire-sanskar.com",
  phone: "+91 98765 43210",
  whatsapp: "https://wa.me/919876543210?text=Hello%20Soch%20Satire%20Sanskar%20Team",
  whatsappNumber: "+91 98765 43210",
  instagram: "https://instagram.com/soch.satire.sanskar",
  linkedin: "https://linkedin.com/company/soch-satire-sanskar",
  youtube: "https://youtube.com/@soch-satire-sanskar",
  twitter: "https://x.com/soch_satire",
  location: "New Delhi & Bengaluru, India",
};

export const AUTHORS = {
  aditya: {
    name: "Aditya Sharma",
    role: "Founding Editor & Satirist",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
    bio: "Ex-agency copywriter turned cultural observer. Writes on brand madness, modern mythology, and urban absurdities.",
  },
  priya: {
    name: "Dr. Priyamvada Iyer",
    role: "Philosophy & Society Editor",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
    bio: "Researcher in Indian philosophical traditions and cognitive ethics. Exploring how ancient thought informs modern living.",
  },
  raghav: {
    name: "Raghav Menon",
    role: "Public Policy & Democratic Affairs",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    bio: "Former parliamentary analyst studying grassroots democracy, digital governance, and the Indian middle class.",
  },
  meera: {
    name: "Meera Kulkarni",
    role: "Creative Culture & Visual Satire",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300",
    bio: "Curator of Mad Advertising. Obsessed with Indian billboards, nostalgic TV commercials, and startup hype cycles.",
  }
};

export const SAMPLE_ARTICLES: Article[] = [
  // SPIRITUALITY ARTICLES
  {
    id: "sp-1",
    slug: "nishkama-karma-tech-hustle-burnout",
    title: "Nishkama Karma in the Era of AI & Hustle Culture",
    subtitle: "What the Bhagavad Gita's greatest insight can teach 70-hour workweek techies about sustainable ambition.",
    excerpt: "In a culture obsessed with KPIs, equity valuation, and immediate validation, the ancient Indian idea of detached excellence is not renunciation—it is the ultimate mental firewall.",
    content: [
      "We live in an age where your worth is calculated in sprints, equity vesting schedules, and Jira tickets. In modern corporate hubs from Bengaluru to Gurugram, exhaustion is frequently rebranded as passion, and chronic anxiety is treated as the baseline cost of ambition.",
      "Over two thousand years ago, on a battlefield paralyzed by moral disorientation, the Bhagavad Gita proposed an audacious psychological framework: *Karmanye vadhikaraste ma phaleshu kadachana* — 'You have a right to perform your prescribed duty, but you are not entitled to the fruits of action.'",
      "Western productivity literature often confuses this with fatalism or passive resignation. But Nishkama Karma is the exact opposite: it is hyper-focus on process over outcome. When you decouple your identity from the unpredictable result—whether a product launches flawlessly or the algorithm changes overnight—you liberate cognitive bandwidth.",
      "The modern knowledge worker burns out not because of hard work, but because of emotional over-investment in variables beyond their control. Nishkama Karma offers a radical antidote: show up with absolute craft, execute with relentless devotion, and then leave the scoreboard to the universe.",
      "In practical terms for our digital everyday: close the analytics tab after publishing. Stop obsessively refreshing the follower count. Build with integrity, ship with courage, and cultivate the calm of someone who knows that the act of sincere creation is its own reward."
    ],
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "Morning stillness at the ghats: Ancient mindfulness amidst everyday turbulence.",
    category: "spirituality",
    subCategory: "Modern Philosophy",
    author: AUTHORS.priya,
    date: "Aug 12, 2026",
    readingTime: "5 min read",
    tags: ["Philosophy", "Gita", "Workplace Mental Health", "Mindfulness", "Ancient Wisdom"],
    isFeatured: true,
    isHero: true,
    likesCount: 342,
    commentsCount: 28,
    pullQuote: "Nishkama Karma is not renunciation of action; it is the radical liberation of action from the tyranny of results."
  },
  {
    id: "sp-2",
    slug: "silence-age-of-noise-advaita-mind",
    title: "Silence in the Age of Noise: What Advaita Teaches Us About Mental Clutter",
    subtitle: "Who is the observer watching your smartphone screen? An inquiry into the quiet space behind our digital notifications.",
    excerpt: "Before there were push notifications and algorithmic outrage, Indian thinkers mapped the wandering mind with surgical precision. Here is how non-duality brings peace to the hyper-stimulated self.",
    content: [
      "The average person in 2026 processes more sensory data in a single afternoon than our 18th-century ancestors did across an entire month. Between 15-second vertical videos, flashing headline tickers, and pinging group chats, our consciousness has been sliced into nanosecond fragments.",
      "Adi Shankaracharya’s Advaita Vedanta posed a deceptively simple question: If everything you see, hear, and feel is constantly changing, who is the unchanging observer witnessing the chaos?",
      "In Indian contemplative philosophy, the mind (*manas*) is not a solid entity; it is a stream of thought waves (*vrittis*). When we identify completely with every passing thought of outrage or inadequacy, we become the storm. But when we step back into the stance of the Witness (*Sakshi*), the storm loses its power over us.",
      "Practicing Advaita in everyday life does not require escaping into Himalayan caves. It begins with the 10-second micro-pause before reacting to an angry message: recognizing that the irritation is an object in your awareness, not the essence of who you are.",
      "Silence is not the absence of sound in your environment; it is the presence of clarity in your interior sanctuary."
    ],
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "Contemplative reflection: Finding stillness without retreating from the world.",
    category: "spirituality",
    subCategory: "Inner Inquiries",
    author: AUTHORS.priya,
    date: "Aug 08, 2026",
    readingTime: "4 min read",
    tags: ["Advaita", "Meditation", "Consciousness", "Digital Detox"],
    isFeatured: false,
    likesCount: 215,
    commentsCount: 14,
    pullQuote: "Silence is not the absence of sound; it is the presence of an unshakeable inner witness."
  },
  {
    id: "sp-3",
    slug: "sacred-indian-kitchen-mindfulness",
    title: "The Architecture of a Sacred Indian Kitchen: Mindfulness in Spices",
    subtitle: "How traditional Indian households turned the simple tadka into an everyday ritual of sensory grounding.",
    excerpt: "Long before Western wellness culture discovered somatic awareness and grounding exercises, the Indian grandmother's spice box was conducting masterclasses in presence.",
    content: [
      "Listen to the sizzle of mustard seeds hitting warm mustard oil in a cast-iron kadai. That distinct crackle (*chhonk* or *tadka*) is perhaps the oldest mindfulness bell in South Asia.",
      "In classical Indian life, the kitchen was not merely a food preparation factory; it was designated as *Rasoi Ghar* or *Annapurna Kshetra*. Every spice was chosen not just for culinary taste, but for climatic balance, medicinal resonance, and digestive equilibrium.",
      "When you grind cumin on a traditional *silbatta* or watch turmeric bloom in golden ghee, every sensory channel is activated. You cannot mindlessly scroll social media while handling hot oil and fenugreek without burning the dish.",
      "In our race toward 10-minute grocery deliveries and ultra-processed microwave dinners, we have lost the meditative anchor that cooking once provided. Reclaiming 20 minutes to peel ginger, temper spices, and share a warm thali is one of the most accessible spiritual acts available to the urban citizen."
    ],
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "The alchemy of spices: Where daily sustenance meets mindful care.",
    category: "spirituality",
    subCategory: "Everyday Living",
    author: AUTHORS.aditya,
    date: "Jul 29, 2026",
    readingTime: "4 min read",
    tags: ["Mindful Eating", "Indian Kitchen", "Tradition", "Slow Living"],
    isFeatured: false,
    likesCount: 189,
    commentsCount: 19,
  },

  // MAD ADVERTISING & SATIRE ARTICLES
  {
    id: "mad-1",
    slug: "indian-real-estate-copywriting-stages",
    title: "The 7 Stages of Indian Real Estate Copywriting",
    subtitle: "'10 Mins from Everywhere (Except Reality)': A field guide to billboard poetry across Indian highway jams.",
    excerpt: "How property developers manage to describe a swamp behind an industrial sewage plant as 'Bespoke Tuscan Living nestled in pristine Vedic woodlands.'",
    content: [
      "If you have ever been stuck for 45 minutes on the Bengaluru Outer Ring Road, the Gurugram Expressway, or the Western Express Highway in Mumbai, you have engaged with the highest form of Indian fiction: the real estate hoardings.",
      "No other industry on Earth has stretched the boundaries of the English language quite like Indian property copywriters. Here are the distinct stages of this national literary tradition:",
      "1. **The Temporal Illusion**: 'Just 10 minutes from Cyber City.' *(Footnote: Calculated at 3:15 AM on a Tuesday via an Apache attack helicopter).* In peak reality, that 10-minute commute is roughly long enough to complete two full master's degrees via distance learning.",
      "2. **The European Metaphor Trap**: 'Experience Venice in Greater Noida' or 'Parisian Chic on Old Madras Road.' Why is an apartment in Pune being compared to Milan? Because nothing says 'proud local identity' like pretending your balcony looks out over the Seine while honking autorickshaws echo below.",
      "3. **The Amenity Hallucination**: 'Temperature-controlled infinity plunge zone.' It's a blue-tiled 8x10 foot bathtub that will be occupied by fifteen 8-year-olds with water guns starting precisely at 4 PM every Sunday.",
      "4. **The VIP Exclusivity Dogwhistle**: 'For the discerning few who have arrived.' If you have to read it while sitting inside a dust-covered shared cab, chances are you haven't arrived—you're just stuck behind a cement truck.",
      "Yet we love it. These billboards are the quintessential soundtrack of Indian urban aspiration: optimistic, delusional, and eternally striving."
    ],
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "Luxury towers in the mist: 5 minutes from the airport, 2 hours from the main gate.",
    category: "mad-advertising",
    subCategory: "Copywriting Roast",
    author: AUTHORS.aditya,
    date: "Aug 14, 2026",
    readingTime: "6 min read",
    tags: ["Real Estate Ads", "Copywriting", "Indian Billboards", "Humour", "Urban Life"],
    isFeatured: true,
    isHero: true,
    likesCount: 512,
    commentsCount: 63,
    pullQuote: "'Just 10 minutes from the airport'—calculated at 3:15 AM on a Sunday by an Apache helicopter."
  },
  {
    id: "mad-2",
    slug: "detergent-brands-existential-philosophy",
    title: "When Detergent Brands Discovered Existential Philosophy",
    subtitle: "A retrospective on how 30-second washing powder commercials became national emotional blackmail.",
    excerpt: "Why does an advertisement about removing curry stains from a white shirt require an orchestral violin crescendo and three generations weeping over gender equality?",
    content: [
      "In the 1990s, Indian washing powder commercials were delightfully straightforward: Lalitaji looked into the camera, scolded the viewer for being penny-wise and pound-foolish, and told you to buy the packet.",
      "Fast forward to the modern ad agency era: a detergent commercial is no longer about surfactants, enzyme polymers, or whitening agents. It is a 90-second cinematic masterclass in psychological warfare.",
      "The formula is now codified: Dad arrives home with an existential guilt complex. Mom is quietly juggling 47 domestic chores while on a Zoom call with client stakeholders in Munich. The grandfather looks on with tear-filled eyes. A stray puppy wanders into the frame. Cue a soul-stirring acoustic guitar arpeggio.",
      "By the 60-second mark, the dad washes a single tea-stained towel, and the narrator whispers: *'Change begins in the bucket.'* You are weeping on the sofa, questioning your entire relationship with your parents, and completely forgetting what brand was even being sold.",
      "Indian advertising has mastered the art of manufacturing emotional catharsis out of basic household FMCG goods. And honestly? We wouldn't have it any other way."
    ],
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "Dramatic cinema meets household chores: The golden age of emotional FMCG commercials.",
    category: "mad-advertising",
    subCategory: "Commercial Satire",
    author: AUTHORS.meera,
    date: "Aug 06, 2026",
    readingTime: "5 min read",
    tags: ["FMCG", "TV Commercials", "Indian Advertising", "Brand Satire"],
    isFeatured: false,
    likesCount: 398,
    commentsCount: 37,
    pullQuote: "Why does removing a turmeric stain require three generations weeping to a violin solo?"
  },
  {
    id: "mad-3",
    slug: "diwali-commercial-crying-index",
    title: "The Annual Diwali Ad Emotional Blackmail Index",
    subtitle: "Ranking the tear-jerkers: from lonely elderly sweet-makers to astronaut grandchildren returning to Varanasi.",
    excerpt: "Every October, India's top creative directors gather in Mumbai with one unified mission: to ensure not a single dry eye remains between Srinagar and Kanyakumari.",
    content: [
      "There is a quiet competition among Indian ad agencies each festive season known colloquially as the 'Rona-Dhona Golden Trophy.'",
      "The tropes are timeless: the lonely clock-repairman in Chandni Chowk who hasn't seen a customer since 2004; the security guard who gets surprised with a warm gulab jamun; the soldier at Siachen whose smartphone video call miraculously buffers in 4K HDR.",
      "The commercial doesn't just sell you a phone, a refrigerator, or a payment wallet—it sells you an immediate moral imperative to call every distant cousin you haven't spoken to since the 2019 general elections.",
      "In this comprehensive satirical review, we break down the 5 essential emotional levers that make Indian festive advertising both an artistic marvel and a shameless tug on our heartstrings."
    ],
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "Festive lights and dramatic storytelling: The Indian creative industry's favourite season.",
    category: "mad-advertising",
    subCategory: "Seasonal Roast",
    author: AUTHORS.meera,
    date: "Jul 25, 2026",
    readingTime: "4 min read",
    tags: ["Diwali Ads", "Brand Madness", "Storytelling", "Creative Agencies"],
    isFeatured: false,
    likesCount: 284,
    commentsCount: 22,
  },

  // POLITICS & CURRENT AFFAIRS ARTICLES
  {
    id: "pol-1",
    slug: "paradox-indian-middle-class-democracy",
    title: "The Paradox of the Indian Middle Class: High Expectations, Low Turnout",
    subtitle: "Why our urban demographic demands world-class governance on Twitter but books weekend getaways on voting Sunday.",
    excerpt: "We want Scandinavian roads, Singaporean hygiene, and American salaries, but treated municipal ballot boxes as optional lifestyle inconveniences.",
    content: [
      "In the air-conditioned cafeterias of corporate tech parks and the WhatsApp groups of gated resident welfare associations, the Indian middle class is the fiercest critic of the republic. We debate urban planning, tax brackets, air quality indices, and infrastructure bottlenecks with encyclopedic vigor.",
      "Yet, when election morning arrives, municipal and assembly turnout in affluent urban constituencies routinely languishes between 48% and 54%, while rural and semi-urban districts record passionate 75%+ turnouts despite blistering heat and agricultural duties.",
      "This is the quintessential Indian civic contradiction: an articulate, tax-paying electorate that has perfected the art of outsourcing political accountability to social media algorithms while abstaining from the basic machinery of local democracy.",
      "When a constituency treats voting as an optional chore, political parties naturally calibrate their manifests toward groups that actually show up at 7:00 AM in long, determined queues.",
      "If we want cities that breathe, municipal councils that listen, and public services that deliver with dignity, the first reform must happen not in Parliament, but in our own weekend calendars."
    ],
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "Democratic mandate in action: The pulse of the world's largest democratic franchise.",
    category: "politics",
    subCategory: "Democratic Commentary",
    author: AUTHORS.raghav,
    date: "Aug 11, 2026",
    readingTime: "7 min read",
    tags: ["Democracy", "Urban India", "Voter Turnout", "Civic Duty", "Public Policy"],
    isFeatured: true,
    isHero: true,
    isOpinion: true,
    likesCount: 476,
    commentsCount: 52,
    pullQuote: "You cannot demand Singaporean governance on social media while treating the ballot box like an optional weekend chore."
  },
  {
    id: "pol-2",
    slug: "welfare-3-digital-public-infrastructure",
    title: "Welfare 3.0: How Digital Rails Transformed the Ballot Box",
    subtitle: "Beyond ideological rhetoric: The quiet revolution of Direct Benefit Transfers and real-time civic delivery.",
    excerpt: "While prime-time television obsesses over loud partisan shouting matches, the quiet wiring of India’s digital public infrastructure has permanently altered political calculus.",
    content: [
      "For decades, the standard political analysis of Indian elections relied on conventional sociological equations: caste alliances, regional satraps, and charismatic campaign rallies.",
      "While those factors remain relevant, an undeniable structural shift has quietly redrawn the governance map over the past decade: the rise of the 'digital direct beneficiary' (*Labharthi*).",
      "When fertilizer subsidies, housing grants, pension disbursements, and emergency relief flow directly into bank accounts via Aadhaar-linked UPI rails without the friction of predatory middlemen, the psychological relationship between citizen and state undergoes a fundamental rewrite.",
      "Governance is no longer evaluated solely on philosophical promises made at stadium rallies; it is measured on the speed of SMS transaction alerts received at 9:00 AM on the first of every month.",
      "Understanding modern Indian politics requires moving beyond the echo chambers of high-decibel television debates and studying the tangible mechanics of delivery at the grassroots."
    ],
    image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "India Gate at sunset: A republic balancing ancient diversity with modern institutional governance.",
    category: "politics",
    subCategory: "Governance & Policy",
    author: AUTHORS.raghav,
    date: "Aug 03, 2026",
    readingTime: "6 min read",
    tags: ["Governance", "DPI", "Public Policy", "Digital India", "Elections"],
    isFeatured: false,
    isOpinion: false,
    likesCount: 310,
    commentsCount: 31,
    pullQuote: "Modern Indian politics is no longer won on stadium promises; it is negotiated on the speed of direct-transfer SMS alerts."
  },
  {
    id: "pol-3",
    slug: "noise-economy-tv-news-vs-ground-reality",
    title: "The Noise Economy: Why 9 PM Television Isn't India",
    subtitle: "How 8-window shouting debates created a parallel fiction disconnected from everyday national concerns.",
    excerpt: "An empirical look at the gap between what prime-time news anchors scream about and what 1.4 billion citizens actually navigate daily.",
    content: [
      "Tune into any mainstream news channel at 9:00 PM on a weekday evening, and you are greeted by an apocalyptic sensory barrage: ten split screens, flashing scarlet alert banners, sound effects borrowed from 90s arcade combat games, and anchors shouting over each other.",
      "If you relied solely on this broadcast ecosystem, you would assume the country is permanently on the verge of a catastrophic civil collapse every evening between 9 PM and 10:30 PM.",
      "Yet, step out into a neighborhood tea stall in Bhopal, a textile market in Surat, or an agricultural mandi in Thanjavur, and the daily concerns are remarkably grounded: monsoon patterns, school exam results, inflation in edible oils, job market prospects, and municipal bus frequency.",
      "The gap between television outrage and ground reality is not an accident—it is an economic model. Rage drives screen retention; nuance is notoriously hard to monetize in a 30-second ad slot.",
      "Reclaiming thoughtful public discourse requires turning down the volume of the noise merchants and tuning into the quiet, resilient intelligence of ordinary citizens."
    ],
    image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "Media ecosystem: Navigating the divide between sensationalism and honest reportage.",
    category: "politics",
    subCategory: "Media & Society",
    author: AUTHORS.aditya,
    date: "Jul 21, 2026",
    readingTime: "5 min read",
    tags: ["Media Ethics", "Television News", "Public Discourse", "Society"],
    isFeatured: false,
    isOpinion: true,
    likesCount: 421,
    commentsCount: 45,
  }
];

export const SAMPLE_MEMES: MemePost[] = [
  {
    id: "meme-1",
    slug: "bengaluru-tech-startup-job-description",
    title: "The Ultimate 2026 Indian Startup Job Description",
    caption: "'Looking for a Rock Star 10x AI Wizard with 12 years of experience in tools invented 3 months ago. Compensation: Competitive peanuts + generous ESOPs in a company whose runway ends this Friday.'",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    brandOrSubject: "Startup Culture",
    categoryTag: "Brand Madness",
    author: "Meera Kulkarni",
    date: "Aug 15, 2026",
    likes: 842,
    commentsCount: 78,
    tags: ["StartupLife", "BengaluruTech", "HRMemes", "ESOPDreams"],
    viralScore: "🔥 9.4/10"
  },
  {
    id: "meme-2",
    slug: "herbal-toothpaste-vs-modern-science",
    title: "The 30-Year Great Desi Toothpaste Full Circle",
    caption: "1995: 'Throw away your traditional charcoal and neem twigs, you unscientific savages! Use our chemical blue crystal fluoride foam!'\n\n2026: 'Introducing our ancient Vedic Activated Charcoal & Himalayan Rock Salt paste for ₹499!'",
    image: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=800",
    brandOrSubject: "FMCG Marketing",
    categoryTag: "Advertising Fails",
    author: "Aditya Sharma",
    date: "Aug 13, 2026",
    likes: 1205,
    commentsCount: 114,
    tags: ["FMCG", "AyurvedaMarketing", "ToothpasteWars", "DesiLogic"],
    viralScore: "⚡ 9.8/10"
  },
  {
    id: "meme-3",
    slug: "gated-society-resident-whatsapp-group",
    title: "Minutes of the Gated Society WhatsApp Emergency Meeting",
    caption: "Topic 1: 45-minute heated debate on why flat 402 parked their bicycle 2 inches past the designated yellow line.\nTopic 2: Unanimously voting to ban deliveries after 8:01 PM because 'security'.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
    brandOrSubject: "Urban Society",
    categoryTag: "Desi Marketing",
    author: "Raghav Menon",
    date: "Aug 10, 2026",
    likes: 673,
    commentsCount: 52,
    tags: ["RWAMadness", "GatedCommunities", "DesiUncleHumour"],
    viralScore: "🚀 8.9/10"
  },
  {
    id: "meme-4",
    slug: "protein-wafer-miracle-claim",
    title: "When Junk Food Rebrands as 'Guilt-Free High Protein'",
    caption: "Slapping '1.2g of Protein' on a bar containing 42g of refined palm sugar and cocoa powder: 'Gym bros, your wellness journey begins here!'",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800",
    brandOrSubject: "Health Food Ads",
    categoryTag: "Overpromises",
    author: "Meera Kulkarni",
    date: "Aug 07, 2026",
    likes: 918,
    commentsCount: 66,
    tags: ["HealthWashing", "ProteinMadness", "AdSatire"],
    viralScore: "🔥 9.1/10"
  },
  {
    id: "meme-5",
    slug: "highway-dhaba-mineral-water-brands",
    title: "The Infinite Multiverse of Highway Dhaba 'Mineral' Water",
    caption: "Spotting Bilseri, Bisleri, Brislei, Bisloori, and Belsari all coexisting in the same red cooler on the NH48.",
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&q=80&w=800",
    brandOrSubject: "Desi Packaging",
    categoryTag: "WTF Ads",
    author: "Aditya Sharma",
    date: "Aug 02, 2026",
    likes: 1430,
    commentsCount: 89,
    tags: ["CopycatBrands", "HighwayDhaba", "DesiInventions"],
    viralScore: "💯 9.9/10"
  },
  {
    id: "meme-6",
    slug: "co-working-space-motivational-walls",
    title: "Co-Working Space Neon Signs vs. Actual Bank Balance",
    caption: "Neon sign on the 4th floor: 'HUSTLE UNTIL YOUR HATERS ASK IF YOU'RE HIRING.'\nMe at 3:30 PM: Wondering if the complimentary green tea bag can be reused for the 4th time.",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800",
    brandOrSubject: "Workplace Satire",
    categoryTag: "Funny Campaigns",
    author: "Meera Kulkarni",
    date: "Jul 28, 2026",
    likes: 789,
    commentsCount: 43,
    tags: ["HustleCulture", "CoWorkingLife", "StartupMemes"],
    viralScore: "✨ 8.7/10"
  }
];

export const INITIAL_COMMENTS: Record<string, CommentItem[]> = {
  "sp-1": [
    {
      id: "c-101",
      postId: "sp-1",
      authorName: "Vikram Rathore",
      authorEmail: "vikram.r@gmail.com",
      content: "This hit very close to home. Working in a Series-B startup in Koramangala, I realized last month that 90% of my panic attacks were about funding rounds I don't control. Reframing duty as sincere execution without obsessing over outcome has given me my sleep back.",
      date: "Aug 13, 2026 at 4:32 PM",
      likes: 24,
      replies: [
        {
          id: "c-101-1",
          postId: "sp-1",
          authorName: "Dr. Priyamvada Iyer",
          authorEmail: "priya@soch-satire-sanskar.com",
          content: "Thank you Vikram! That was precisely the intent—Nishkama Karma is not an abstract ascetic doctrine; it was delivered to a warrior on a battlefield of intense action.",
          date: "Aug 13, 2026 at 5:10 PM",
          likes: 12
        }
      ]
    },
    {
      id: "c-102",
      postId: "sp-1",
      authorName: "Ananya Deshmukh",
      authorEmail: "ananya.d@outlook.com",
      content: "Beautifully articulated. It's refreshing to read Indian philosophy treated with intellectual rigor rather than superstitious dogma.",
      date: "Aug 14, 2026 at 11:15 AM",
      likes: 18
    }
  ],
  "mad-1": [
    {
      id: "c-201",
      postId: "mad-1",
      authorName: "Karan Malhotra",
      authorEmail: "karan.copy@agency.in",
      content: "As someone who has literally written '15 minutes from international airport' for a plot in a neighboring state, I feel personally attacked and thoroughly entertained. Take my respect!",
      date: "Aug 14, 2026 at 7:45 PM",
      likes: 45
    }
  ],
  "pol-1": [
    {
      id: "c-301",
      postId: "pol-1",
      authorName: "Sanjay Swaminathan",
      authorEmail: "sanjay.s@techcorp.com",
      content: "Hard pill to swallow, but 100% accurate. In my apartment complex of 400 flats in Whitefield, less than 35% voted in the last municipal election, but our Telegram group had 2,000 messages complaining about road potholes.",
      date: "Aug 12, 2026 at 9:20 AM",
      likes: 38
    }
  ]
};
