import { cn } from "@/lib/utils";

export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-full border border-gold bg-maroon-gradient shadow-soft"
      >
        <span className="font-display text-2xl leading-none font-bold text-gold-gradient">M</span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-2xl font-bold tracking-tight",
            onDark ? "text-primary-foreground" : "text-primary",
          )}
        >
          Mithra <span className="italic text-gold-gradient">Sweets</span>
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-medium tracking-[0.32em] uppercase",
            onDark ? "text-gold-soft" : "text-gold-deep",
          )}
        >
          &amp; Bakers
        </span>
      </span>
    </span>
  );
}
