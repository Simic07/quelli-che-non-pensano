import { House, MessageCircle, Plus, Search, User } from "lucide-react";

// Barra di navigazione decorativa. Il "+" centrale è il rito del creare
// contenuti: l'unica azione che il sistema incoraggia davvero.
export function BottomNav() {
  const items = [
    { icon: <House size={24} />, label: "Home" },
    { icon: <Search size={24} />, label: "Scopri" },
    { icon: null, label: "" },
    { icon: <MessageCircle size={24} />, label: "Inbox" },
    { icon: <User size={24} />, label: "Profilo" },
  ];

  return (
    <div className="pointer-events-auto absolute inset-x-0 bottom-0 z-30 flex items-center justify-around border-white/5 border-t bg-black/60 px-2 pt-2 pb-5 backdrop-blur">
      {items.map((item, i) =>
        item.icon ? (
          <button
            key={item.label}
            type="button"
            className="flex flex-col items-center gap-1 text-[10px] text-white/85"
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: elemento centrale fisso
          <span key={i} className="relative grid h-8 w-12 place-items-center">
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan to-sponsor blur-[2px] opacity-80" />
            <span className="relative grid h-8 w-12 place-items-center rounded-xl bg-white">
              <Plus size={22} strokeWidth={3} className="text-black" />
            </span>
          </span>
        ),
      )}
    </div>
  );
}
