// Pop-up algoritmici che interrompono lo scroll. Ognuno appare una sola volta,
// la prima volta che il post indicato diventa attivo. Sono le "intrusioni"
// del sistema: consenso senza scelta, spot ad hoc, pensieri suggeriti, dati.

export type PopupId = "notification" | "consent" | "ad" | "suggestion" | "people" | "data";

// A quale indice di post far comparire ciascun pop-up.
export const POPUP_SEQUENCE: { atPost: number; id: PopupId }[] = [
  { atPost: 1, id: "notification" },
  { atPost: 2, id: "consent" },
  { atPost: 3, id: "ad" },
  { atPost: 4, id: "suggestion" },
  { atPost: 5, id: "people" },
  { atPost: 6, id: "data" },
];

export function popupForPost(index: number): PopupId | null {
  return POPUP_SEQUENCE.find((p) => p.atPost === index)?.id ?? null;
}
