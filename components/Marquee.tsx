import { cn } from "@/lib/cn";

// Banda di testo che scorre all'infinito: il "linguaggio ripetuto".
// Duplica il contenuto due volte per un loop continuo (-50% di traslazione).

export function Marquee({
  text,
  className,
  reverse = false,
  slow = false,
  repeat = 8,
}: {
  text: string;
  className?: string;
  reverse?: boolean;
  slow?: boolean;
  repeat?: number;
}) {
  const chunk = Array.from({ length: repeat }, () => text).join("  ·  ");
  return (
    <div
      className={cn("flex w-max whitespace-nowrap will-change-transform", className)}
      style={{
        animationName: "marquee",
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
        animationDuration: slow ? "40s" : "18s",
        animationDirection: reverse ? "reverse" : "normal",
      }}
    >
      <span className="px-3">{chunk}</span>
      <span className="px-3" aria-hidden>
        {chunk}
      </span>
    </div>
  );
}
