"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// Schermata-titolo. Anche il primo gesto utente che sblocca audio/video.
export function Intro({ onEnter }: { onEnter: () => void }) {
  const [leaving, setLeaving] = useState(false);

  const enter = () => {
    setLeaving(true);
    setTimeout(onEnter, 450);
  };

  return (
    <button
      type="button"
      onClick={enter}
      className={cn(
        "absolute inset-0 z-[60] flex flex-col items-center justify-center bg-bg px-8 text-center transition-opacity duration-500",
        leaving ? "opacity-0" : "opacity-100",
      )}
    >
      <div className="font-mono text-[11px] text-algo uppercase tracking-[0.3em]">
        net art · brera
      </div>

      <h1 className="mt-6 font-extrabold text-3xl text-white uppercase leading-[1.05] tracking-tight">
        Quelli che
        <br />
        <span
          className="glitch animate-[flicker_3.5s_steps(2,end)_infinite] text-algo"
          data-text="(non)"
        >
          (non)
        </span>{" "}
        pensano
      </h1>

      <p className="mt-6 max-w-[30ch] text-muted text-sm leading-relaxed">
        Un feed che scorre da solo. Più scrolli, più le identità si somigliano, finché l'«io»
        sparisce nella massa.
      </p>

      <div className="mt-10 flex flex-col items-center gap-1 text-white/70">
        <span className="text-[13px] uppercase tracking-widest">entra</span>
        <ChevronDown size={20} className="animate-bounce" />
      </div>

      <div className="absolute bottom-6 max-w-[34ch] text-[10px] text-muted leading-relaxed">
        Opera ispirata a «Quelli che non pensano» di Marracash &amp; Coez. Nessun audio originale è
        incluso.
      </div>
    </button>
  );
}
