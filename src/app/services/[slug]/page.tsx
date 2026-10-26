import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { getService, services } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.summary,
    openGraph: { images: [service.image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="relative min-h-[70vh] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#d4af77]">
            {service.kicker}
          </p>
          <h1 className="font-serif mt-4 max-w-4xl text-5xl leading-tight text-[#f3eee6] sm:text-7xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#f3eee6]/75">
            {service.lede}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-12">
        <article className="prose-atelier lg:col-span-7">
          {service.body.map((p) => (
            <p key={p.slice(0, 24)} className="text-base leading-8 text-muted">
              {p}
            </p>
          ))}
          <div className="mt-10">
            <ButtonLink href={`/contact?intent=${service.slug}`}>
              Start a project
            </ButtonLink>
          </div>
        </article>
        <aside className="space-y-10 lg:col-span-5">
          <div className="rounded-sm border border-line bg-bg-elev p-7">
            <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
              What we deliver
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-fg/85">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-sm border border-line bg-bg-elev p-7">
            <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
              Also in this practice
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-fg/85">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-sm border border-line bg-bg-elev p-7">
            <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
              Who it is for
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-fg/85">
              {service.forWhom.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <p className="text-[11px] tracking-[0.22em] uppercase text-muted">
            Further practices
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((s) => (
              <ButtonLink
                key={s.slug}
                href={`/services/${s.slug}`}
                variant="outline"
                className="justify-start rounded-sm px-5 py-4 tracking-[0.08em] normal-case"
              >
                {s.title}
              </ButtonLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
