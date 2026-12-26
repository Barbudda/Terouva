import { useState } from "react";
import { Check, ChevronDown, ExternalLink } from "lucide-react";
import { Button } from "@app/components/ui/Button";
import { Select, Textarea, Field } from "@app/components/ui/Input";
import { updateListingNotes } from "@app/lib/db";
import { openExternal } from "@app/lib/tauri";
import { cn } from "@app/lib/cn";
import { useStore } from "@app/store/useStore";
import type { Listing, ListingStatus, ScoreReasons, SearchProfile } from "@app/types";
import { MessagePanel } from "./MessagePanel";
import { formatAnciennete, formatPrice, parseImages, safeParse } from "./format";
import { lireRaison, verdict } from "./raisons";

type Profile = ReturnType<typeof useStore.getState>["profile"];

const FOND_VERDICT = {
  good: "bg-good-wash text-good",
  accent: "bg-accent-wash text-accent-ink",
  warn: "bg-warn-wash text-warn",
  bad: "bg-bad-wash text-bad",
  neutral: "bg-paper-2 text-ink",
  muted: "bg-paper-2 text-ink-2",
} as const;

/**
 * L'annonce ouverte : le logement, le verdict et ses raisons, puis le message
 * prêt. Les deux colonnes suivent la largeur du panneau, pas celle de l'écran :
 * côte à côte quand il y a la place, l'une sous l'autre sinon.
 */
