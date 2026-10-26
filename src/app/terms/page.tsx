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
          Studio products: VoiceDress is a live AI styling product at
          voicedress.com. AlzDetect is a live research platform for MRI
          analysis at alzdetect.live — not a certified medical device and not
          a diagnostic product; use of that platform is governed by its own
          terms. Young AI Explorers is a physical book sold via Amazon
          and a global learning platform for children (Young AI Explorer).
          AI Quest exists as physical playing cards (Engineer Edition, available)
          and as a digital edition at aiquestgame.com. Use of the digital
          edition is governed by the terms on that site.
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
