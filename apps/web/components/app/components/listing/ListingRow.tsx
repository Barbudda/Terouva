import { ChevronDown } from "lucide-react";
import { Badge } from "@app/components/ui/Card";
import { cn } from "@app/lib/cn";
import type { Listing, ScoreReasons } from "@app/types";
import { formatAnciennete, formatPrice, LISTING_STATUS, safeParse } from "./format";
import { verdict } from "./raisons";

/** Une annonce dans la liste : d'où elle vient, ce qu'elle est, ce qu'elle vaut. */
export function ListingRow({
  listing,
  isOpen,
  large,
  panelId,
  onSelect,
}: {
  listing: Listing;
  isOpen: boolean;
  /** Vrai quand l'annonce s'ouvre à côté de la liste, et non en dessous. */
  large: boolean;
  panelId: string;
  onSelect: () => void;
}) {
  const reasons = listing.score_reasons ? safeParse<ScoreReasons>(listing.score_reasons) : null;
  const avis = reasons ? verdict(reasons) : null;
  const etat = LISTING_STATUS[listing.status];
  const lieu = [listing.city, listing.surface !== null ? `${listing.surface} m²` : null].filter(Boolean);

  return (
    <button
      onClick={onSelect}
      aria-expanded={large ? undefined : isOpen}
      aria-current={large && isOpen ? "true" : undefined}
      aria-controls={panelId}
      className={cn(
        "grid w-full gap-1.5 rounded-lg border px-4 py-3.5 text-left transition-colors duration-150",
        isOpen && large ? "border-accent bg-(--app-ouverte)" : "border-rule bg-(--app-fiche) hover:border-field",
        isOpen && !large && "rounded-b-none border-b-transparent",
      )}
    >
      <span className="flex items-center justify-between gap-3 text-sm text-ink-2">
        <span className="truncate">{listing.publisher_type ?? "Annonce"}</span>
        <span className="flex shrink-0 items-center gap-1.5">
          {formatAnciennete(listing.published_at ?? listing.discovered_at)}
          {!large && (
            <ChevronDown
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className={cn("transition-transform duration-200", isOpen && "rotate-180")}
            />
          )}
        </span>
      </span>
      <span className="text-base font-bold leading-snug text-ink">{listing.title ?? "Annonce sans titre"}</span>
      {lieu.length > 0 && <span className="text-sm text-ink-2 tabular">{lieu.join(" · ")}</span>}
      <span className="mt-1 flex flex-wrap items-center justify-between gap-2">
        <span className="text-base font-extrabold text-ink tabular">
          {listing.price !== null ? formatPrice(listing.price, false) : "Prix inconnu"}
        </span>
        {/* Une fois traitée, c'est l'état qui compte ; avant, c'est le verdict. */}
        {listing.status === "new" || !avis ? (
          avis && <Badge tone={avis.tone}>{avis.text}</Badge>
        ) : (
          <Badge tone={etat.tone}>{etat.text}</Badge>
        )}
      </span>
    </button>
  );
}
