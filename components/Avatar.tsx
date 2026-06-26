import { cn } from "@/lib/cn";

// Avatar generativo, senza foto: un gradiente derivato dall'handle.
// Per i post "massa"/"void" tutti gli avatar diventano identici (seed fisso),
// a rappresentare l'identità che converge e si annulla.

function seedFromString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function Avatar({
  handle,
  uniform = false,
  size = 44,
  className,
  ring = true,
}: {
  handle: string;
  uniform?: boolean;
  size?: number;
  className?: string;
  ring?: boolean;
}) {
  const seed = uniform ? 7 : seedFromString(handle);
  const hue = seed % 360;
  const hue2 = (hue + 48) % 360;
  const letter = uniform ? "?" : handle.replace(/[@.]/g, "").charAt(0).toUpperCase();

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        ring && "ring-2 ring-white/80",
        className,
      )}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, hsl(${hue} 70% 45%), hsl(${hue2} 75% 35%))`,
      }}
    >
      <span className="font-mono font-bold text-white/95" style={{ fontSize: size * 0.42 }}>
        {letter}
      </span>
    </span>
  );
}
