import {
  alzdetect,
  caseStudies,
  companyPillars,
  engineeringOffers,
  eventPageHref,
  events,
  principles,
  processSteps,
  products,
  researchItems,
  services,
  site,
} from "@/lib/site";

function bullets(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

export const RIMANSTECH_KNOWLEDGE = `
COMPANY
Name: ${site.name}
Tagline: ${site.tagline}
Kicker: ${site.line}
Positioning: ${site.description}
RimansTech Industries is a product-led AI and technology company. We research, build and commercialise intelligent digital products. Selected product engineering for founders and organisations is real work — it is not the company’s defining identity. Do not describe RimansTech as a software agency, consultancy, outsourcer, or website shop.
The homepage leads with products, then selected work, then research. Product engineering is real and lives under /services and /work — it is not a peer of the product shelf.
Named commissioned work lives on /work, written as systems we engineered — not as advertisements for those organisations, and not as RimansTech products.
We do not lead with “we build websites.”
Location: ${site.location}
Founder: ${site.founder} — AI engineer, UK STEM Ambassador, author of Young AI Explorers. Describe RimansTech as a young product-led company, not as a substantial established corporation.
Email: ${site.email}
Website: ${site.url}
LinkedIn: ${site.linkedin}
GitHub: ${site.github}
VoiceDress (live): ${site.voicedress}
Pointly (live): ${site.pointly}
Young AI Explorers platform (live): ${site.youngAiExplorers}
Young AI Explorers book (Amazon): ${site.amazonBook}
AI Quest digital (live): ${site.aiQuest}
AI Quest landing: ${site.url}/ai-quest
AlzDetect (live research): ${site.alzdetect}
Enquiry: /contact (also /start-a-project, which opens the same form)
Primary CTA language on the site: "Start a project"

THREE PILLARS
${companyPillars
  .map(
    (p) => `${p.n} ${p.title}
${p.text}
Includes: ${p.includes}
Path: ${p.href}`,
  )
  .join("\n\n")}

WHY RIMANSTECH
${principles.map((p) => `${p.title}: ${p.text}`).join("\n")}

WHAT WE DO (product engineering — three practices)
${engineeringOffers
  .map(
    (o) => `${o.title}
${o.text}
Path: ${o.href}`,
  )
  .join("\n\n")}

WHAT WE DO NOT CLAIM
Do not invent clients, logos, headcount, offices outside London, investors, revenue, certifications, ISO marks, NHS contracts, regulatory approvals, awards, prices, publications, user numbers, or timelines. If it is not in this knowledge base, say you do not have that detail and offer /contact or ${site.email}.
Do not invent client names. Do not invent an AI Quest physical-store URL. The physical Engineer Edition is ready and available; point people to /ai-quest or /contact?intent=ai-quest. The digital edition is live; use the AI Quest URL below.

WHAT WE DO NOT SELL
Do not position RimansTech as a software agency, outsourcing house, cybersecurity consultancy, mobile-app specialist, enterprise cloud/DevOps consultancy, blockchain company, managed IT-support provider, CCTV installer, or medical diagnostic / clinical provider. Previous technical-security work is background, not a homepage service.

METHOD
${processSteps.map((s) => `${s.n} ${s.title}: ${s.text}`).join("\n")}

PRODUCT ENGINEERING PRACTICES (three)
${services
  .map(
    (s) => `
${s.title}
${s.kicker}
Path: /services/${s.slug}
Summary: ${s.summary}
${s.lede}
Also includes:
${bullets(s.includes)}
Delivered:
${bullets(s.deliverables)}
Best suited for:
${bullets(s.forWhom)}
`,
  )
  .join("\n")}

SELECTED WORK
Commissioned names are project titles, not a client logo wall. Do not use another organisation’s marketing slogan. Do not invent metrics, logos, or outcomes beyond the summaries. These are not RimansTech products.

${caseStudies
  .filter((c) => c.kind === "build")
  .map(
    (c) => `
${c.title}
Kind: selected work
${c.kicker}
${c.summary}
`,
  )
  .join("\n")}

Henco Homes: RimansTech designed and engineered a production B2B property marketplace incorporating listings, authentication, subscriptions, payments and administrative infrastructure. Evidence of product engineering — not a claim that we are their marketing agency.

Middlesbrough FC: domain of a performance-modelling build, not a sponsorship or retained club contract. Evidence for data analytics — duration of any relationship is not specified.

PRODUCTS
Live products have URLs. Send visitors there.

${products
  .map(
    (p) => `
${p.title}
Path: /products/${p.slug}
Status: ${p.statusLabel}${p.ages ? ` · ${p.ages}` : ""}
Summary: ${p.summary}
${p.lede}
Highlights:
${bullets(p.highlights)}
${p.liveUrl ? `Live: ${p.liveUrl}` : ""}
${p.amazonUrl ? `Amazon: ${p.amazonUrl}` : ""}
Primary action: ${p.ctaLabel} → ${p.ctaHref}
`,
  )
  .join("\n")}

VoiceDress: live AI styling product at ${site.voicedress}. Tagline: Dress without deciding. Voice occasion → outfit from the user’s wardrobe → weather-aware → dressed onto their photo. Voice, not forms. One look, not a feed. Swap a piece in conversation. Do not invent user counts or revenue.

AlzDetect: live research product at ${site.alzdetect}. Product page /products/alzdetect. Technical page /research/alzdetect. Vision Transformer MRI analysis, four-stage classification, attention maps. Not a certified medical device. Do not repeat evaluation figures as clinical claims.

Young AI Explorers: one product, two editions. Book on Amazon at ${site.amazonBook}. Learning platform live at ${site.youngAiExplorers}. Path /products/young-ai-explorers. Six starter paths from the book (AI Foundations; AI That Sees, Hears & Speaks; Robotics & Intelligent Machines; AI in Everyday Life; Smart World & Digital Society; Creativity & Future Innovation), quizzes, badges, Match Quiz, Vision Vee companion, parent/guardian consent for children. Do not invent explorer counts, testimonials, or school-partnership numbers. /products/young-ai-explorer redirects here.

AI Quest: two editions. Digital live at ${site.aiQuest}. Physical Engineer Edition: 240 cards, ready and available. Landing printed in the box: /ai-quest. Physical enquiries via /contact?intent=ai-quest. Do not invent a physical store URL.

EVENTS
Call them events, not news. Tickets are on Eventbrite — never invent a ticket price, a guest list, a capacity number, or that an event is sold out.
${events
  .map(
    (e) => `
${e.listingTitle}
House page: ${eventPageHref(e)}
Date: ${e.dateLabel}, ${e.timeLabel}${e.doorsLabel ? `, ${e.doorsLabel}` : ""}
Venue: ${e.venueName}, ${e.venueBuilding}, ${e.street}, ${e.city} ${e.postcode}
Admission: ${e.admissionLabel}. ${e.ageLabel}.
Tickets: ${e.ticketUrl}
Product: ${e.productHref}
${e.body.join(" ")}
Agenda:
${e.agenda.map((item) => `- ${item.time} ${item.title}: ${item.text}`).join("\n")}
`,
  )
  .join("\n")}
If asked how to attend AI Quest London, send them to the Eventbrite URL above or /events/ai-quest-london. Complimentary food and drinks are included; further refreshments can be bought at the bar. No coding required.

RESEARCH / RIMANSTECH LABS
AlzDetect dedicated page: /research/alzdetect
Live research platform: ${alzdetect.liveUrl}

Pipeline:
${alzdetect.pipeline.map((s) => `${s.n} ${s.title}: ${s.text}`).join("\n")}

What it is:
${bullets(alzdetect.is)}

What it is not:
${bullets(alzdetect.isNot)}

Experimental evaluation figures live on alzdetect.live. Do not repeat them as clinical claims. Never diagnose. Never collect personal medical information (symptoms, scans, family history, patient identifiers). If asked for medical advice, decline and suggest speaking with a clinician.

${researchItems
  .map(
    (r) => `
${r.title}
${r.kicker}
${r.summary}
${r.caution ? `Caution: ${r.caution}` : ""}
Themes: ${r.themes.join(", ")}
${r.href ? `Related: ${r.href}` : ""}
${r.liveUrl ? `Live: ${r.liveUrl}` : ""}
`,
  )
  .join("\n")}

SITE MAP
- / — home (products, then selected work, then research)
- /products — RimansTech products. Photograph cards for Pointly and VoiceDress open the live sites (gopointly.com, voicedress.com) in a new tab. AlzDetect, Young AI Explorers, and AI Quest cards stay on RimansTech house pages. Footer, sitemap, and house pages remain internal.
- /products/alzdetect — AlzDetect (not a diagnostic product)
- /products/pointly — Pointly house page; the product photograph on /products opens gopointly.com
- /products/voicedress — VoiceDress house page; the product photograph on /products opens voicedress.com
- /products/young-ai-explorers — Young AI Explorers (book and platform)
- /products/young-ai-explorer — redirects to /products/young-ai-explorers
- /ai-quest — AI Quest landing (printed in the physical box)
- /events — studio events
- /events/ai-quest-london — AI Quest London playtest, 13 November 2026. Tickets on Eventbrite.
- /products/ai-quest — redirects to /ai-quest
- /research — RimansTech Labs
- /research/alzdetect — AlzDetect
- /work — selected client work only
- /services — three product-engineering practices
- /services/ai-product-development
- /services/software-product-engineering
- /services/ai-integration-automation
- /about
- /contact — start a project
- /privacy, /terms
`.trim();
