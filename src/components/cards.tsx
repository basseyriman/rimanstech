import Image from "next/image";
import Link from "next/link";
import type { Product, Service } from "@/lib/site";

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
        <span className="mt-6 text-[10px] tracking-[0.2em] uppercase text-fg/70 group-hover:text-gold">
          View the service →
        </span>
      </div>
    </Link>
  );
}

export function ProductCard({
  product,
  featured,
}: {
  product: Product;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group flex flex-col overflow-hidden rounded-sm border border-line bg-bg-elev transition-colors hover:border-gold ${
        featured ? "md:col-span-2 md:grid md:grid-cols-2" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          featured ? "aspect-[16/10] md:aspect-auto md:min-h-[320px]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes={featured ? "(max-width: 768px) 100vw, 70vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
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
    <div className="mx-auto max-w-3xl px-5 pt-32 pb-12 text-center sm:px-8">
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
