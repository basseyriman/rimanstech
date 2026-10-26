import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/cards";
import { caseStudies } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected product engineering by RimansTech Industries — systems built for other organisations, written as what we engineered.",
};

function WorkCard({
  item,
}: {
  item: (typeof caseStudies)[number];
}) {
  return (
    <article className="overflow-hidden rounded-sm border border-line bg-bg-elev">
      <div className="relative aspect-[16/10] overflow-hidden">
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
        <h2 className="font-serif mt-3 text-3xl">{item.title}</h2>
        <p className="mt-4 text-sm leading-7 text-muted">{item.summary}</p>
        {item.caution ? (
          <p className="mt-4 text-xs leading-5 text-muted/80">{item.caution}</p>
        ) : null}
      </div>
    </article>
  );
}

export default function WorkPage() {
  const builds = caseStudies.filter((item) => item.kind === "build");

  return (
    <>
      <PageIntro
        kicker="Selected work"
        title="Built for clients. Not RimansTech products."
        text="This page is commissioned product engineering — written as the system we designed and shipped. Our own products live on Products. Research lives on Research."
      />
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <p className="max-w-2xl text-sm leading-7 text-muted">
          Names appear as the project, not as a logo wall. We do not use another
          organisation’s slogan here.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {builds.map((item) => (
            <WorkCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </>
  );
}
