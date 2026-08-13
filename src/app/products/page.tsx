import type { Metadata } from "next";
import { PageIntro, ProductCard } from "@/components/cards";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "AI Quest, Young AI Explorers on Amazon, the Young AI Explorer platform for ages 9–14, and Younger AI Explorer — products from RimansTech Industries.",
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        kicker="Studio products"
        title="Things you can buy, play, and learn from."
        text="Yes — our products live here. A services house that also ships a card game, a book, and a learning world is showing you the standard it holds itself to. Physical editions go through Amazon. Platforms open from this atelier."
      />
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <ProductCard product={products[0]} featured />
          {products.slice(1).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
