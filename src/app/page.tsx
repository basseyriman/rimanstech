import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ProductCard } from "@/components/cards";
import {
  caseStudies,
  companyPillars,
  eventPageHref,
  principles,
  products,
  researchItems,
  site,
  upcomingEvents,
} from "@/lib/site";

const marquee = [
  "AlzDetect",
  "Pointly",
  "VoiceDress",
  "Young AI Explorers",
  "AI Quest",
  "Explainable AI",
];

const selectedWork = caseStudies.filter((item) => item.kind === "build");
const homeProducts = products.filter(
  (product) =>
    product.slug === "alzdetect" || product.slug === "pointly",
);
const nextEvent = upcomingEvents()[0];

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <Image
          src="/images/hero-atelier.png"
          alt="The RimansTech Industries atelier — a dark architectural interior with a gold neural lattice"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
          <p className="animate-fade-up text-[11px] tracking-[0.32em] uppercase text-[#d4af77]">
            London · {site.line}
          </p>
          <h1 className="font-serif animate-fade-up delay-1 mt-5 max-w-4xl text-5xl leading-[0.95] text-[#f3eee6] sm:text-7xl lg:text-8xl">
            We build intelligent technology.
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-2xl text-base leading-8 text-[#f3eee6]/75 sm:text-lg">
            Products RimansTech researches, builds and ships under its own
            name — then selected engineering when the work is a fit.
          </p>
          <div className="animate-fade-up delay-3 mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/products">Products by RimansTech</ButtonLink>
            <ButtonLink
              href="/contact"
              variant="outline"
              className="border-[#f3eee6]/25 text-[#f3eee6] hover:border-[#d4af77] hover:text-[#d4af77]"
            >
              Start a project
            </ButtonLink>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line bg-bg-elev py-4">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap px-6 text-[11px] tracking-[0.22em] uppercase text-muted">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-10">
              {item}
              <span className="text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="border-b border-line bg-bg-elev">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
                Products by RimansTech
              </p>
              <h2 className="font-serif mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
                What we ship under our name.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                AlzDetect is a live MRI research platform. Pointly is a live
                browser guide. Young AI Explorers, VoiceDress, and AI Quest sit
                with them on the product shelf.
              </p>
            </div>
            <ButtonLink href="/products" variant="outline">
              All products
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {homeProducts.map((product) => (
              <ProductCard key={product.slug} product={product} large />
            ))}
          </div>
        </div>
      </section>

      {nextEvent ? (
        <section className="relative min-h-[70vh] overflow-hidden">
          <Image
            src={nextEvent.image}
            alt={nextEvent.imageAlt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
          <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-5 py-24 sm:px-8">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#d4af77]">
              Events · London
            </p>
            <h2 className="font-serif mt-4 max-w-3xl text-4xl leading-tight text-[#f3eee6] sm:text-6xl">
              {nextEvent.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#f3eee6]/75">
              {nextEvent.lede} {nextEvent.dateLabel}, {nextEvent.timeLabel},{" "}
              {nextEvent.venueName}.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={nextEvent.ticketUrl} external>
                {nextEvent.ticketLabel}
                <span className="sr-only"> Opens in a new tab</span>
              </ButtonLink>
              <ButtonLink
                href={eventPageHref(nextEvent)}
                variant="outline"
                className="border-[#f3eee6]/25 text-[#f3eee6] hover:border-[#d4af77] hover:text-[#d4af77]"
              >
                Event details
              </ButtonLink>
            </div>
          </div>
        </section>
      ) : null}

      <section>
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
                Selected work
              </p>
              <h2 className="font-serif mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
                Systems engineered for others.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                Client work lives here, written as what we built — not as a logo
                wall, and not as RimansTech products.
              </p>
            </div>
            <ButtonLink href="/work" variant="outline">
              All selected work
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {selectedWork.map((item) => (
              <article
                key={item.slug}
                className="overflow-hidden rounded-sm border border-line bg-bg"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
                    {item.kicker}
                  </p>
                  <h3 className="font-serif mt-3 text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
              Research & innovation
            </p>
            <h2 className="font-serif mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
              From experiment to a system you can inspect.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Applied AI, explainable models, and education products that began
              as research questions.
            </p>
          </div>
          <ButtonLink href="/research" variant="outline">
            Research
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {researchItems.map((item) => (
            <Link
              key={item.slug}
              href={item.href ?? "/research"}
              className="group overflow-hidden rounded-sm border border-line bg-bg-elev transition-colors hover:border-gold"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-bg-elev">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7">
                <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
                  {item.kicker}
                </p>
                <h3 className="font-serif mt-3 text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-bg-elev">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            Why RimansTech
          </p>
          <h2 className="font-serif mt-3 max-w-3xl text-4xl leading-tight sm:text-5xl">
            Three commitments.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {principles.map((item) => (
              <div key={item.title} className="border border-line bg-bg p-8">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {companyPillars.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group rounded-sm border border-line bg-bg p-8 transition-colors hover:border-gold"
              >
                <p className="font-serif text-2xl text-gold">{pillar.n}</p>
                <h3 className="font-serif mt-4 text-2xl">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{pillar.text}</p>
                <p className="mt-6 text-[11px] tracking-[0.14em] uppercase text-fg/60 group-hover:text-gold">
                  {pillar.includes}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <Image
          src="/images/about-studio.png"
          alt="The RimansTech library and studio interior"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#d4af77]">
            The company
          </p>
          <h2 className="font-serif mt-4 max-w-3xl text-4xl leading-tight text-[#f3eee6] sm:text-6xl">
            A product-led AI company. Research, then products, then selected
            engineering.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#f3eee6]/75">
            Founded by {site.founder}. Applied AI. Healthcare innovation. AI
            education. Fashion technology. Product development.
          </p>
          <div className="mt-10">
            <ButtonLink href="/about">
              About RimansTech <ArrowDownRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="rounded-sm border border-line bg-bg-elev px-6 py-14 text-center sm:px-16">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            Start a project
          </p>
          <h2 className="font-serif mt-4 text-4xl sm:text-5xl">
            A brief, if you have one.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted">
            Selected product engineering for founders and organisations. Write
            with the brief as it stands.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href={`mailto:${site.email}`} variant="outline" external>
              {site.email}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
