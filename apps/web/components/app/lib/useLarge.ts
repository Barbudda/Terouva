import { useSyncExternalStore } from "react";

/** À partir de cette largeur, la liste et l'annonce ouverte tiennent côte à côte. */
const REQUETE = "(min-width: 64rem)";

/** Vrai quand l'écran est assez large pour la fenêtre en zones. */
export function useLarge(): boolean {
  return useSyncExternalStore(
    (prevenir) => {
      const m = window.matchMedia(REQUETE);
      m.addEventListener("change", prevenir);
      return () => m.removeEventListener("change", prevenir);
    },
    () => window.matchMedia(REQUETE).matches,
    () => false,
  );
}
