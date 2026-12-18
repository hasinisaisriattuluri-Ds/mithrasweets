import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  onDark?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, onDark = false, className }: Props) {
  return (
    <div className={cn("reveal mx-auto max-w-2xl text-center", className)}>
      <p
        className={cn(
          "text-xs font-semibold tracking-[0.3em] uppercase",
          onDark ? "text-gold-soft" : "text-gold-deep",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 text-4xl font-semibold text-balance sm:text-5xl",
          onDark ? "text-primary-foreground" : "text-primary",
        )}
      >
        {title}
      </h2>
      <div aria-hidden="true" className="mx-auto mt-5 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-gold" />
        <span className="size-2 rotate-45 bg-gold" />
        <span className="h-px w-12 bg-gold" />
      </div>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-pretty sm:text-lg",
            onDark ? "text-primary-foreground/80" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
