export const site = {
  name: "RimansTech Industries",
  shortName: "RimansTech",
  tagline: "Intelligence, engineered.",
  line: "AI products. Research. Selected engineering.",
  description:
    "RimansTech Industries is a product-led AI and technology company. We research, build and commercialise intelligent digital products — and undertake selected product engineering for founders and organisations.",
  url: "https://rimanstech.com",
  email: "hello@rimanstech.com",
  location: "London, United Kingdom",
  founder: "Bassey Riman",
  amazonBook:
    "https://www.amazon.co.uk/Young-AI-Explorers-Guide-Future/dp/B0H4KGNW3B",
  youngAiExplorers: "https://www.youngaiexplorers.net/",
  alzdetect: "https://www.alzdetect.live/",
  voicedress: "https://www.voicedress.com/",
  aiQuest: "https://www.aiquestgame.com/",
  pointly: "https://www.gopointly.com/",
  linkedin: "https://www.linkedin.com/in/basseyriman",
  github: "https://github.com/basseyriman",
  aiQuestLondonTickets:
    "https://www.eventbrite.com/e/ai-quest-london-board-game-playtesting-rooftop-networking-tickets-2003906013831",
};

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/research", label: "Research" },
  { href: "/work", label: "Work" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
] as const;

export type CompanyPillarId = "products" | "research" | "engineering";

export const companyPillars: {
  id: CompanyPillarId;
  n: string;
  title: string;
  text: string;
  includes: string;
  href: string;
}[] = [
  {
    id: "products",
    n: "01",
    title: "Products",
    text: "Intelligent digital products RimansTech researches, builds and ships under its own name — education, games, and applied AI.",
    includes: "AlzDetect · Pointly · VoiceDress · Young AI Explorers · AI Quest",
    href: "/products",
  },
  {
    id: "research",
    n: "02",
    title: "Research",
    text: "Applied AI, computer vision and explainable models taken from experiment toward a working system people can inspect.",
    includes: "AlzDetect · Explainable AI · Computer vision · Labs",
    href: "/research",
  },
  {
    id: "engineering",
    n: "03",
    title: "Product engineering",
    text: "Selected work with founders and organisations: turning an idea into a deployed digital product, not a pile of pages.",
    includes: "AI products · Software platforms · Integration · MVPs",
    href: "/services",
  },
];

export const engineeringOffers = [
  {
    title: "AI product development",
    text: "Models, computer vision and intelligent features designed as part of a product — trained, evaluated and placed behind an interface.",
    href: "/services/ai-product-development",
  },
  {
    title: "Software & product engineering",
    text: "From concept to a working platform: interface, backend, data, authentication, payments where needed, and a live deployment.",
    href: "/services/software-product-engineering",
  },
  {
    title: "AI integration & automation",
    text: "Intelligence and workflows inside the tools an organisation already runs — assistants, documents, reporting, and the quiet systems in between.",
    href: "/services/ai-integration-automation",
  },
];

export const principles = [
  {
    title: "Research-led",
    text: "We start from a real technical question — data, a model, an evaluation — before we talk about a product.",
  },
  {
    title: "Product-focused",
    text: "RimansTech exists to ship technology under its own name. Client engineering is selected work, not the company’s identity.",
  },
  {
    title: "Built for deployment",
    text: "A prototype that cannot be used is unfinished. We stay until there is a system, a URL, and a person who can run it.",
  },
];

export type Service = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  lede: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  includes: string[];
  forWhom: string[];
  body: string[];
};

