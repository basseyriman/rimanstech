import type { Metadata } from "next";
import { EventCard, PageIntro } from "@/components/cards";
import { events } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events",
  description:
    "RimansTech events in London — playtests, tables, and gatherings around the products we ship.",
};

export default function EventsPage() {
  return (
    <>
      <PageIntro
        kicker="Events"
        title="In London. At the table."
        text="Playtests, decks, and rooms we host. Tickets live on Eventbrite when a gathering is open."
      />
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-6 md:grid-cols-1">
          {events.map((event) => (
            <EventCard key={event.slug} event={event} large />
          ))}
        </div>
      </section>
    </>
  );
}
