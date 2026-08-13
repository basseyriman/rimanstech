import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-32 pb-24 sm:px-8">
      <p className="text-[11px] tracking-[0.28em] uppercase text-gold">Legal</p>
      <h1 className="font-serif mt-4 text-5xl">Terms</h1>
      <div className="prose-atelier mt-10 text-sm leading-7 text-muted">
        <p>
          This website is published by {site.name}. Content, generated imagery,
          and product descriptions are for information. They are not a binding
          offer until we confirm a statement of work in writing.
        </p>
        <p>
          Studio products: the Young AI Explorers book is sold via Amazon.
          AI Quest’s physical edition will be sold via Amazon when listed.
          Digital platforms (Young AI Explorer, Younger AI Explorer, AI Quest
          digital) are offered under access terms we will share when we open
          an account for you.
        </p>
        <p>
          Client work is governed by the agreement we sign with you. Nothing
          on this site grants a licence to our trademarks, imagery, or code.
        </p>
        <p>Contact: {site.email}.</p>
      </div>
    </article>
  );
}