export const services: Service[] = [
  {
    slug: "ai-product-development",
    title: "AI Product Development",
    kicker: "01 — Product engineering",
    summary:
      "Models, computer vision and intelligent features designed as part of a product — trained, evaluated and placed behind an interface.",
    lede: "Our strongest proof is not a prompt. It is a model that went from data, through training and explainability, into an API and a frontend.",
    image: "/images/service-ml-vision.png",
    imageAlt:
      "A classical marble bust studied by an array of black lenses with gold contour lines in the air",
    deliverables: [
      "Custom classification, prediction and recommendation models",
      "Computer vision and image-analysis pipelines",
      "Explainable AI, evaluation and honest reporting",
      "Model APIs integrated into web products",
    ],
    includes: [
      "Machine learning and computer vision",
      "Research prototypes with a clear line to production",
      "Feasibility, datasets, evaluation and technical reports",
    ],
    forWhom: [
      "Products that must see, classify or forecast",
      "Teams who will not ship a black box into a high-stakes setting",
      "Founders testing whether AI belongs in the product",
    ],
    body: [
      "RimansTech builds machine learning as production craft: data, preprocessing, training, evaluation, explainability, then an interface a human can use. AlzDetect is the clearest example — MRI analysis with Vision Transformers, taken through to a deployed research platform at alzdetect.live.",
      "That work is evidence of capability in medical-AI research and computer vision. It is not a licence to diagnose. We will not sell RimansTech as a clinical provider.",
      "The same discipline applies outside healthcare: predictive modelling, image analysis, intelligent search, and AI features that belong inside a product you already run. If the experiment is the job, we will say so. If a production system is the job, we will not disguise a prototype as one.",
    ],
  },
  {
    slug: "software-product-engineering",
    title: "Software & Product Engineering",
    kicker: "02 — Product engineering",
    summary:
      "From concept to a working platform: interface, backend, data, authentication, payments where needed, and a live deployment.",
    lede: "We have already taken commercial products from idea through database, authentication, payments and a live custom domain.",
    image: "/images/service-software.png",
    imageAlt:
      "A refined dark workstation with dual displays, gold lamp light, and architectural diagrams",
    deliverables: [
      "Web applications, portals and membership platforms",
      "SaaS products, marketplaces and booking systems",
      "Admin dashboards, APIs and internal applications",
      "Authentication, subscriptions, payments and cloud deployment",
    ],
    includes: [
      "MVP and first-version product development",
      "Product architecture: what to build, buy, or wait on",
      "Deployment, domains and environment setup with the build",
    ],
    forWhom: [
      "Founders who need a first version that is not embarrassing",
      "Operators replacing spreadsheets and glue",
      "Teams who want an engineering partner through launch",
    ],
    body: [
      "RimansTech builds software the way a product company would: requirements, interface, frontend, backend, database, authentication, payments where needed, then a domain and a deployment you can hand to users.",
      "That lifecycle is not theoretical. Commercial work such as Henco Homes — a B2B property marketplace on Next.js, Supabase, subscriptions and live payments — is the standard we hold selected work to. Pages are the easy part. The system underneath is the work.",
      "An MVP here is the smallest complete product, not a clickable fiction. Architecture sits beside the build: what to build, what to buy, what to wait on. We do not publish fixed packages as prices. We scope the smallest thing that will teach you the truth, then we write it down.",
    ],
  },
  {
    slug: "ai-integration-automation",
    title: "AI Integration & Automation",
    kicker: "03 — Product engineering",
    summary:
      "Intelligence and workflows inside the tools an organisation already runs — assistants, documents, reporting, dashboards, and the quiet systems in between.",
    lede: "The model is not the product. The product is what happens when intelligence sits inside a real Tuesday.",
    image: "/images/service-ai-integration.png",
    imageAlt:
      "Two dark stone volumes connected by a champagne-gold bridge of light filaments",
    deliverables: [
      "Assistants, knowledge bases and intelligent search",
      "Document summarisation, extraction and report generation",
      "Dashboards, KPI reporting and operational analytics",
      "Workflows, internal tools and exception handling",
    ],
    includes: [
      "AI features inside existing applications",
      "Data analytics and decision dashboards",
      "Business automation and internal tools",
    ],
    forWhom: [
      "Product teams adding intelligence without a rewrite",
      "Leaders sitting on data that does not speak",
      "Operations leads whose best people are trapped in repetition",
    ],
    body: [
      "Most organisations do not need their own model. They need intelligence and fewer manual steps in the workflow they already have. We study how work moves, then place language models, retrieval, dashboards and tools at the points where speed or judgement is missing.",
      "Support assistants, document workflows, knowledge bases, automated reporting, performance dashboards — including analysis undertaken with Middlesbrough FC data — belong here. The domain changes. The job does not: make the truth visible, and take repetition off people.",
      "If a custom model is the right tool, we will say so and move you to AI product development. If a process should not be automated, we will say that too. Some work is how a company thinks.",
    ],
  },
];

