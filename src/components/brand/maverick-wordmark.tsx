import Link from "next/link";
import { cn } from "@/lib/utils";

/** Brand lockup from Maverick social creatives: cyan MAVERICK + white PAINTERS. */
export function MaverickWordmark({
  href = "/",
  className,
  size = "md",
  showPainters = true,
}: {
  href?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  showPainters?: boolean;
}) {
  const sizeClass =
    size === "lg"
      ? "text-3xl sm:text-4xl"
      : size === "sm"
        ? "text-lg"
        : "text-2xl";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-baseline gap-1.5 font-extrabold uppercase tracking-tight leading-none",
        sizeClass,
        className,
      )}
    >
      <span className="text-secondary">Maverick</span>
      {showPainters ? <span className="text-white">Painters</span> : null}
    </Link>
  );
}
