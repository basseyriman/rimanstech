import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import {
  eventPageHref,
  events,
  getEvent,
  site,
} from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return { title: "Event" };
  return {
    title: event.title,
    description: event.summary,
    openGraph: { images: [event.image] },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.listingTitle,
    description: event.summary,
    startDate: event.start,
    endDate: event.end,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    url: `${site.url}${eventPageHref(event)}`,
    image: [`${site.url}${event.image}`],
    location: {
      "@type": "Place",
      name: `${event.venueName}, ${event.venueBuilding}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.street,
        addressLocality: event.city,
        postalCode: event.postcode,
        addressCountry: event.country,
      },
    },
    organizer: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    offers: {
      "@type": "Offer",
      url: event.ticketUrl,
      price: "0",
      priceCurrency: "GBP",
      availability: "https://schema.org/InStock",
    },
    isAccessibleForFree: true,
    typicalAgeRange: "18-",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative min-h-[80vh] overflow-hidden">
        <Image
          src={event.image}
          alt={event.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
        <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
          <p className="text-[11px] tracking-[0.32em] uppercase text-[#d4af77]">
            Events · {event.kicker}
          </p>
          <h1 className="font-serif mt-5 max-w-4xl text-5xl leading-[0.95] text-[#f3eee6] sm:text-7xl">
            {event.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#f3eee6]/75 sm:text-lg">
            {event.lede}
          </p>
          <p className="mt-4 text-[12px] tracking-[0.18em] uppercase text-[#f3eee6]/70">
            {event.dateLabel} · {event.timeLabel}
            {event.doorsLabel ? ` · ${event.doorsLabel}` : ""}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={event.ticketUrl} external>
              {event.ticketLabel}
              <span className="sr-only"> Opens in a new tab</span>
            </ButtonLink>
            <ButtonLink
              href={event.productHref}
              variant="outline"
              className="border-[#f3eee6]/25 text-[#f3eee6] hover:border-[#d4af77] hover:text-[#d4af77]"
            >
              About AI Quest
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-bg-elev">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {event.body.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-5 text-sm leading-7 text-muted first:mt-0"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="space-y-6 text-sm lg:col-span-5">
            <div>
              <dt className="text-[11px] tracking-[0.22em] uppercase text-gold">
                When
              </dt>
              <dd className="mt-2">
                {event.dateLabel}
                <br />
                {event.timeLabel}
                {event.doorsLabel ? ` · ${event.doorsLabel}` : ""}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.22em] uppercase text-gold">
                Where
              </dt>
              <dd className="mt-2">
                {event.venueName}
                <br />
                {event.venueBuilding}
                <br />
                {event.street}, {event.city} {event.postcode}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.22em] uppercase text-gold">
                Tickets
              </dt>
              <dd className="mt-2">
                {event.admissionLabel}
                <br />
                {event.ageLabel}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
          The evening
        </p>
        <h2 className="font-serif mt-3 text-4xl sm:text-5xl">
          Arrival, rules, then play.
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {event.agenda.map((item) => (
            <li key={item.title} className="border border-line bg-bg-elev p-6">
              <p className="text-[11px] tracking-[0.18em] uppercase text-gold">
                {item.time}
              </p>
              <h3 className="font-serif mt-4 text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-10 space-y-2">
          {event.notes.map((note) => (
            <li key={note} className="text-sm leading-7 text-muted">
              {note}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href={event.ticketUrl} external>
            {event.ticketLabel}
            <span className="sr-only"> Opens in a new tab</span>
          </ButtonLink>
          <ButtonLink href="/contact?intent=ai-quest-london" variant="outline">
            Write to the atelier
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
