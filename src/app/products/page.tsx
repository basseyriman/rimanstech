import type { Metadata } from "next";
import { PageIntro, ProductCard } from "@/components/cards";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Products by RimansTech: AlzDetect, Pointly, VoiceDress, Young AI Explorers as a book and a live platform, and AI Quest in two editions.",
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        kicker="Products by RimansTech"
        title="Things you can hold, play, and use."
        text="AlzDetect is a live research platform for explainable MRI analysis. Pointly is a live browser guide at gopointly.com. VoiceDress is live. Young AI Explorers is a book on Amazon and a live learning platform. AI Quest is a live digital game and a 240-card Engineer Edition, ready and available."
      />
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} large />
          ))}
        </div>
      </section>
    </>
  );
}
