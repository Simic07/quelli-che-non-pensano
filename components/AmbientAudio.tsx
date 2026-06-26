"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useAmbientDrone } from "@/hooks/useAmbientDrone";
import { cn } from "@/lib/cn";

// Toggle del drone ambient (Web Audio API). Off di default.
export function AmbientAudio() {
  const { enabled, toggle } = useAmbientDrone();

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "pointer-events-auto absolute top-3 left-3 z-30 flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1.5 text-[11px] backdrop-blur transition",
        enabled ? "text-algo" : "text-white/70",
      )}
    >
      {enabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
      <span className="font-mono uppercase tracking-wide">drone</span>
    </button>
  );
}
