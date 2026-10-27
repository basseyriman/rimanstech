import Image from "next/image";
import Link from "next/link";
import {
  eventPageHref,
  isExternalHref,
  productCardHref,
  type Product,
  type Service,
  type StudioEvent,
} from "@/lib/site";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col overflow-hidden rounded-sm border border-line bg-bg-elev transition-colors hover:border-gold"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
          {service.kicker}
        </p>
        <h3 className="font-serif mt-3 text-2xl text-fg">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{service.summary}</p>
        <ul className="mt-4 space-y-1.5">
          {service.includes.map((item) => (
            <li
              key={item}
              className="text-[11px] leading-5 tracking-[0.04em] text-muted/90"
            >
              {item}
            </li>
          ))}
        </ul>
        <span className="mt-6 text-[10px] tracking-[0.2em] uppercase text-fg/70 group-hover:text-gold">
          View this practice →
        </span>
      </div>
    </Link>
  );
}

export function ProductCard({
  product,
  featured,
  large,
}: {
  product: Product;
  featured?: boolean;
  large?: boolean;
}) {
  const image = product.cardImage ?? product.image;
  const imageAlt = product.cardImageAlt ?? product.imageAlt;
  const href = productCardHref(product);
  const external = isExternalHref(href);
  const className = `group flex flex-col overflow-hidden rounded-sm border border-line bg-bg-elev transition-colors hover:border-gold ${
    featured ? "md:col-span-2 md:grid md:grid-cols-2" : ""
  }`;

  const body = (
    <>
      <div
        className={`relative overflow-hidden bg-bg-elev ${
          featured
            ? "aspect-[16/10] md:aspect-auto md:min-h-[320px]"
            : large
              ? "aspect-[16/10]"
              : "aspect-[4/3]"
        }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes={
            featured || large
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-center p-6 md:p-8">
        <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
          {product.kicker}
        </p>
        <h3 className="font-serif mt-3 text-3xl text-fg">{product.title}</h3>
        {product.ages ? (
          <p className="mt-2 text-[11px] tracking-[0.16em] uppercase text-muted">
            {product.ages}
          </p>
        ) : null}
        <p className="mt-3 text-sm leading-6 text-muted">{product.summary}</p>
        <span className="mt-6 text-[10px] tracking-[0.2em] uppercase text-fg/70 group-hover:text-gold">
          {product.statusLabel} →
        </span>
      </div>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {body}
        <span className="sr-only">Opens in a new tab</span>
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {body}
    </Link>
  );
}

export function EventCard({
  event,
  large,
}: {
  event: StudioEvent;
  large?: boolean;
}) {
  return (
    <Link
      href={eventPageHref(event)}
      className="group flex flex-col overflow-hidden rounded-sm border border-line bg-bg-elev transition-colors hover:border-gold"
    >
      <div
        className={`relative overflow-hidden bg-bg-elev ${
          large ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={event.image}
          alt={event.imageAlt}
          fill
          sizes={large ? "(max-width: 768px) 100vw, 80vw" : "(max-width: 768px) 100vw, 50vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
          {event.kicker}
        </p>
        <h2 className="font-serif mt-3 text-3xl">{event.title}</h2>
        <p className="mt-3 text-[11px] tracking-[0.16em] uppercase text-fg/70">
          {event.dateLabel} · {event.timeLabel}
        </p>
        <p className="mt-4 text-sm leading-7 text-muted">{event.summary}</p>
        <span className="mt-6 text-[10px] tracking-[0.2em] uppercase text-fg/70 group-hover:text-gold">
          Event details →
        </span>
      </div>
    </Link>
  );
}

export function PageIntro({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: string;
  text: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-40 pb-12 text-center sm:px-8">
      <p className="animate-fade-up text-[11px] tracking-[0.28em] uppercase text-gold">
        {kicker}
      </p>
      <h1 className="font-serif animate-fade-up delay-1 mt-4 text-4xl leading-tight text-fg sm:text-6xl">
        {title}
      </h1>
      <p className="animate-fade-up delay-2 mx-auto mt-6 max-w-2xl text-base leading-8 text-muted">
        {text}
      </p>
    </div>
  );
}
