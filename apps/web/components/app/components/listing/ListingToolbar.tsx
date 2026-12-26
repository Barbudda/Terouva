import { Plus, Search } from "lucide-react";
import { Button } from "@app/components/ui/Button";
import { Input, Select } from "@app/components/ui/Input";
import { cn } from "@app/lib/cn";
import type { ListingStatus, SearchProfile } from "@app/types";
import { LISTING_FILTERS } from "./format";

export type SortBy = "score" | "date" | "price";
/** Ce qu'on garde à l'écran, dit avec les mots du verdict. */
export type Niveau = "toutes" | "regarder" | "coup";
export type StatusFilter = ListingStatus | "all";

const FILTERS: StatusFilter[] = [
  "all",
  "new",
  "to_review",
  "favorite",
  "applied",
  "ignored",
  "expired",
];

interface Props {
  total: number;
  shown: number;
  counts: Record<string, number>;
  statusFilter: StatusFilter;
  onStatusFilter: (s: StatusFilter) => void;
  query: string;
  onQuery: (v: string) => void;
  niveau: Niveau;
  onNiveau: (v: Niveau) => void;
  sortBy: SortBy;
  onSortBy: (v: SortBy) => void;
  searches: SearchProfile[];
  searchFilter: number | "all";
  onSearchFilter: (v: number | "all") => void;
  onRescoreAll: () => void;
  busy: boolean;
  showAddButton: boolean;
  onAdd: () => void;
}

/** Recherche, tri, filtres d'état et compteur au-dessus de la liste d'annonces. */
export function ListingToolbar(p: Props) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-0 flex-1 basis-[calc(100%-9rem)] sm:basis-64">
          <Search
            size={16}
            strokeWidth={1.75}
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3"
          />
          <Input
            data-shortcut-target="search"
            aria-label="Chercher dans vos annonces"
            placeholder="Chercher un titre, une ville, un annonceur…"
            value={p.query}
            onChange={(e) => p.onQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          className="order-1 w-auto min-w-0 flex-1 basis-36 text-ellipsis sm:basis-auto sm:order-none sm:flex-none"
          aria-label="Trier les annonces"
          value={p.sortBy}
          onChange={(e) => p.onSortBy(e.target.value as SortBy)}
        >
          <option value="score">Les meilleures d'abord</option>
          <option value="date">Les plus récentes d'abord</option>
          <option value="price">Les moins chères d'abord</option>
        </Select>
        <Select
          className="order-1 w-auto min-w-0 flex-1 basis-36 text-ellipsis sm:basis-auto sm:order-none sm:flex-none"
          aria-label="Annonces à afficher"
          value={p.niveau}
          onChange={(e) => p.onNiveau(e.target.value as Niveau)}
        >
          <option value="toutes">Toutes les annonces</option>
          <option value="regarder">Celles à regarder</option>
          <option value="coup">Celles qui valent le coup</option>
        </Select>
        {p.showAddButton && (
          <Button variant="secondary" onClick={p.onAdd}>
            <Plus size={16} strokeWidth={1.75} aria-hidden />
            Ajouter
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-rule">
        <div
          role="tablist"
          aria-label="Filtrer par état"
          className="no-scrollbar -mb-px flex w-full gap-1 overflow-x-auto overflow-y-hidden sm:w-auto sm:flex-1"
        >
          {FILTERS.filter((s) => s === "all" || p.counts[s] || p.statusFilter === s).map((s) => (
            <button
              key={s}
              role="tab"
              aria-selected={p.statusFilter === s}
              onClick={() => p.onStatusFilter(s)}
              className={cn(
                "min-h-11 whitespace-nowrap border-b-2 px-2.5 text-[15px] transition-colors",
                p.statusFilter === s
                  ? "border-accent font-medium text-ink"
                  : "border-transparent text-ink-2 hover:text-ink",
              )}
            >
              {LISTING_FILTERS[s]}
              <span className="ml-1.5 text-sm text-ink-3 tabular">
                {s === "all" ? p.total : p.counts[s]}
              </span>
            </button>
          ))}
        </div>
        <div className="flex w-full items-center gap-2 empty:hidden sm:ml-auto sm:pb-2 sm:w-auto">
          {p.searches.length > 1 && (
            <Select
              className="h-8 w-48 text-sm"
              aria-label="Filtrer par recherche"
              value={p.searchFilter}
              onChange={(e) => p.onSearchFilter(e.target.value === "all" ? "all" : Number(e.target.value))}
            >
              <option value="all">Toutes les recherches</option>
              {p.searches.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={p.onRescoreAll}
            disabled={p.busy || !p.searches.length}
          >
            Refaire le tri
          </Button>
        </div>
      </div>

      {p.shown !== p.total && (
        <p role="status" className="text-sm text-ink-2">
          {p.shown} sur {p.total} annonces
        </p>
      )}
    </div>
  );
}
