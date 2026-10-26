import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { PageIntro } from "@/components/cards";
import { researchItems, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research",
  description:
    "RimansTech Labs: applied AI, explainable models, healthcare imaging research, and AI education — from experiment toward a working system.",
};

export default function ResearchPage() {
  return (
    <>
      <PageIntro
        kicker="RimansTech Labs"
        title="Research that has to become a system."
        text="Applied AI, computer vision and explainable models. AlzDetect is the clearest line: a live research platform at alzdetect.live — not a clinic, and not a slide."
      />

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="grid gap-8">
          {researchItems.map((item) => {
            const inner = (
              <>
                <div
                  className={`relative aspect-[16/9] overflow-hidden md:aspect-auto md:min-h-[280px] ${
                    item.shot === "object" ? "bg-bg" : ""
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={
                      item.shot === "object" ? "object-contain p-6" : "object-cover"
                    }
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-10">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
                    {item.kicker}
                  </p>
                  <h2 className="font-serif mt-3 text-3xl sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {item.summary}
                  </p>
                  {item.caution ? (
                    <p className="mt-4 text-xs leading-5 text-muted/80">
                      {item.caution}
                    </p>
                  ) : null}
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.themes.map((theme) => (
                      <li
                        key={theme}
                        className="border border-line px-3 py-1 text-[10px] tracking-[0.16em] uppercase text-muted"
                      >
                        {theme}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            );

            if (item.href) {
              return (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="grid overflow-hidden rounded-sm border border-line bg-bg-elev transition-colors hover:border-gold md:grid-cols-2"
                >
                  {inner}
                </Link>
              );
            }

            return (
              <article
                key={item.slug}
                className="grid overflow-hidden rounded-sm border border-line bg-bg-elev md:grid-cols-2"
              >
                {inner}
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line bg-bg-elev">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            How we treat research
          </p>
          <h2 className="font-serif mt-3 text-3xl sm:text-4xl">
            Honest about what a model can and cannot do.
          </h2>
          <div className="prose-atelier mt-8 text-base leading-8 text-muted">
            <p>
              RimansTech Labs is where experimental technology lives: applied
              machine learning, explainable AI, healthcare imaging, and the
              education products that grew from the same questions. We do not
              list papers we have not published, users we have not measured, or
              clinical claims we do not hold.
            </p>
            <p>
              AlzDetect is valuable because it connects a research question to a
              trained model, an evaluation, explainability, and a deployed
              platform you can open. That is the standard. If you want to
              discuss a research collaboration, a dataset, or a prototype, write
              to {site.email}.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/contact?intent=research">
              Discuss research
            </ButtonLink>
            <ButtonLink href="/products" variant="outline">
              Products
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
