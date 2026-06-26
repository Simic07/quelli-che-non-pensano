// Commenti omologati: opinioni "formattate", molte identiche o copia-incollate.
// La libertà di espressione è simulata — tutti dicono la stessa cosa.

export type Comment = {
  id: string;
  handle: string;
  text: string;
  likes: string;
  /** Spunta "verificato" ironica: il pensiero approvato dall'algoritmo. */
  verified?: boolean;
  /** Commento fissato in alto, ripetibile solo verbatim. */
  pinned?: boolean;
};

// Commento suggerito che l'utente può solo inviare così com'è.
export const SUGGESTED_COMMENT = "io penso che siamo liberi 💭";

// Pool ripetitivo: la maggior parte dei commenti coincide.
export const COMMENTS: Comment[] = [
  {
    id: "c0",
    handle: "@quelli",
    text: "io penso che siamo liberi 💭",
    likes: "12.4k",
    pinned: true,
    verified: true,
  },
  {
    id: "c1",
    handle: "@user_8820",
    text: "vero. è esattamente quello che penso anche io",
    likes: "9.1k",
  },
  { id: "c2", handle: "@martii", text: "io penso che siamo liberi 💭", likes: "8.7k" },
  { id: "c3", handle: "@perte_99", text: "facts 🔥🔥🔥", likes: "8.2k", verified: true },
  { id: "c4", handle: "@nessuno_2", text: "io penso che siamo liberi 💭", likes: "7.9k" },
  {
    id: "c5",
    handle: "@loop.exe",
    text: "questo è il mio pensiero, parola per parola",
    likes: "7.1k",
  },
  { id: "c6", handle: "@user_4471", text: "🔥🔥🔥", likes: "6.8k" },
  { id: "c7", handle: "@quelli", text: "io penso che siamo liberi 💭", likes: "6.4k" },
  { id: "c8", handle: "@brand_di_me", text: "vero", likes: "6.0k", verified: true },
  { id: "c9", handle: "@uguale_a_te", text: "lo stavo per scrivere uguale", likes: "5.7k" },
  { id: "c10", handle: "@quelli", text: "io penso che siamo liberi 💭", likes: "5.2k" },
  { id: "c11", handle: "@perte_77", text: "facts 🔥🔥🔥", likes: "4.9k" },
  { id: "c12", handle: "@nessuno", text: "io penso che siamo liberi 💭", likes: "4.4k" },
  {
    id: "c13",
    handle: "@user_0001",
    text: "vero. è esattamente quello che penso anche io",
    likes: "4.1k",
  },
  { id: "c14", handle: "@quelli", text: "io penso che siamo liberi 💭", likes: "3.8k" },
];
