import { lireDate } from "@app/lib/scoring";
import type { ApplicationStatus, ListingStatus } from "@app/types";
import type { Tone } from "@app/components/ui/Card";

export const LISTING_STATUS: Record<ListingStatus, { text: string; tone: Tone }> = {
  new: { text: "Nouvelle", tone: "neutral" },
  to_review: { text: "À vérifier", tone: "warn" },
  favorite: { text: "Favorite", tone: "accent" },
  applied: { text: "Candidature envoyée", tone: "good" },
  ignored: { text: "Écartée", tone: "muted" },
  expired: { text: "Expirée", tone: "muted" },
};

export const LISTING_FILTERS: Record<ListingStatus | "all", string> = {
  all: "Toutes",
  new: "Nouvelles",
  to_review: "À vérifier",
  favorite: "Favorites",
  applied: "Candidature envoyée",
  ignored: "Écartées",
  expired: "Expirées",
};

export const APPLICATION_STATUS: Record<ApplicationStatus, { text: string; tone: Tone }> = {
  prepared: { text: "Brouillon", tone: "warn" },
  sent: { text: "Envoyée", tone: "neutral" },
  replied: { text: "Réponse reçue", tone: "good" },
  rejected: { text: "Refusée", tone: "bad" },
  no_answer: { text: "Sans réponse", tone: "muted" },
};

const euro = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

export function formatPrice(price: number, perMonth = true): string {
  return `${euro.format(price)} €${perMonth ? " par mois" : ""}`;
}

/** « il y a 3 min » le jour même, la date ensuite. */
export function formatAnciennete(iso: string): string {
  const minutes = Math.max(0, Math.floor((Date.now() - lireDate(iso)) / 60_000));
  if (minutes < 1) return "à l'instant";
  if (minutes < 60) return `il y a ${minutes} min`;
  if (minutes < 24 * 60) return `il y a ${Math.floor(minutes / 60)} h`;
  return `le ${formatDateTime(iso)}`;
}

export function formatDateTime(iso: string | number): string {
  const d = new Date(lireDate(iso));
  return d.toLocaleString("fr-FR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function safeParse<T>(s: string): T | null {
  try {
    return JSON.parse(s) as T;
  } catch {
    return null;
  }
}

export function parseImages(raw: string | null): string[] {
  if (!raw) return [];
  const v = safeParse<unknown>(raw);
  return Array.isArray(v) ? (v as string[]) : [];
}

export function truncate(s: string, n: number) {
  return s.length > n ? s.slice(0, n) + "…" : s;
}
