export const site = {
  name: "RimansTech Industries",
  shortName: "RimansTech",
  tagline: "Intelligence, engineered.",
  description:
    "RimansTech Industries is a London atelier for software, artificial intelligence, and products people can actually use — from enterprise systems to the games and books that teach the next generation how intelligence works.",
  url: "https://rimanstech.com",
  email: "hello@rimanstech.com",
  location: "London, United Kingdom",
  founder: "Bassey Riman",
  amazonBook:
    "https://www.amazon.com/Young-AI-Explorers-Guide-Future/dp/B0H4KGNW3B",
  linkedin: "https://www.linkedin.com/in/basseyriman",
  github: "https://github.com/basseyriman",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type Service = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  lede: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  forWhom: string[];
  body: string[];
};

export const services: Service[] = [
  {
    slug: "software-development",
    title: "Software Development",
    kicker: "01 — Atelier engineering",
    summary:
      "Production software with the same discipline we apply to our own products — platforms, APIs, and systems built to last.",
    lede: "We write software as a house of industry would: measured, durable, and quietly ambitious.",
    image: "/images/service-software.png",
    imageAlt:
      "A refined dark workstation with dual displays, gold lamp light, and architectural diagrams",
    deliverables: [
      "Web platforms and customer-facing products",
      "APIs, services, and internal tools",
      "Mobile and cross-platform applications",
      "Architecture, codebases, and long-term stewardship",
    ],
    forWhom: [
      "Founders who need a real product, not a template",
      "Operators replacing brittle spreadsheets and glue",
      "Teams that want an engineering partner, not a ticket mill",
    ],
    body: [
      "RimansTech Industries designs and engineers software the way we ship our own studio work: with taste, structure, and a refusal to leave the hard parts for later. From the first architecture sketch to the last production deploy, we treat your system as something that will be lived in.",
      "We build web platforms, APIs, mobile applications, and the quiet infrastructure that keeps an organisation moving. Interfaces are considered. Data models are honest. The codebase is something a future engineer will thank you for.",
      "Whether you are launching a new product or replacing a tangle of tools that grew by accident, we bring atelier-grade engineering — the same standard behind Young AI Explorers, AI Quest, and the systems we run for clients.",
    ],
  },
  {
    slug: "ai-integration",
    title: "AI Integration",
    kicker: "02 — Intelligence in situ",
    summary:
      "Models, agents, and copilots wired into the tools you already run — intelligence that lives in the work, not in a demo.",
    lede: "The model is not the product. The product is what happens when intelligence sits inside a real workflow.",
    image: "/images/service-ai-integration.png",
    imageAlt:
      "Two dark stone volumes connected by a champagne-gold bridge of light filaments",
    deliverables: [
      "LLM and agent integrations inside existing products",
      "Retrieval, tooling, and grounded generation",
      "Copilots for operations, support, and knowledge work",
      "Evaluation, guardrails, and human-in-the-loop design",
    ],
    forWhom: [
      "Companies sitting on data they cannot yet use",
      "Product teams adding intelligence without a rewrite",
      "Leaders tired of pilots that never leave the lab",
    ],
    body: [
      "RimansTech Industries embeds intelligence into the systems you already trust. We do not ask you to throw away your stack for a chatbot. We study how work actually moves — then place models, agents, and copilots at the exact points where judgment, speed, or scale is missing.",
      "That means retrieval that cites the right source, tools the model is allowed to use, and interfaces that keep a human in command. It also means evaluation: if we cannot measure whether the system is helping, we will not call it finished.",
      "This is the same philosophy that shapes our education products — intelligence should be useful, explainable, and in service of the person holding it.",
    ],
  },
  {
    slug: "automation",
    title: "Automation & Intelligent Workflows",
    kicker: "03 — The quiet orchestra",
    summary:
      "Orchestrated systems that observe, decide, and act — so your people spend time on judgment, not repetition.",
    lede: "A well-designed workflow feels like nothing at all. Work simply arrives done.",
    image: "/images/service-automation.png",
    imageAlt:
      "A luxury industrial hall of precision machinery with warm gold status lights in sequence",
    deliverables: [
      "End-to-end workflow design and orchestration",
      "Intelligent document, ops, and back-office automation",
      "Event-driven systems and human approval loops",
      "Monitoring, exception handling, and handover design",
    ],
    forWhom: [
      "Operations leaders drowning in handoffs",
      "Teams whose best people are trapped in copy-paste",
      "Organisations ready to automate without losing control",
    ],
    body: [
      "Automation at RimansTech Industries is not a pile of zap-together scripts. It is choreography: signals in, decisions made, work completed, exceptions raised to the right person. We map the real process — including the unofficial ones — then build an intelligent workflow that respects how your organisation actually functions.",
      "Where a rule is enough, we use a rule. Where judgment is required, we bring a model, a policy, and a human checkpoint. The result is an orchestra that plays without asking your team to conduct every bar.",
      "We have applied this discipline to commerce, operations, and education. The standard is the same: fewer heroics, more systems.",
    ],
  },
  {
    slug: "machine-learning",
    title: "Machine Learning & Computer Vision",
    kicker: "04 — Perception, with proof",
    summary:
      "Models that see, classify, and explain — from Vision Transformers in healthcare to perception in the physical world.",
    lede: "Seeing is not enough. The system must be able to say what it saw, and why it matters.",
    image: "/images/service-ml-vision.png",
    imageAlt:
      "A classical marble bust studied by an array of black lenses with gold contour lines in the air",
    deliverables: [
      "Custom vision and perception models",
      "Classification, detection, and medical imaging pipelines",
      "Explainable AI and evaluation reports",
      "Dataset strategy, training, and production inference",
    ],
    forWhom: [
      "Healthcare and research teams who need interpretable models",
      "Products that must understand images, video, or sensors",
      "Leaders who will not ship a black box into a high-stakes setting",
    ],
    body: [
      "RimansTech Industries builds machine learning and computer vision with research-grade care and production-grade manners. Our work includes Vision Transformers for medical imaging and perception systems that have to hold up outside a notebook — in clinics, in operations, in the physical world.",
      "We care about the unfashionable parts: data quality, leakage, calibration, and the story a model can tell a clinician, an operator, or a regulator. Explainability is not a slide. It is part of the design.",
      "If your problem is visual, sequential, or high-stakes, we will tell you honestly whether a model belongs — and then build one that can be trusted to stay.",
    ],
  },
  {
    slug: "mvp-prototype",
    title: "MVP & Prototype Development",
    kicker: "05 — From napkin to object",
    summary:
      "Physical and digital prototypes you can hold, test, and take to users — built to become a product, not a throwaway.",
    lede: "An idea is not real until someone can touch it, try it, and tell you the truth.",
    image: "/images/service-mvp.png",
    imageAlt:
      "A walnut and steel workshop table with a matte-black prototype device and precision tools",
    deliverables: [
      "Clickable and production-minded digital MVPs",
      "Physical prototypes, packaging, and product narratives",
      "User testing plans and iteration loops",
      "A path from prototype to first revenue or first cohort",
    ],
    forWhom: [
      "Founders who need a first version that is not embarrassing",
      "Studios exploring a product before a full build",
      "Teams who must show, not tell, in the next ninety days",
    ],
    body: [
      "RimansTech Industries prototypes the way we ship: as if the object might go on a shelf, into a classroom, or into a customer’s week. We have taken ideas from sketch to physical card game, from manuscript to Amazon, from lesson to living platform. That muscle is available to you.",
      "An MVP here is not a hollow click-dummy. It is the smallest complete thing that can teach you something true — a playable loop, a first cohort, a box you can put in someone’s hands.",
      "If you are sitting on a concept for software, a device, a learning product, or a hybrid of all three, we will help you make the first honest version.",
    ],
  },
  {
    slug: "ai-strategy",
    title: "AI Strategy & Technical Consulting",
    kicker: "06 — Decide, then build",
    summary:
      "Roadmaps, architecture, and the honest assessment of what AI can — and cannot — do for your organisation.",
    lede: "Before we write a line, we help you choose the few things that are actually worth building.",
    image: "/images/service-strategy.png",
    imageAlt:
      "A dusk boardroom with a brass and glass city model on a dark stone table",
    deliverables: [
      "AI opportunity mapping and build-versus-buy counsel",
      "Technical architecture and vendor selection",
      "Risk, governance, and explainability guidance",
      "A sequenced roadmap your board can stand behind",
    ],
    forWhom: [
      "Executives under pressure to “do AI” without a thesis",
      "Product and engineering leads choosing an architecture",
      "Education, healthcare, and operations teams with real constraints",
    ],
    body: [
      "RimansTech Industries consults as practitioners, not as a slide factory. We have shipped models, products, books, and platforms. That changes the advice. We will tell you where a large language model is theatre, where a smaller system will outperform it, and where you should not automate at all.",
      "Engagements typically begin with a clear-eyed audit of your data, workflows, and ambition. They end with a roadmap: what to build, what to buy, what to wait on, and how to measure whether it worked.",
      "If you want a partner who will still be in the room when the strategy becomes software, you are in the right atelier.",
    ],
  },
];

