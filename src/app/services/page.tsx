import type { Metadata } from "next";
import { ServiceCard, PageIntro } from "@/components/cards";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software development, AI integration, intelligent workflows, machine learning, MVP prototyping, and AI strategy from RimansTech Industries.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        kicker="Services"
        title="What the atelier will make for you."
        text="Six practices, one standard. Whether you need a platform, a model, a prototype you can hold, or a strategy your board can stand behind — we work as if our name will be on it."
      />
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
    </>
  );
}
