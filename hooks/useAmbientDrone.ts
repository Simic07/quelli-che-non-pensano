"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Drone ambient sintetizzato runtime con la Web Audio API: nessun file audio,
 * nessun copyright. Due oscillatori bassi leggermente scordati + un LFO che
 * apre/chiude un filtro: un ronzio sordo, "di server". Off di default per
 * rispettare i vincoli di autoplay dei browser.
 */
export function useAmbientDrone() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);

  const build = useCallback(() => {
    const AudioCtx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 320;
    filter.Q.value = 6;
    filter.connect(master);

    const freqs = [55, 55.4, 82.5];
    for (const f of freqs) {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = 0.22;
      osc.connect(g).connect(filter);
      osc.start();
    }

    // LFO lento che modula il taglio del filtro: il drone "respira".
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();

    ctxRef.current = ctx;
    masterRef.current = master;
  }, []);

  const toggle = useCallback(() => {
    if (!ctxRef.current) build();
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;

    if (enabled) {
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
      setEnabled(false);
    } else {
      if (ctx.state === "suspended") void ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.2);
      setEnabled(true);
    }
  }, [enabled, build]);

  useEffect(() => {
    return () => {
      void ctxRef.current?.close();
    };
  }, []);

  return { enabled, toggle };
}
