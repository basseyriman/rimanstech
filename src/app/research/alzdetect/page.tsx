import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { alzdetect, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "AlzDetect",
  description:
    "AlzDetect is a RimansTech research platform for explainable MRI analysis with Vision Transformers. Live at alzdetect.live. Not a certified medical device.",
};

export default function AlzDetectPage() {
  return (
    <>
      <section className="border-b border-line bg-bg">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-24">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
              Research · RimansTech Labs
            </p>
            <h1 className="font-serif mt-4 text-5xl leading-tight sm:text-7xl">
              AlzDetect
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
              A live research platform for Alzheimer’s-related MRI analysis:
              Vision Transformers, explainable attention maps, and a system you
              can inspect.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={alzdetect.liveUrl} external>
                Open alzdetect.live
              </ButtonLink>
              <ButtonLink href="/products/alzdetect" variant="outline">
                Product page
              </ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-xl overflow-hidden bg-bg">
            <Image
              src="/images/alzdetect-device-well.png"
              alt="AlzDetect on a tablet — MRI slice beside a neural attention map"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
          The pipeline
        </p>
        <h2 className="font-serif mt-3 max-w-3xl text-4xl leading-tight sm:text-5xl">
          From a scan to a map of what the model used.
        </h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {alzdetect.pipeline.map((step) => (
            <li key={step.n} className="border border-line bg-bg-elev p-8">
              <p className="font-serif text-2xl text-gold">{step.n}</p>
              <h3 className="font-serif mt-4 text-2xl">{step.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm leading-7 text-muted">
          Four-stage classification: {alzdetect.stages.join(" · ")}.
        </p>
      </section>

      <section className="border-y border-line bg-bg-elev">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
              What it is
            </p>
            <ul className="mt-6 space-y-4">
              {alzdetect.is.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-fg/85">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
              What it is not
            </p>
            <ul className="mt-6 space-y-4">
              {alzdetect.isNot.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-fg/85">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <div className="prose-atelier text-base leading-8 text-muted">
          <p>
            AlzDetect is the research line that connects a question in
            explainable medical imaging to a working system: data, training,
            evaluation, attention maps, an API, and a frontend. Experimental
            evaluation is documented on the live platform. We do not repeat
            those figures here as clinical claims.
          </p>
          <p>
            If you need medical advice, speak with a clinician. If you want to
            discuss the research, write to {site.email}.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href={alzdetect.liveUrl} external>
            Inspect the live system
          </ButtonLink>
          <ButtonLink href="/contact?intent=research" variant="outline">
            Discuss research
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