export type ProductStatus =
  | "amazon"
  | "amazon-soon"
  | "platform"
  | "studio";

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
  amazonUrl?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  highlights: string[];
  body: string[];
};

export const products: Product[] = [
  {
    slug: "ai-quest",
    title: "AI Quest",
    kicker: "Physical & digital card game",
    status: "amazon-soon",
    statusLabel: "Physical edition coming to Amazon",
    summary:
      "The card game that teaches you to build, train, and deploy intelligence — at the table, then on the screen.",
    lede: "Play the loop. Remember the craft. AI Quest is how families, classrooms, and curious adults learn the shape of modern intelligence.",
    image: "/images/product-ai-quest.png",
    imageAlt:
      "A luxury AI Quest card deck fanned on walnut, gold foil geometric cards and a black cloth box",
    ctaLabel: "Join the Amazon waitlist",
    ctaHref: "/contact?intent=ai-quest",
    secondaryLabel: "Enquire about the digital edition",
    secondaryHref: "/contact?intent=ai-quest-digital",
    highlights: [
      "Physical deck designed for the table",
      "Digital companion for deeper play",
      "Built to teach build · train · deploy",
      "For families, classrooms, and clubs",
    ],
    body: [
      "AI Quest is RimansTech Industries’ card game of intelligence. Players collect, combine, and challenge their way through the same loop that real systems follow: gather signal, train a mind, put it to work. The physical edition is crafted as an object you would leave on a coffee table — matte stock, gold geometry, a box that feels like a gift.",
      "A digital edition extends the table into interactive play. Together they are not a toy bolted onto a brand. They are how we teach the craft we practice.",
      "The physical game is being prepared for Amazon. Join the waitlist and we will write when the listing goes live. Schools, clubs, and retailers are welcome to enquire now.",
    ],
  },
  {
    slug: "young-ai-explorers",
    title: "Young AI Explorers",
    kicker: "The book — now on Amazon",
    status: "amazon",
    statusLabel: "Available on Amazon",
    ages: "Ages 9–12",
    summary:
      "A kid’s guide to the future: 37 topics, quizzes, and robot companions that make artificial intelligence feel like an adventure.",
    lede: "Written so a curious child can understand the technologies already shaping their world — and want to shape them back.",
    image: "/images/product-book.png",
    imageAlt:
      "A premium children’s hardcover about AI standing open on linen, cream, teal, and gold cover art",
    amazonUrl: site.amazonBook,
    ctaLabel: "Buy on Amazon",
    ctaHref: site.amazonBook,
    secondaryLabel: "Request classroom copies",
    secondaryHref: "/contact?intent=young-ai-explorers-book",
    highlights: [
      "37 topics in language children love",
      "Interactive quizzes in the pages",
      "Healthcare, robotics, climate, space",
      "Written by an AI engineer & STEM Ambassador",
    ],
    body: [
      "Young AI Explorers: A Kid’s Guide to the Future is RimansTech Industries’ first published book — a 41-page illustrated journey through artificial intelligence, robotics, healthcare, and the systems that will define the next generation’s work.",
      "It exists because children deserve better than hype. The book explains how self-driving cars see, how games learn, and how doctors use machines to save lives — then asks the reader to test what they have learned.",
      "The physical edition is on Amazon now. It is the printed companion to our Young AI Explorer learning platform, and a gift for any household that wants its children to be authors of technology, not just users of it.",
    ],
  },
  {
    slug: "young-ai-explorer",
    title: "Young AI Explorer",
    kicker: "Interactive learning platform",
    status: "platform",
    statusLabel: "Platform · ages 9–14",
    ages: "Ages 9–14",
    summary:
      "Stories, lessons, and quizzes in a living world — the platform where young people learn AI by exploring, not by drilling.",
    lede: "A guided world of interactive stories and lessons, with quizzes that feel like quests. Built for the years when curiosity is still the curriculum.",
    image: "/images/product-platform.png",
    imageAlt:
      "A glowing learning platform on a study desk, illustrated explorer and robot companion in a forest of knowledge",
    ctaLabel: "Request platform access",
    ctaHref: "/contact?intent=young-ai-explorer",
    secondaryLabel: "For schools & families",
    secondaryHref: "/contact?intent=young-ai-explorer-schools",
    highlights: [
      "Interactive stories as the lesson",
      "Guided worlds, not endless menus",
      "Quizzes that reinforce, not punish",
      "Designed with a STEM Ambassador’s eye",
    ],
    body: [
      "Young AI Explorer is the digital home of our education work: a platform where ages 9–14 move through illustrated worlds, meet ideas as stories, and prove what they know in quizzes that feel like part of the adventure.",
      "It is the living counterpart to the printed book — the place a child goes after the last page, and the place a classroom can return to week after week. We built it with the same product standard as our client work: considered, complete, and respectful of the learner.",
      "Families, schools, and partners can request access from this site. Tell us who you are teaching, and we will open the appropriate door.",
    ],
  },
  {
    slug: "younger-ai-explorer",
    title: "Younger AI Explorer",
    kicker: "First stories in intelligence",
    status: "studio",
    statusLabel: "Studio · younger learners",
    ages: "Younger learners",
    summary:
      "A gentler companion for smaller hands: play-based stories and first lessons in how smart things work.",
    lede: "Before the platform and the book, there is wonder. Younger AI Explorer is where that wonder is taken seriously.",
    image: "/images/product-younger-explorer.png",
    imageAlt:
      "A sunlit children’s atelier with story cards, a small cream and gold robot companion, and linen light",
    ctaLabel: "Enquire about Younger AI Explorer",
    ctaHref: "/contact?intent=younger-ai-explorer",
    highlights: [
      "Play-first stories and picture lessons",
      "A calmer palette and pace",
      "Designed to sit beside a parent or teacher",
      "The first step toward Young AI Explorer",
    ],
    body: [
      "Younger AI Explorer is RimansTech Industries’ studio for children who are not yet ready for the 9–14 platform, but are already asking how the talking speaker knows their name.",
      "The work is slower, warmer, and more tactile: illustrated story cards, companion figures, and first lessons that treat intelligence as something kind and intelligible. It is the on-ramp to Young AI Explorers — and a product in its own right.",
      "If you are a parent, a school, or a partner who wants this in children’s hands, write to the atelier. We are shaping the next release with the people who will use it.",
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
