import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-32 pb-24 sm:px-8">
      <p className="text-[11px] tracking-[0.28em] uppercase text-gold">Legal</p>
      <h1 className="font-serif mt-4 text-5xl">Privacy</h1>
      <div className="prose-atelier mt-10 text-sm leading-7 text-muted">
        <p>
          {site.name} (“we”) collects only what we need to answer a brief and
          to operate this website. When you write through the contact form we
          receive your name, email, organisation if given, the subject of your
          enquiry, and your message.
        </p>
        <p>
          We do not sell personal data. We do not use it to train public
          models. Enquiries are read by the atelier in order to reply. If a
          database is connected, submissions are stored so we can follow up;
          you may ask us to delete your enquiry at {site.email}.
        </p>
        <p>
          This site may use essential hosting logs. Product purchases of
          physical goods (the Young AI Explorers book, and AI Quest when listed)
          are completed on Amazon and are governed by Amazon’s privacy policy.
        </p>
        <p>Questions: {site.email}.</p>
      </div>
    </article>
  );
}
