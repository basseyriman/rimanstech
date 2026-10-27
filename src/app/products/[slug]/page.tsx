import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { getProduct, productPageHref, products } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.title,
    description: product.summary,
    openGraph: { images: [product.image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const others = products.filter((p) => p.slug !== product.slug);
  const isObject = product.shot === "object";

  const actions = (
    <div className={`${isObject ? "mt-10" : "mt-8"} flex flex-wrap gap-4`}>
      <ButtonLink
        href={product.ctaHref}
        external={product.ctaHref.startsWith("http")}
      >
        {product.ctaLabel}
      </ButtonLink>
      {product.secondaryHref && product.secondaryLabel ? (
        <ButtonLink
          href={product.secondaryHref}
          variant="outline"
          className={
            isObject
              ? undefined
              : "border-[#f3eee6]/25 text-[#f3eee6] hover:border-[#d4af77] hover:text-[#d4af77]"
          }
          external={product.secondaryHref.startsWith("http")}
        >
          {product.secondaryLabel}
        </ButtonLink>
      ) : null}
    </div>
  );

  return (
    <>
      {isObject ? (
        <>
          <section className="border-b border-line bg-bg-elev pt-20">
            <div className="relative aspect-[16/10] min-h-[320px] w-full overflow-hidden bg-bg-elev md:min-h-[560px]">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </section>
          <section className="mx-auto max-w-7xl px-5 pt-14 pb-4 sm:px-8">
            <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
              {product.kicker}
            </p>
            <h1 className="font-serif mt-4 max-w-4xl text-5xl leading-tight sm:text-7xl">
              {product.title}
            </h1>
            <p className="mt-4 text-[11px] tracking-[0.2em] uppercase text-muted">
              {product.statusLabel}
              {product.ages ? ` · ${product.ages}` : ""}
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              {product.lede}
            </p>
            {actions}
          </section>
        </>
      ) : (
        <section className="relative min-h-[72vh] overflow-hidden">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
          <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#d4af77]">
              {product.kicker}
            </p>
            <h1 className="font-serif mt-4 max-w-4xl text-5xl leading-tight text-[#f3eee6] sm:text-7xl">
              {product.title}
            </h1>
            <p className="mt-4 text-[11px] tracking-[0.2em] uppercase text-[#f3eee6]/70">
              {product.statusLabel}
              {product.ages ? ` · ${product.ages}` : ""}
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#f3eee6]/75">
              {product.lede}
            </p>
            {actions}
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-12">
        <article className="prose-atelier lg:col-span-7">
          {product.body.map((p) => (
            <p key={p.slice(0, 24)} className="text-base leading-8 text-muted">
              {p}
            </p>
          ))}
        </article>
        <aside className="lg:col-span-5">
          <div className="rounded-sm border border-line bg-bg-elev p-7">
            <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
              {product.editions ? "Two editions" : "In the box"}
            </p>
            {product.editions ? (
              <ul className="mt-5 space-y-5">
                {product.editions.map((edition) => (
                  <li key={edition.name}>
                    <p className="text-sm text-fg">{edition.name}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      {edition.detail}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-5 space-y-3 text-sm leading-6 text-fg/85">
                {product.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <p className="text-[11px] tracking-[0.22em] uppercase text-muted">
            More from the studio
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((p) => (
              <ButtonLink
                key={p.slug}
                href={productPageHref(p)}
                variant="outline"
                className="justify-start rounded-sm px-5 py-4 tracking-[0.08em] normal-case"
              >
                {p.title}
              </ButtonLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
