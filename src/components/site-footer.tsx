import Image from "next/image";
import Link from "next/link";
import { CookiePreferencesButton } from "@/components/cookie-consent";
import { Logo } from "@/components/logo";
import { companyPillars, productPageHref, products, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg-elev">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
            {site.line} A product-led AI and technology company: we research,
            build and commercialise intelligent digital products.
          </p>
          <p className="mt-6 text-[11px] tracking-[0.22em] uppercase text-gold">
            {site.location}
          </p>
        </div>
        <div className="md:col-span-2">
          <p className="text-[11px] tracking-[0.22em] uppercase text-muted">
            Company
          </p>
          <ul className="mt-4 space-y-3">
            {companyPillars.map((p) => (
              <li key={p.id}>
                <Link
                  href={p.href}
                  className="text-sm text-fg/80 transition-colors hover:text-gold"
                >
                  {p.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/work"
                className="text-sm text-fg/80 transition-colors hover:text-gold"
              >
                Selected work
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] tracking-[0.22em] uppercase text-muted">
            Products
          </p>
          <ul className="mt-4 space-y-3">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  href={productPageHref(p)}
                  className="text-sm text-fg/80 transition-colors hover:text-gold"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] tracking-[0.22em] uppercase text-muted">
            Studio
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/research" className="hover:text-gold">
                Research
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold">
                Product engineering
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-gold">
                Events
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gold">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold">
                Start a project
              </Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-gold">
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                LinkedIn
              </a>
            </li>
          </ul>
          <div className="relative mt-8 h-24 w-full overflow-hidden rounded-sm border border-line">
            <Image
              src="/images/brand-mark.png"
              alt=""
              fill
              sizes="240px"
              className="object-cover opacity-80"
            />
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-[11px] tracking-[0.16em] uppercase text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold">
              Privacy
            </Link>
            <CookiePreferencesButton />
            <Link href="/terms" className="hover:text-gold">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
