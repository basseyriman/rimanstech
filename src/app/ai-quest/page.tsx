import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import {
  aiQuestLanding,
  eventPageHref,
  getEvent,
  isEventUpcoming,
  site,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Quest",
  description:
    "AI Quest — Build. Train. Deploy. A RimansTech card game in two editions: a 240-card Engineer Edition, ready and available, and a digital game live at aiquestgame.com.",
  openGraph: { images: [aiQuestLanding.table] },
};

export default function AiQuestPage() {
  const london = getEvent("ai-quest-london");
  const showLondon = london ? isEventUpcoming(london) : false;

  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <Image
          src={aiQuestLanding.table}
          alt="AI Quest Engineer Edition — gold-lined cards and box on walnut"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
          <p className="text-[11px] tracking-[0.32em] uppercase text-[#d4af77]">
            RimansTech · Engineer Edition
          </p>
          <h1 className="font-serif mt-5 max-w-4xl text-5xl leading-[0.95] text-[#f3eee6] sm:text-7xl">
            AI Quest
          </h1>
          <p className="mt-4 text-[12px] tracking-[0.28em] uppercase text-[#f3eee6]/70">
            Build. Train. Deploy.
          </p>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#f3eee6]/75 sm:text-lg">
            A card game of intelligence. {aiQuestLanding.cards} physical cards,
            ready and available. A digital edition you can play now.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={aiQuestLanding.playUrl} external>
              Play the digital edition
            </ButtonLink>
            <ButtonLink
              href="/contact?intent=ai-quest"
              variant="outline"
              className="border-[#f3eee6]/25 text-[#f3eee6] hover:border-[#d4af77] hover:text-[#d4af77]"
            >
              Enquire about the physical edition
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-bg-elev">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <div className="relative mb-8 h-16 w-16">
            <Image
              src={aiQuestLanding.logo}
              alt=""
              fill
              sizes="64px"
              className="object-contain"
            />
          </div>
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            Two editions. One pipeline.
          </p>
          <h2 className="font-serif mt-3 text-4xl leading-tight sm:text-5xl">
            Players build an AI system the way engineers do.
          </h2>
          <p className="mt-5 text-sm leading-7 text-muted">
            Draw an objective. Collect data. Prepare it. Engineer features.
            Select a model. Train. Evaluate. Deploy. The physical deck and the
            digital game follow the same loop — the one printed in the box
            manual.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
          The pipeline
        </p>
        <h2 className="font-serif mt-3 text-4xl sm:text-5xl">
          Stage order. Never backwards.
        </h2>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {aiQuestLanding.pipeline.map((step) => (
            <li key={step.n} className="border border-line bg-bg-elev p-5">
              <p className="font-serif text-xl text-gold">{step.n}</p>
              <p className="mt-3 text-sm leading-5">{step.title}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-bg-elev">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            In the box
          </p>
          <h2 className="font-serif mt-3 max-w-3xl text-4xl sm:text-5xl">
            {aiQuestLanding.cards} cards. {aiQuestLanding.edition}.
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {aiQuestLanding.contents.map((item) => (
              <li
                key={item}
                className="flex gap-3 border border-line bg-bg p-6 text-sm leading-7 text-muted"
              >
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-sm leading-7 text-muted">
            The Engineer Edition is ready. This page is the address printed in
            the box: {site.url.replace("https://", "")}
            /ai-quest.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            How it was made
          </p>
          <h2 className="font-serif mt-3 max-w-3xl text-4xl sm:text-5xl">
            From print files to a physical deck.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">
            Factory finishing of the Engineer Edition. Phone footage from the
            production floor — how the deck was made, not a studio film.
          </p>
        <div className="mt-10 overflow-hidden rounded-sm border border-line bg-black">
          <video
            className="aspect-video w-full"
            controls
            playsInline
            preload="metadata"
            poster={aiQuestLanding.box}
          >
            <source src={aiQuestLanding.video} type="video/mp4" />
            <source src={aiQuestLanding.videoFallback} type="video/mp4" />
          </video>
        </div>
      </section>

      {showLondon && london ? (
        <section className="border-t border-line">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-line lg:col-span-6">
              <Image
                src={london.image}
                alt={london.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
                Events · London
              </p>
              <h2 className="font-serif mt-3 text-4xl sm:text-5xl">
                Play this deck in the city.
              </h2>
              <p className="mt-5 text-sm leading-7 text-muted">
                {london.dateLabel}, {london.timeLabel}, {london.venueName}.{" "}
                {london.admissionLabel}.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href={london.ticketUrl} external>
                  {london.ticketLabel}
                  <span className="sr-only"> Opens in a new tab</span>
                </ButtonLink>
                <ButtonLink href={eventPageHref(london)} variant="outline">
                  Event details
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-line bg-bg-elev">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            Two editions
          </p>
          <h2 className="font-serif mt-4 text-4xl sm:text-5xl">
            Play on a computer. Play at the table.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted">
            The digital edition is live. The physical Engineer Edition is ready
            and available.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href={aiQuestLanding.playUrl} external>
              aiquestgame.com
            </ButtonLink>
            <ButtonLink href="/contact?intent=ai-quest" variant="outline">
              Enquire about the physical edition
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
