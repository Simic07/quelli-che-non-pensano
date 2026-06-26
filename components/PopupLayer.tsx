"use client";

import { Bell, Check, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { cn } from "@/lib/cn";
import type { PopupId } from "@/lib/popups";

function Shell({
  children,
  accent = "algo",
  onClose,
}: {
  children: React.ReactNode;
  accent?: "algo" | "sponsor" | "cyan";
  onClose: () => void;
}) {
  const ring =
    accent === "sponsor" ? "ring-sponsor/40" : accent === "cyan" ? "ring-cyan/40" : "ring-algo/40";
  return (
    <div className="absolute inset-0 z-50 grid place-items-center p-6">
      <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" onClick={onClose} />
      <div
        className={cn(
          "relative w-full max-w-[330px] animate-[pop_0.32s_cubic-bezier(0.16,1,0.3,1)_both] overflow-hidden rounded-2xl bg-surface p-5 ring-1",
          ring,
        )}
      >
        {children}
      </div>
    </div>
  );
}

function Consent({ onClose }: { onClose: () => void }) {
  return (
    <Shell accent="algo" onClose={onClose}>
      <Sparkles className="mb-3 text-algo" size={26} />
      <h2 className="font-bold text-lg text-white leading-tight">
        Acconsenti a pensare ciò che pensano tutti?
      </h2>
      <p className="mt-2 text-muted text-sm">
        Per continuare a scrollare accetta i nostri pensieri. Le tue opinioni verranno aggiornate
        automaticamente in base alle tendenze.
      </p>
      <div className="mt-5 flex flex-col gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-algo py-2.5 font-semibold text-black"
        >
          Accetta tutto
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-white/10 py-2.5 font-semibold text-white"
        >
          Accetta tutto
        </button>
      </div>
    </Shell>
  );
}

function Ad({ onClose }: { onClose: () => void }) {
  return (
    <Shell accent="sponsor" onClose={onClose}>
      <span className="inline-block rounded bg-sponsor/20 px-2 py-0.5 font-semibold text-[11px] text-sponsor uppercase tracking-wide">
        Sponsorizzato
      </span>
      <h2 className="mt-3 font-bold text-lg text-white leading-tight">Non sai cosa comprare?</h2>
      <p className="mt-2 text-muted text-sm">
        Abbiamo preparato uno spot ad hoc, solo per te. Sappiamo già di cosa hai bisogno prima che
        tu lo sappia.
      </p>
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-gradient-to-br from-sponsor/30 to-cyan/20 p-3">
        <div className="grid h-14 w-14 place-items-center rounded-lg bg-white/10 font-bold text-2xl text-white">
          TU
        </div>
        <div className="text-sm">
          <div className="font-semibold text-white">La versione migliore di te™</div>
          <div className="text-muted text-xs line-through">€ 49,90</div>
          <div className="font-bold text-sponsor">gratis · paghi con i dati</div>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="mt-4 w-full rounded-full bg-sponsor py-2.5 font-semibold text-white"
      >
        Lo voglio
      </button>
      <button
        type="button"
        onClick={onClose}
        className="mt-2 w-full text-center text-[12px] text-muted"
      >
        no grazie (riceverai comunque lo spot)
      </button>
    </Shell>
  );
}

function Suggestion({ onClose }: { onClose: () => void }) {
  const full = "io penso che siamo liberi";
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(id);
    }, 55);
    return () => clearInterval(id);
  }, []);

  return (
    <Shell accent="cyan" onClose={onClose}>
      <div className="mb-2 font-mono text-[11px] text-cyan uppercase tracking-widest">
        Pensiero suggerito
      </div>
      <div className="rounded-xl border border-cyan/30 bg-black/40 p-4 font-mono text-[15px] text-white">
        {typed}
        <span className="ml-0.5 inline-block h-4 w-2 animate-[flicker_1s_steps(2,end)_infinite] bg-cyan align-middle" />
      </div>
      <p className="mt-3 text-muted text-sm">
        Premi per pensarlo. È più veloce che pensarci da soli.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="mt-4 w-full rounded-full bg-cyan py-2.5 font-semibold text-black"
      >
        Usa questo pensiero
      </button>
    </Shell>
  );
}

function People({ onClose }: { onClose: () => void }) {
  return (
    <Shell accent="algo" onClose={onClose}>
      <h2 className="font-bold text-lg text-white leading-tight">
        Persone a cui vorresti somigliare
      </h2>
      <p className="mt-1 text-muted text-sm">Suggeriti per te. Sono già tutti uguali.</p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {Array.from({ length: 6 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: griglia statica di avatar identici
          <div key={i} className="flex flex-col items-center gap-1">
            <Avatar handle="@quelli" uniform size={56} ring={false} />
            <span className="text-[11px] text-muted">@quelli</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onClose}
        className="mt-5 w-full rounded-full bg-algo py-2.5 font-semibold text-black"
      >
        Segui tutti
      </button>
    </Shell>
  );
}

function Data({ onClose }: { onClose: () => void }) {
  const [bump, setBump] = useState(false);
  return (
    <Shell accent="cyan" onClose={onClose}>
      <h2 className="font-bold text-lg text-white leading-tight">
        Per offrirti un'esperienza migliore
      </h2>
      <p className="mt-2 text-muted text-sm">
        Tocca i tuoi dati sensibili per lasciarti guidare al voto. Non puoi disattivarlo: è per il
        tuo bene.
      </p>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-black/40 p-3">
        <span className="text-sm text-white">Condividi tutto</span>
        <button
          type="button"
          onClick={() => {
            setBump(true);
            setTimeout(() => setBump(false), 300);
          }}
          className={cn(
            "relative h-6 w-11 rounded-full bg-algo transition",
            bump && "ring-2 ring-algo",
          )}
        >
          <span className="absolute top-0.5 right-0.5 h-5 w-5 rounded-full bg-white" />
        </button>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="mt-5 w-full rounded-full bg-cyan py-2.5 font-semibold text-black"
      >
        Continua
      </button>
    </Shell>
  );
}

function Notification({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const id = setTimeout(onClose, 4200);
    return () => clearTimeout(id);
  }, [onClose]);

  return (
    <div className="absolute inset-x-0 top-14 z-50 flex justify-center px-4">
      <div className="flex w-full max-w-[330px] animate-[rise_0.4s_cubic-bezier(0.16,1,0.3,1)_both] items-center gap-3 rounded-xl bg-surface/95 p-3 ring-1 ring-white/10 backdrop-blur">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-algo/20 text-algo">
          <Bell size={18} />
        </span>
        <div className="flex-1 text-sm text-white">
          <span className="font-semibold">13 persone</span> hanno pensato come te.
        </div>
        <span className="text-algo">
          <Check size={18} />
        </span>
        <button type="button" onClick={onClose} className="text-muted">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

export function PopupLayer({ id, onClose }: { id: PopupId | null; onClose: () => void }) {
  if (!id) return null;
  switch (id) {
    case "consent":
      return <Consent onClose={onClose} />;
    case "ad":
      return <Ad onClose={onClose} />;
    case "suggestion":
      return <Suggestion onClose={onClose} />;
    case "people":
      return <People onClose={onClose} />;
    case "data":
      return <Data onClose={onClose} />;
    case "notification":
      return <Notification onClose={onClose} />;
    default:
      return null;
  }
}