export type CaseStudy = {
  slug: string;
  kind: "own" | "build";
  title: string;
  kicker: string;
  summary: string;
  image: string;
  imageAlt: string;
  href?: string;
  caution?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "alzdetect",
    kind: "own",
    title: "AlzDetect",
    kicker: "Research · applied AI",
    summary:
      "A RimansTech research platform: MRI analysis with Vision Transformers, from data and training through explainability, API and frontend. Live at alzdetect.live. Not a diagnostic product.",
    image: "/images/alzdetect-still.jpg",
    imageAlt:
      "AlzDetect on a tablet on a walnut desk — MRI slice beside a neural attention map",
    href: "/research/alzdetect",
    caution:
      "Research and decision-support exploration only. Not a certified medical device. Does not replace clinicians.",
  },
  {
    slug: "studio-education",
    kind: "own",
    title: "AI Quest & Young AI Explorers",
    kicker: "Products · education",
    summary:
      "A card game in two editions — physical playing cards and digital on computer — plus a book on Amazon and a global learning platform for children. Technology RimansTech owns and ships.",
    image: "/images/product-ai-quest.png",
    imageAlt: "The AI Quest card game on walnut",
    href: "/products",
  },
  {
    slug: "henco-homes",
    kind: "build",
    title: "Property marketplace",
    kicker: "Selected work · product engineering",
    summary:
      "RimansTech designed and engineered Henco Homes, a production B2B property marketplace incorporating listings, authentication, subscriptions, payments and administrative infrastructure.",
    image: "/images/service-software.png",
    imageAlt: "A refined workstation for building commercial software",
  },
  {
    slug: "middlesbrough-fc",
    kind: "build",
    title: "Football performance modelling",
    kicker: "Selected work · data",
    summary:
      "Elite performance data taken through preprocessing, modelling and analysis for people who have to decide. Undertaken with Middlesbrough FC data — a domain of the work, not a sponsorship.",
    image: "/images/service-strategy.png",
    imageAlt: "A boardroom model for decisions under dusk light",
  },
];

export type ProductStatus =
  | "live"
  | "amazon"
  | "amazon-soon"
  | "platform";

export type ProductShot = "scene" | "object";

export type Product = {
  slug: string;
  title: string;
  kicker: string;
  status: ProductStatus;
  statusLabel: string;
  ages?: string;
  summary: string;
  lede: string;
  image: string;
  imageAlt: string;
  shot?: ProductShot;
  cardImage?: string;
  cardImageAlt?: string;
  cardShot?: ProductShot;
  cardTone?: "dark" | "light";
  liveUrl?: string;
  amazonUrl?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  editions?: { name: string; detail: string }[];
  highlights: string[];
  body: string[];
  pageHref?: string;
  /** Photograph cards open this URL (live product). House pages stay on pageHref. */
  cardHref?: string;
  heroDark?: boolean;
  heroImageClass?: string;
};

export function productPageHref(product: Product) {
  return product.pageHref ?? `/products/${product.slug}`;
}

export function productCardHref(product: Product) {
  return product.cardHref ?? productPageHref(product);
}

export function isExternalHref(href: string) {
  return /^https?:\/\//.test(href);
}

