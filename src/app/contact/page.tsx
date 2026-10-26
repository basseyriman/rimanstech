import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with RimansTech Industries — products, research, schools, and selected product engineering.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative min-h-[48vh] overflow-hidden">
        <Image
          src="/images/contact-atelier.png"
          alt="A quiet table by a dusk window, ready for a conversation"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto flex min-h-[48vh] max-w-7xl flex-col justify-end px-5 pb-12 pt-32 sm:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#d4af77]">
            Contact
          </p>
          <h1 className="font-serif mt-4 text-5xl text-[#f3eee6] sm:text-6xl">
            Have an idea? Let&apos;s build it.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm leading-7 text-muted">
            Tell us what should exist. A product, an MVP, a model, a platform,
            an automation, a classroom edition, the AI Quest physical deck — we
            read everything that arrives.
          </p>
          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="text-[11px] tracking-[0.22em] uppercase text-gold">
                Email
              </dt>
              <dd className="mt-2">
                <a href={`mailto:${site.email}`} className="hover:text-gold">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.22em] uppercase text-gold">
                Studio
              </dt>
              <dd className="mt-2 text-muted">{site.location}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.22em] uppercase text-gold">
                Founder
              </dt>
              <dd className="mt-2 text-muted">{site.founder}</dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-7">
          <Suspense
            fallback={
              <div className="h-80 rounded-sm border border-line bg-bg-elev" />
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
