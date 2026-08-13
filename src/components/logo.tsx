import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label={`${site.name} home`}
    >
      <span className="relative h-9 w-9 overflow-hidden rounded-sm border border-line">
        <Image
          src="/images/brand-mark.png"
          alt=""
          fill
          sizes="36px"
          className="object-cover"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[11px] font-medium tracking-[0.28em] text-fg">
          RIMANSTECH
        </span>
        <span className="mt-1 text-[9px] tracking-[0.38em] text-muted">
          INDUSTRIES
        </span>
      </span>
    </Link>
  );
}