export const products: Product[] = [
  {
    slug: "alzdetect",
    title: "AlzDetect",
    kicker: "Research product · brain MRI",
    status: "live",
    statusLabel: "Live — alzdetect.live",
    summary:
      "A live research platform for brain MRI analysis: Vision Transformers, four-stage classification, and attention maps you can inspect. Not a diagnostic product.",
    lede: "Upload an MRI. The model returns a cognitive stage, a confidence score, and a map of what it attended to.",
    image: "/images/alzdetect-still.jpg",
    imageAlt:
      "AlzDetect on a tablet on a walnut desk — MRI slice beside a neural attention map",
    shot: "scene",
    liveUrl: site.alzdetect,
    ctaLabel: "Open AlzDetect",
    ctaHref: site.alzdetect,
    secondaryLabel: "How the research works",
    secondaryHref: "/research/alzdetect",
    highlights: [
      "Vision Transformer analysis of brain MRI",
      "Explainable attention maps",
      "Four stages: non-demented, very mild, mild, moderate",
      "Live research platform at alzdetect.live",
    ],
    body: [
      "AlzDetect is RimansTech’s live research platform for Alzheimer’s-related MRI analysis. A Vision Transformer classifies a scan across four cognitive stages and returns attention maps so you can see which regions influenced the output — the model, not a prompt over an image.",
      "The pipeline is short on purpose: upload a brain MRI, run the analysis, inspect the stage, the confidence score, and the explanation. Experimental evaluation lives on the platform itself. We do not repeat those figures here as clinical claims.",
      "The product is the URL: alzdetect.live. It is research and decision-support exploration. It is not a certified medical device, not a clinic, and not a licence to diagnose.",
    ],
  },
  {
    slug: "pointly",
    title: "Pointly",
    kicker: "Browser guide · live product",
    status: "live",
    statusLabel: "Live — gopointly.com",
    summary:
      "Say what you want to do on a real website. Pointly finds the next control and points — you still click. A Chrome and Edge extension for Windows, Mac, and Linux.",
    lede: "Shows you where to click. You stay in control.",
    image: "/images/pointly-still.jpg",
    imageAlt:
      "Pointly on a laptop in a dark study — pointing at Save on a live page",
    shot: "scene",
    cardHref: site.pointly,
    liveUrl: site.pointly,
    ctaLabel: "Open Pointly",
    ctaHref: site.pointly,
    highlights: [
      "Ask in plain words on the live page",
      "Points — never auto-clicks for you",
      "Sensitive steps get a warning first",
      "Save walks and export steps as PDF",
    ],
    body: [
      "Pointly is a RimansTech product: a browser guide for Chrome and Edge on your computer. Say what you want to do — change a password, delete a repository, find a setting — and Pointly finds the next control and points at it on the real website.",
      "It never takes over. It does not type your password, hit Delete for you, or auto-click. Sensitive steps get a warning. You confirm. That is the product: a gentle finger on the page, not an agent running the site.",
      "Install once. Your first guide starts a seven-day trial — full product, no credit card. After that, Pointly Pro is subscription via Stripe. Saved walks can be replayed on the live page, or exported as a PDF. The product is live at gopointly.com.",
    ],
  },
  {
    slug: "voicedress",
    title: "VoiceDress",
    kicker: "AI fashion · live product",
    status: "live",
    statusLabel: "Live — voicedress.com",
    summary:
      "A live AI styling product: say the occasion, and VoiceDress pulls an outfit from the wardrobe, matches it to the weather, and shows it on your photo.",
    lede: "Dress without deciding. Speak the occasion. See the look on you.",
    image: "/images/voicedress-still.jpg",
    imageAlt:
      "VoiceDress — dressed for the evening, in walnut and gold light",
    shot: "scene",
    cardHref: site.voicedress,
    liveUrl: site.voicedress,
    ctaLabel: "Open VoiceDress",
    ctaHref: site.voicedress,
    highlights: [
      "Voice-led styling, not a form",
      "Outfit dressed onto your photo",
      "Weather-aware suggestions",
      "Swap a piece in conversation",
    ],
    body: [
      "VoiceDress is a RimansTech product: an AI stylist you speak to. Say where you are going — a dinner, a journey, a meeting — and it pulls a look from the wardrobe, shaped by the weather, and composites it onto your photograph so you see yourself leaving the house.",
      "The point is one confident suggestion, not a feed. If a piece is wrong, say so — swap the shoes, add a jacket, make it more casual — and the rest of the look stays. Clothes, shoes, glasses, watch: the full appearance, not a wishlist.",
      "The product is live at voicedress.com. That is the evidence. We do not invent user counts or revenue here; the system itself is what you can inspect.",
    ],
  },
  {
    slug: "young-ai-explorers",
    title: "Young AI Explorers",
    kicker: "Book and learning platform",
    status: "platform",
    statusLabel: "Book on Amazon · platform live",
    ages: "Ages 8–12",
    summary:
      "One product in two editions: a kid’s guide to the future on Amazon, and a live learning platform at youngaiexplorers.net.",
    lede: "A book a child can hold, then six paths on screen — quizzes, badges, and a companion called Vision Vee.",
    image: "/images/young-ai-explorers-still.jpg",
    imageAlt:
      "Young AI Explorers hardcover on walnut — a kid’s guide to the future, written and designed by Bassey Riman",
    shot: "scene",
    liveUrl: site.youngAiExplorers,
    amazonUrl: site.amazonBook,
    ctaLabel: "Open the platform",
    ctaHref: site.youngAiExplorers,
    secondaryLabel: "Buy the book on Amazon",
    secondaryHref: site.amazonBook,
    editions: [
      {
        name: "Physical book",
        detail:
          "Young AI Explorers: A Kid’s Guide to the Future — printed, on Amazon now. Ages 8–12.",
      },
      {
        name: "Learning platform",
        detail:
          "Six starter paths from the book, quizzes, badges, Match Quiz, and Vision Vee. Live at youngaiexplorers.net.",
      },
    ],
    highlights: [
      "Physical copy on Amazon",
      "Live platform at youngaiexplorers.net",
      "Six starter paths from the published book",
      "Vision Vee as the learning companion",
    ],
    body: [
      "Young AI Explorers is one RimansTech product in two editions. The book is Young AI Explorers: A Kid’s Guide to the Future — an illustrated journey through artificial intelligence, robotics, healthcare, and the systems that will define the next generation’s work. It exists because children deserve better than hype.",
      "The other half is not another book. It is the live platform at youngaiexplorers.net: six starter paths from the pages (AI Foundations; AI That Sees, Hears & Speaks; Robotics & Intelligent Machines; AI in Everyday Life; Smart World & Digital Society; Creativity & Future Innovation), quizzes, badges, and Vision Vee. A child needs parent or guardian consent.",
      "The book is on Amazon. The platform is the URL. We do not invent explorer counts or school-partnership numbers here.",
    ],
  },
  {
    slug: "ai-quest",
    title: "AI Quest",
    kicker: "Physical cards · digital on computer",
    status: "platform",
    statusLabel: "Digital live · physical available",
    summary:
      "A card game with two real editions: a 240-card Engineer Edition, ready and available, and a digital version live at aiquestgame.com.",
    lede: "Build. Train. Deploy. Shuffle the deck at the table, or play the digital edition on a computer.",
    image: "/images/product-ai-quest.png",
    imageAlt:
      "AI Quest Engineer Edition — gold-lined cards and box on walnut",
    shot: "scene",
    liveUrl: site.aiQuest,
    pageHref: "/ai-quest",
    ctaLabel: "Play the digital edition",
    ctaHref: site.aiQuest,
    secondaryLabel: "Physical edition",
    secondaryHref: "/ai-quest",
    editions: [
      {
        name: "Digital, on computer",
        detail:
          "The same loop as software — live at aiquestgame.com.",
      },
      {
        name: "Physical Engineer Edition",
        detail:
          "240 cards. Engineer Edition. Ready and available. Enquire to get a deck.",
      },
    ],
    highlights: [
      "Digital edition live at aiquestgame.com",
      "240-card Engineer Edition, ready and available",
      "Pipeline: collect, prepare, engineer, select, train, evaluate, deploy",
      "For families, classrooms, clubs, and engineers",
    ],
    body: [
      "AI Quest is RimansTech Industries’ card game of intelligence — in two editions, not one dressed as two. Players build an AI system by following a real machine-learning pipeline: data collection, preparation, feature engineering, model selection, training, evaluation, and deployment.",
      "The digital edition is the game on a computer. The physical Engineer Edition is a 240-card deck — objectives, milestones, and an engineer deck — ready and available. The box points here: rimanstech.com/ai-quest.",
      "Play the digital edition now. Enquire for the physical deck. We will place the store link on this page when a public listing is live.",
    ],
  },
];

