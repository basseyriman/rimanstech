import type { Metadata } from "next";
import { ServiceCard, PageIntro } from "@/components/cards";
import { ButtonLink } from "@/components/button-link";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product Engineering",
  description:
    "RimansTech product engineering — AI product development, software platforms, and AI integration for founders and organisations.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        kicker="Product engineering"
        title="We turn ambitious ideas into intelligent digital products."
        text="Three practices. From concept and product architecture to AI integration, software engineering and production deployment. This is how founders and organisations work with RimansTech."
      />
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="rounded-sm border border-line bg-bg-elev p-8 sm:p-10">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            The rest of the company
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Products and research are what RimansTech exists to build: VoiceDress,
            Young AI Explorers, AI Quest, and AlzDetect.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <ButtonLink href="/products">Products</ButtonLink>
            <ButtonLink href="/research" variant="outline">
              Research
            </ButtonLink>
            <ButtonLink href="/work" variant="outline">
              Selected work
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
