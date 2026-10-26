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
          This site uses essential hosting logs and a preference stored in your
          browser (localStorage) so we remember whether you accepted or declined
          optional analytics. We do not set traditional advertising cookies.
          The atelier assistant keeps the current conversation in this browser
          session. Product purchases of physical goods (the Young AI Explorers
          book) are completed on Amazon and are governed by Amazon’s privacy
          policy. AlzDetect at alzdetect.live is a separate research platform;
          this site does not collect scans, symptoms, or other personal medical
          information.
        </p>
        <p>
          You can change your mind by clearing site data for rimanstech.com in
          your browser. Optional analytics are not loaded unless you press
          Accept on the banner.
        </p>
        <p>Questions: {site.email}.</p>
      </div>
    </article>
  );
}