export type ResearchItem = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  image: string;
  imageAlt: string;
  shot?: ProductShot;
  caution?: string;
  href?: string;
  liveUrl?: string;
  themes: string[];
};

export const researchItems: ResearchItem[] = [
  {
    slug: "alzdetect",
    title: "AlzDetect",
    kicker: "Healthcare AI · computer vision",
    summary:
      "A live RimansTech research platform: MRI analysis with Vision Transformers, taken from data and training through explainability and an interface people can inspect.",
    image: "/images/alzdetect-still.jpg",
    imageAlt:
      "AlzDetect on a tablet on a walnut desk — MRI slice beside a neural attention map",
    shot: "object",
    href: "/research/alzdetect",
    liveUrl: site.alzdetect,
    caution:
      "Research and decision-support exploration only. Not a certified medical device. Does not replace clinicians.",
    themes: [
      "Vision Transformers",
      "Explainable AI",
      "Medical imaging",
      "Model evaluation",
      "Live research platform",
    ],
  },
  {
    slug: "explainable-ai",
    title: "Explainable AI",
    kicker: "Applied research · XAI",
    summary:
      "Models that can be inspected: what the system attended to, how it was evaluated, and where it must not be trusted. The same discipline that sits inside AlzDetect.",
    image: "/images/process-atelier.png",
    imageAlt: "Three stages of making — sketch, brass model, and a gold holographic lattice",
    shot: "scene",
    href: "/research/alzdetect",
    themes: [
      "Model interpretability",
      "Attention maps",
      "Honest failure cases",
      "Human in command",
    ],
  },
  {
    slug: "ai-education",
    title: "AI education",
    kicker: "Applied research · learning",
    summary:
      "How children meet intelligence: Young AI Explorers as a published book and a live platform, and AI Quest as a game in physical and digital editions.",
    image: "/images/ai-education-still.jpg",
    imageAlt:
      "Young AI Explorers book, Vision Vee, and AI Quest cards on walnut",
    shot: "scene",
    href: "/products",
    themes: [
      "Learning products",
      "Physical and digital editions",
      "Classroom use",
      "Public STEM work",
    ],
  },
];

