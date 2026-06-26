import { Marquee } from "@/components/Marquee";
import { cn } from "@/lib/cn";
import type { Post, PostKind } from "@/lib/posts";

// Sfondo generativo per ogni post quando non c'è un video.
// Il gradiente e il colore della tipografia ripetuta dipendono dal "kind",
// così il feed cambia tono fino a spegnersi nei post finali (mass/void).

const GRADIENTS: Record<PostKind, string> = {
  self: "radial-gradient(120% 90% at 30% 20%, #2a2350 0%, #0b0b14 60%)",
  opinion: "radial-gradient(120% 90% at 70% 30%, #163a2e 0%, #07120d 60%)",
  algo: "radial-gradient(130% 100% at 50% 0%, #1c2a07 0%, #060a02 55%)",
  sponsor: "radial-gradient(120% 90% at 50% 30%, #4a0b3f 0%, #14040f 60%)",
  surveillance: "radial-gradient(120% 90% at 50% 40%, #3a0c0c 0%, #0c0303 60%)",
  mass: "radial-gradient(120% 90% at 50% 50%, #1c1c20 0%, #0a0a0c 60%)",
  void: "radial-gradient(120% 120% at 50% 50%, #0a0a0c 0%, #000 70%)",
};

const LOOP_COLOR: Record<PostKind, string> = {
  self: "text-white/[0.07]",
  opinion: "text-algo/[0.10]",
  algo: "text-algo/[0.14]",
  sponsor: "text-sponsor/[0.16]",
  surveillance: "text-red-500/[0.14]",
  mass: "text-white/[0.06]",
  void: "text-white/[0.04]",
};

export function PostBackground({ post, isActive }: { post: Post; isActive: boolean }) {
  const rows = post.kind === "void" ? 10 : 7;

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: GRADIENTS[post.kind] }}>
      {/* Tipografia ripetuta a tutta altezza */}
      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-around font-mono font-extrabold uppercase tracking-tighter",
          LOOP_COLOR[post.kind],
        )}
        style={{ fontSize: "clamp(2.5rem, 12vw, 5rem)" }}
        aria-hidden
      >
        {Array.from({ length: rows }, (_, i) => (
          <Marquee
            // biome-ignore lint/suspicious/noArrayIndexKey: righe statiche puramente decorative
            key={i}
            text={post.loopWord}
            reverse={i % 2 === 1}
            slow={i % 3 === 0}
            className={isActive ? undefined : "[animation-play-state:paused]"}
          />
        ))}
      </div>

      {/* Griglia algoritmica per i post "algo"/"surveillance" */}
      {(post.kind === "algo" || post.kind === "surveillance") && (
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          aria-hidden
        />
      )}

      {/* Leggibilità: vignettatura alto/basso */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50" />
    </div>
  );
}
