"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// "Per Te" è sempre forzato: scegliere "Seguiti" non porta da nessuna parte.
// L'algoritmo decide cosa vedi.
export function TopTabs() {
  const [nudge, setNudge] = useState(false);

  return (
    <div className="pointer-events-auto absolute inset-x-0 top-0 z-30 flex items-center justify-center pt-3">
      <div className="flex items-center gap-5 text-[15px] font-semibold">
        <button
          type="button"
          onClick={() => {
            setNudge(true);
            setTimeout(() => setNudge(false), 400);
          }}
          className={cn("text-white/55 transition", nudge && "animate-[flicker_0.4s_steps(2,end)]")}
        >
          Seguiti
        </button>
        <span className="relative text-white">
          Per Te
          <span className="absolute -bottom-1.5 left-1/2 h-0.5 w-7 -translate-x-1/2 rounded-full bg-white" />
        </span>
      </div>
      <Search size={22} className="absolute right-4 text-white" />
    </div>
  );
}