export const alzdetect = {
  liveUrl: site.alzdetect,
  pipeline: [
    {
      n: "01",
      title: "Upload an MRI scan",
      text: "A brain MRI is submitted to the research platform — the start of a pipeline, not a clinic visit.",
    },
    {
      n: "02",
      title: "Vision Transformer analysis",
      text: "A ViT architecture processes the image: the same family of models used in the underlying research, not a prompt over a scan.",
    },
    {
      n: "03",
      title: "Stage, confidence, attention",
      text: "The system returns a four-stage classification, a confidence score, and attention maps that show which regions influenced the output.",
    },
  ],
  stages: [
    "Non-demented",
    "Very mild",
    "Mild",
    "Moderate",
  ],
  is: [
    "A deployed RimansTech research platform for Alzheimer’s-related MRI analysis.",
    "A line from academic work in explainable Vision Transformers through training, evaluation, an API and a frontend.",
    "A system people can inspect: architecture, attention maps, and experimental evaluation documented on the live site.",
    "Decision-support exploration — a tool for studying what a model attends to, not a replacement for a clinician.",
  ],
  isNot: [
    "Not a certified medical device.",
    "Not a diagnostic product, and not a clinic.",
    "Not a licence to diagnose, treat, or replace a qualified clinician.",
    "Not an NHS service, and not a claim of regulatory approval.",
  ],
};

export const aiQuestLanding = {
  logo: "/images/ai_quest_logo_clean.png",
  box: "/images/ai_quest_box_3d.png",
  table: "/images/product-ai-quest.png",
  video: "/images/1786328628472_original-3dbdb0ae-0660-432b-a593-af29417fa51a.mp4",
  videoFallback: "/videos/ai-quest-production.mp4",
  playUrl: site.aiQuest,
  cards: 240,
  edition: "Engineer Edition",
  pipeline: [
    { n: "01", title: "Data collection" },
    { n: "02", title: "Data preparation" },
    { n: "03", title: "Feature engineering" },
    { n: "04", title: "Model selection" },
    { n: "05", title: "Model training" },
    { n: "06", title: "Model evaluation" },
    { n: "07", title: "Deployment" },
  ],
  contents: [
    "Objective cards — real systems to build (fraud detection, healthcare imaging, climate, voice, cybersecurity)",
    "Matching milestone cards — the win condition for that system",
    "Engineer deck — data, features, models, training, evaluation, deployment",
    "Shared pipeline, scored in Innovation Points",
  ],
};

