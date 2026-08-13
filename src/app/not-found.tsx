import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="text-[11px] tracking-[0.28em] uppercase text-gold">404</p>
      <h1 className="font-serif mt-4 text-5xl">This room is empty.</h1>
      <p className="mt-4 text-sm text-muted">
        The page you asked for is not in the atelier. Return home, or write to
        us.
      </p>
      <div className="mt-8 flex gap-4">
        <ButtonLink href="/">Home</ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Contact
        </ButtonLink>
      </div>
    </div>
  );
}
