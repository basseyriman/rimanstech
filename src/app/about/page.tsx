import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { companyPillars, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "RimansTech Industries is a London product-led AI and technology company — products, research, and selected product engineering. Founded by Bassey Riman.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-[70vh] overflow-hidden">
        <Image
          src="/images/about-studio.png"
          alt="The RimansTech Industries studio library"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#d4af77]">
            About · {site.line}
          </p>
          <h1 className="font-serif mt-4 max-w-4xl text-5xl leading-tight text-[#f3eee6] sm:text-7xl">
            RimansTech researches, builds and ships its own products.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <p className="font-serif text-2xl leading-10 text-fg sm:text-3xl">
          RimansTech Industries was founded by {site.founder} — AI engineer,
          UK STEM Ambassador, and author of Young AI Explorers — to research,
          build and commercialise intelligent digital products, and to take on
          selected product engineering while the company grows.
        </p>
        <div className="prose-atelier mt-10 text-base leading-8 text-muted">
          <p>
            We are based in {site.location}. RimansTech is a young product-led
            technology company. The work that defines it is the products and
            research we put our name on — AlzDetect, VoiceDress, Young AI
            Explorers, AI Quest — and the selected systems we engineer for
            others while that shelf grows.
          </p>
          <p>
            AlzDetect is a live research product at alzdetect.live — applied
            healthcare-AI, not a clinic. Young AI Explorers is a book on Amazon and a live
            learning platform. VoiceDress is a live AI styling product.
            Selected work — a property marketplace, football performance
            modelling — sits on Work as systems we engineered, written as the
            product, not as another organisation’s marketing.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {companyPillars.map((pillar) => (
            <li key={pillar.id} className="border border-line p-5">
              <p className="text-[10px] tracking-[0.2em] uppercase text-gold">
                {pillar.n}
              </p>
              <p className="font-serif mt-2 text-xl">{pillar.title}</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                {pillar.includes}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-4">
          <ButtonLink href="/contact">Start a project</ButtonLink>
          <ButtonLink href="/research" variant="outline">
            Research
          </ButtonLink>
          <ButtonLink href="/work" variant="outline">
            Selected work
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
