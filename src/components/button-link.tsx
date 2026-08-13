import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "gold" | "outline" | "ghost";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-[#1c1915] hover:bg-gold-bright",
  outline:
    "border border-line-strong bg-transparent text-fg hover:border-gold hover:text-gold",
  ghost: "text-fg hover:text-gold",
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase transition-colors",
    variants[variant],
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
