import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ProductCard, ServiceCard } from "@/components/cards";
import { processSteps, products, services, site } from "@/lib/site";

const marquee = [
  "Software Development",
  "AI Integration",
  "Intelligent Workflows",
  "Computer Vision",
  "MVP & Prototype",
  "AI Strategy",
  "AI Quest",
  "Young AI Explorers",
];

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
            London · Atelier for intelligence
          </p>
          <h1 className="font-serif animate-fade-up delay-1 mt-5 max-w-4xl text-5xl leading-[0.95] text-[#f3eee6] sm:text-7xl lg:text-8xl">
            {site.tagline}
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-xl text-base leading-8 text-[#f3eee6]/75 sm:text-lg">
            RimansTech Industries designs software, embeds AI, and ships products
            of its own — from enterprise systems to the games and books that
            teach the next generation how intelligence works.
          </p>
          <div className="animate-fade-up delay-3 mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/services">Explore services</ButtonLink>
            <ButtonLink href="/products" variant="outline" className="border-[#f3eee6]/25 text-[#f3eee6] hover:border-[#d4af77] hover:text-[#d4af77]">
              Studio products
            </ButtonLink>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line bg-bg-elev py-4">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap px-6 text-[11px] tracking-[0.28em] uppercase text-muted">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-10">
              {item}
              <span className="text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
              Services
            </p>
            <h2 className="font-serif mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
              Six ways to work with the house.
            </h2>
          </div>
          <ButtonLink href="/services" variant="outline">
            All services
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-bg-elev">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
            <Image
              src="/images/process-atelier.png"
              alt="Three stages of making — sketch, brass model, and a gold holographic lattice"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
              Method
            </p>
            <h2 className="font-serif mt-3 text-4xl leading-tight sm:text-5xl">
              Listen. Compose. Make.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted">
              We are not a factory of tickets. We are a studio that will still
              be in the room when the prototype becomes a product, and the
              product becomes a practice.
            </p>
            <ol className="mt-10 space-y-8">
              {processSteps.map((step) => (
                <li key={step.n} className="flex gap-5">
                  <span className="font-serif text-2xl text-gold">{step.n}</span>
                  <div>
                    <h3 className="text-sm tracking-[0.16em] uppercase">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
              Studio
            </p>
            <h2 className="font-serif mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
              We build our own products, too.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              A company that only sells services is asking you to trust a
              pitch. We also ship objects and worlds: a card game, a book on
              Amazon, and platforms where children learn AI through story.
            </p>
          </div>
          <ButtonLink href="/products" variant="outline">
            All products
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ProductCard product={products[0]} featured />
          {products.slice(1).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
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
            The house
          </p>
          <h2 className="font-serif mt-4 max-w-3xl text-4xl leading-tight text-[#f3eee6] sm:text-6xl">
            An industries company in the original sense: we make things.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#f3eee6]/75">
            Founded by {site.founder}, RimansTech Industries sits at the
            meeting of applied AI, product craft, and education. Healthcare
            vision. Intelligent operations. A book a child can hold. A game a
            family can play.
          </p>
          <div className="mt-10">
            <ButtonLink href="/about">
              About the atelier <ArrowDownRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="rounded-sm border border-line bg-bg-elev px-6 py-14 text-center sm:px-16">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            Begin
          </p>
          <h2 className="font-serif mt-4 text-4xl sm:text-5xl">
            Bring us a problem worth making.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted">
            Services for organisations. Products for families, classrooms, and
            anyone who wants intelligence they can hold. Write to the atelier.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact">Start a brief</ButtonLink>
            <ButtonLink href={`mailto:${site.email}`} variant="outline" external>
              {site.email}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
