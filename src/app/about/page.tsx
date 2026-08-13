import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "RimansTech Industries is a London atelier for software, AI, and products — founded by Bassey Riman.",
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
            About
          </p>
          <h1 className="font-serif mt-4 max-w-4xl text-5xl leading-tight text-[#f3eee6] sm:text-7xl">
            A house that makes software, intelligence, and objects.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <p className="font-serif text-2xl leading-10 text-fg sm:text-3xl">
          RimansTech Industries was founded by {site.founder} — AI engineer,
          UK STEM Ambassador, and author of Young AI Explorers — to do two
          things that belong together: build serious systems for organisations,
          and put intelligence into the hands of the next generation.
        </p>
        <div className="prose-atelier mt-10 text-base leading-8 text-muted">
          <p>
            We are based in {site.location}. The word Industries is not
            decoration. It is a promise that we make things: platforms,
            models, workflows, a card game, a book, a classroom world. Services
            pay for craft. Products prove it.
          </p>
          <p>
            Our applied work includes software engineering, AI integration,
            intelligent automation, machine learning and computer vision —
            including Vision Transformers in healthcare — and the strategy that
            decides what is worth building at all. Our studio work includes AI
            Quest, Young AI Explorers on Amazon, the Young AI Explorer platform
            for ages 9–14, and Younger AI Explorer for smaller learners.
          </p>
          <p>
            If you are a company, we will treat your brief with the same
            standard we use on our own shelf. If you are a parent, a teacher,
            or a curious adult, you can buy and play what we have already made.
            Both doors open here.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          <ButtonLink href="/contact">Work with us</ButtonLink>
          <ButtonLink href="/products" variant="outline">
            See the studio
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