export type StudioEvent = {
  slug: string;
  title: string;
  listingTitle: string;
  kicker: string;
  dateLabel: string;
  timeLabel: string;
  summary: string;
  lede: string;
  image: string;
  imageAlt: string;
  ticketUrl: string;
  ticketLabel: string;
  start: string;
  end: string;
  doorsLabel?: string;
  venueName: string;
  venueBuilding: string;
  street: string;
  city: string;
  postcode: string;
  country: string;
  ageLabel: string;
  admissionLabel: string;
  productHref: string;
  agenda: { time: string; title: string; text: string }[];
  body: string[];
  notes: string[];
};

export const events: StudioEvent[] = [
  {
    slug: "ai-quest-london",
    title: "AI Quest London",
    listingTitle:
      "AI QUEST: London Board Game Playtesting & Rooftop Networking",
    kicker: "Playtesting · rooftop networking",
    dateLabel: "Friday 13 November 2026",
    timeLabel: "5:30–9:30pm",
    summary:
      "Play the Engineer Edition in person at cloudM, Tower of London. Free — register on Eventbrite.",
    lede: "A table in London. The card game, played in person. Then the rooftop.",
    image: "/images/product-ai-quest.png",
    imageAlt:
      "AI Quest Engineer Edition — gold-lined cards and box on walnut",
    ticketUrl: site.aiQuestLondonTickets,
    ticketLabel: "Reserve a place",
    start: "2026-11-13T17:30:00+00:00",
    end: "2026-11-13T21:30:00+00:00",
    doorsLabel: "Doors 5:15pm",
    venueName: "cloudM Rooftop Bar",
    venueBuilding: "citizenM Tower of London",
    street: "40 Trinity Square",
    city: "London",
    postcode: "EC3N 4DJ",
    country: "GB",
    ageLabel: "18+",
    admissionLabel: "Free — register on Eventbrite",
    productHref: "/ai-quest",
    agenda: [
      {
        time: "5:30–6:15pm",
        title: "Arrival and rooftop welcome",
        text: "Check in. Complimentary food and drinks. Meet other players and the AI Quest team.",
      },
      {
        time: "6:15–6:30pm",
        title: "Introduction and rules",
        text: "How the game works: build, train, and deploy a system with cards. A short demonstration before play.",
      },
      {
        time: "6:30–8:30pm",
        title: "Playtesting",
        text: "Play AI Quest. Try strategies. Tell us what to change. The evening runs to 9:30pm.",
      },
    ],
    body: [
      "AI Quest is RimansTech’s card game of intelligence. On 13 November we put the Engineer Edition on a table at cloudM, above the Tower of London, and play.",
      "No coding. We teach the rules, then you build, train, and deploy a system with cards — and tell us what the deck should become. Complimentary food and drinks are included; further refreshments can be bought at the bar.",
    ],
    notes: [
      "In person. 18+.",
      "Admission is free. Register in advance — spaces are limited.",
      "Tickets and check-in are on Eventbrite.",
    ],
  },
];

export const processSteps = [
  {
    n: "01",
    title: "Listen",
    text: "We sit with the brief until it is true — the constraint, the user, the thing that must exist in the world.",
  },
  {
    n: "02",
    title: "Compose",
    text: "Architecture, prototype, and narrative together. Nothing is “just the tech” and nothing is “just the story.”",
  },
  {
    n: "03",
    title: "Make",
    text: "We ship the smallest complete thing, then stay to refine it — in production, in classrooms, on the table.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getResearch(slug: string) {
  return researchItems.find((item) => item.slug === slug);
}

export function getEvent(slug: string) {
  return events.find((item) => item.slug === slug);
}

export function eventPageHref(event: StudioEvent) {
  return `/events/${event.slug}`;
}

export function isEventUpcoming(event: StudioEvent, now = new Date()) {
  return new Date(event.end).getTime() >= now.getTime();
}

export function upcomingEvents(now = new Date()) {
  return events.filter((event) => isEventUpcoming(event, now));
}
