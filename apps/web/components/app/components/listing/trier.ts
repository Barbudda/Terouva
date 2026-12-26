import { lireDate } from "@app/lib/scoring";
import type { Listing, ListingStatus, ScoreReasons } from "@app/types";
import type { Niveau, SortBy } from "./ListingToolbar";
import { safeParse } from "./format";

const NIVEAUX: Record<Niveau, ScoreReasons["recommendation"][] | null> = {
  toutes: null,
  regarder: ["to_contact_fast", "interesting"],
  coup: ["to_contact_fast"],
};

export const avisDe = (l: Listing) =>
  l.score_reasons ? safeParse<ScoreReasons>(l.score_reasons)?.recommendation : undefined;

/** Les annonces à montrer, dans l'ordre, selon la barre au-dessus de la liste. */
export function trier(
  listings: Listing[],
  f: {
    statusFilter: ListingStatus | "all";
    searchFilter: number | "all";
    query: string;
    niveau: Niveau;
    sortBy: SortBy;
  },
): Listing[] {
  const q = f.query.trim().toLowerCase();
  const voulus = NIVEAUX[f.niveau];
  return listings
    .filter((l) => {
      if (f.statusFilter !== "all" && l.status !== f.statusFilter) return false;
      if (f.searchFilter !== "all" && l.search_profile_id !== f.searchFilter) return false;
      if (voulus) {
        const avis = avisDe(l);
        if (!avis || !voulus.includes(avis)) return false;
      }
      if (!q) return true;
      return [l.title, l.description, l.city, l.publisher_name].filter(Boolean).join(" ").toLowerCase().includes(q);
    })
    .sort((a, b) => {
      if (f.sortBy === "score") return (b.score ?? -1) - (a.score ?? -1);
      if (f.sortBy === "price") return (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER);
      return lireDate(b.discovered_at) - lireDate(a.discovered_at);
    });
}