export function ListingDetail({
  listing,
  sousLaFiche,
  searches,
  profile,
  onStatusChange,
  onRescore,
  onDelete,
}: {
  listing: Listing;
  /** Sur téléphone, la fiche au-dessus dit déjà le titre et le prix. */
  sousLaFiche: boolean;
  searches: SearchProfile[];
  profile: Profile;
  onStatusChange: (s: ListingStatus) => Promise<void>;
  onRescore: (searchProfileId: number) => Promise<void>;
  onDelete: () => Promise<void>;
}) {
  const reasons = listing.score_reasons ? safeParse<ScoreReasons>(listing.score_reasons) : null;
  const avis = reasons ? verdict(reasons) : null;
  const images = parseImages(listing.images);
  const incomplete = reasons?.confidence !== undefined && reasons.confidence < 0.5;
  const source = [
    listing.source === "demo" ? "Exemple" : "Leboncoin",
    formatAnciennete(listing.published_at ?? listing.discovered_at),
    listing.publisher_type,
  ].filter(Boolean);
  const facts = [
    listing.surface !== null ? `${listing.surface} m²` : null,
    listing.rooms !== null ? `${listing.rooms} pièce${listing.rooms > 1 ? "s" : ""}` : null,
    listing.city,
  ].filter(Boolean);

  // Sur téléphone, les raisons viennent avant le message. Au large, il passe
  // devant : le bouton reste à l'écran même quand il n'y a qu'une colonne.
  const pourquoi = (
    <div key="pourquoi" className="space-y-5 px-4 pb-4 sm:px-6 sm:pb-6 @max-2xl:not-first:pt-5">
      {reasons && (
        <div className="space-y-5">
          <Raisons titre="Ce qui va" regles={reasons.positive} />
          <Raisons titre="Ce qui coince" regles={reasons.negative} />
        </div>
      )}

      {listing.description && (
        <details className="group">
          <summary className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-[15px] font-semibold text-ink hover:text-accent-ink">
            Lire l'annonce
            <ChevronDown
              size={16}
              strokeWidth={1.75}
              className="transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <p className="mt-1 max-w-prose whitespace-pre-wrap text-[15px] leading-relaxed text-ink-2">
            {listing.description}
          </p>
        </details>
      )}
    </div>
  );
  const message = (
    <div
      key="message"
      className="border-y border-rule bg-paper p-4 last:border-b-0 sm:p-6 @2xl:col-start-2 @2xl:row-span-2 @2xl:row-start-1 @2xl:border-y-0 @2xl:border-l"
    >
      {profile && <MessagePanel listing={listing} profile={profile} />}
    </div>
  );

  return (
    <div className="@container">
      <div className="grid @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] @2xl:grid-rows-[auto_1fr]">
        <div className="space-y-5 p-4 sm:p-6">
          {sousLaFiche ? (
            images[0] && (
              <img
                src={images[0]}
                alt=""
                width={640}
                height={400}
                loading="lazy"
                className="h-44 w-full rounded-lg bg-paper-2 object-cover"
              />
            )
          ) : (
            <div className="flex items-start gap-4 sm:gap-5">
              {images[0] && (
                <img
                  src={images[0]}
                  alt=""
                  width={132}
                  height={112}
                  loading="lazy"
                  className="h-20 w-24 shrink-0 rounded-lg bg-paper-2 object-cover @4xl:h-28 @4xl:w-33"
                />
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink-2">{source.join(" · ")}</p>
                <h2 className="mt-1 text-xl font-extrabold leading-tight tracking-tight text-balance text-ink">
                  {listing.title ?? "Annonce sans titre"}
                </h2>
                {listing.price !== null && (
                  <p className="mt-1.5 text-3xl font-black leading-none tracking-tight text-ink tabular">
                    {formatPrice(listing.price, false)}
                    <span className="text-sm font-medium tracking-normal text-ink-2"> / mois</span>
                  </p>
                )}
                {facts.length > 0 && <p className="mt-2 text-[15px] text-ink-2 tabular">{facts.join(" · ")}</p>}
              </div>
            </div>
          )}

          {avis && (
            <p
              className={cn(
                "flex items-center gap-3 rounded-lg px-4.5 py-3.5 text-[17px] font-extrabold",
                FOND_VERDICT[avis.tone],
              )}
            >
              {avis.tone === "good" && <Check size={22} strokeWidth={2.4} aria-hidden />}
              {avis.text}
              {incomplete && (
                <span className="text-sm font-medium">à confirmer, l'annonce en dit peu</span>
              )}
            </p>
          )}
        </div>

        {sousLaFiche ? [pourquoi, message] : [message, pourquoi]}
      </div>

      <div className="space-y-5 border-t border-rule p-4 sm:p-6">
        <NotesEditor listing={listing} />
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => openExternal(listing.url)}>
            <ExternalLink size={16} strokeWidth={1.75} aria-hidden />
            {listing.source === "demo" ? "Voir l'annonce" : "Voir sur Leboncoin"}
          </Button>
          <Bascule
            actif={listing.status === "favorite"}
            oui="En favori"
            non="Mettre en favori"
            onClick={() => onStatusChange(listing.status === "favorite" ? "new" : "favorite")}
          />
          {listing.status === "applied" && (
            <Bascule actif oui="Candidature envoyée" non="" onClick={() => onStatusChange("new")} />
          )}
          <Bascule
            actif={listing.status === "ignored"}
            oui="Écartée"
            non="Écarter"
            onClick={() => onStatusChange(listing.status === "ignored" ? "new" : "ignored")}
          />
          <Button variant="danger" size="sm" onClick={onDelete} className="sm:ml-auto">
            Supprimer
          </Button>
        </div>
        {searches.length > 1 && (
          <Field label="Comparer à une autre recherche" className="max-w-xs">
            <Select
              value={listing.search_profile_id ?? ""}
              onChange={(e) => {
                const v = e.target.value ? Number(e.target.value) : null;
                if (v) void onRescore(v);
              }}
            >
              <option value="">Choisir une recherche</option>
              {searches.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>
          </Field>
        )}
      </div>
    </div>
  );
}

function Bascule({
  actif,
  oui,
  non,
  onClick,
}: {
  actif: boolean;
  oui: string;
  non: string;
  onClick: () => void;
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-pressed={actif}
      onClick={onClick}
      className={cn(actif && "bg-good-wash text-good hover:bg-good-wash hover:text-good")}
    >
      {actif && <Check size={16} strokeWidth={2.2} aria-hidden />}
      {actif ? oui : non}
    </Button>
  );
}

/** Nombre de raisons montrées avant « Voir les n points ». */
const VISIBLES = 4;

function Raisons({ titre, regles }: { titre: string; regles: string[] }) {
  const [tout, setTout] = useState(false);
  if (regles.length === 0) return null;
  // Quatre suffisent pour se décider ; le message ne doit pas être à un écran de là.
  const visibles = tout || regles.length <= VISIBLES + 1 ? regles : regles.slice(0, VISIBLES);
  return (
    <div>
      <h3 className="text-sm font-semibold text-ink-2">{titre}</h3>
      <ul className="mt-1 divide-y divide-rule text-[15px]">
        {visibles.map((regle) => {
          const r = lireRaison(regle);
          return (
            <li key={regle} className="flex justify-between gap-4 py-2.5">
              <span className="text-ink">{r.titre}</span>
              {r.detail && <span className="text-right text-ink-2 tabular">{r.detail}</span>}
            </li>
          );
        })}
      </ul>
      {visibles.length < regles.length && (
        <button
          onClick={() => setTout(true)}
          className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink hover:text-accent-ink"
        >
          Voir les {regles.length} points
          <ChevronDown size={16} strokeWidth={1.75} aria-hidden />
        </button>
      )}
    </div>
  );
}

function NotesEditor({ listing }: { listing: Listing }) {
  const refresh = useStore((s) => s.refreshListings);
  const [notes, setNotes] = useState(listing.notes ?? "");
  const [saving, setSaving] = useState(false);
  const dirty = notes !== (listing.notes ?? "");
  return (
    <div>
      <Field label="Vos notes">
        <Textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Vos remarques sur ce logement…"
        />
      </Field>
      {dirty && (
        <div className="mt-2 flex justify-end">
          <Button
            size="sm"
            variant="secondary"
            disabled={saving}
            onClick={async () => {
              setSaving(true);
              await updateListingNotes(listing.id, notes);
              await refresh();
              setSaving(false);
            }}
          >
            {saving ? "Enregistrement…" : "Enregistrer la note"}
          </Button>
        </div>
      )}
    </div>
  );
}
