import type { ScoreReasons } from "@app/types";
import type { Tone } from "@app/components/ui/Card";

/**
 * Le moteur explique ses choix dans son propre langage (« Surface inférieure
 * (28m² < 30m²) »), et ces phrases sont enregistrées avec chaque annonce. Ici on
 * les traduit pour la personne qui cherche : ce qui compte, puis le détail.
 * Mêmes mots que la fenêtre de l'accueil (`components/sections/Etapes.tsx`).
 */
export interface Raison {
  titre: string;
  detail?: string;
  /** Le mot qui résume un point faible dans la liste (« Trop petit »). */
  court?: string;
}

type Regle = [RegExp, (m: RegExpMatchArray) => Raison];

const euros = (n: string) => `${Number(n).toLocaleString("fr-FR")} €`;
const pieces = (n: string) => `${n} pièce${Number(n) > 1 ? "s" : ""}`;

const REGLES: Regle[] = [
  [/^Prix dans le budget \(.*≤ ([\d.]+)€\)/, (m) => ({ titre: "Prix dans le budget", detail: `${euros(m[1])} au plus` })],
  [/^Prix au-dessus du budget \(\+([\d.]+)€/, (m) => ({ titre: "Au-dessus de votre budget", detail: `${euros(m[1])} de trop`, court: "Hors budget" })],
  [/^Surface ≥ ([\d.]+)m²/, (m) => ({ titre: "Surface suffisante", detail: `${m[1]} m² au moins` })],
  [/^Surface inférieure \(.*< ([\d.]+)m²\)/, (m) => ({ titre: "Trop petit", detail: `${m[1]} m² au moins`, court: "Trop petit" })],
  [/^Pièces ≥ \d+ \((\d+)\)/, (m) => ({ titre: "Assez de pièces", detail: pieces(m[1]) })],
  [/^Pièces insuffisantes \((\d+)/, (m) => ({ titre: "Pas assez de pièces", detail: pieces(m[1]), court: "Pas assez de pièces" })],
  [/^Ville correspondante \((.+)\)/, (m) => ({ titre: "Dans la bonne ville", detail: m[1] })],
  [/^Ville différente \((.+)\)/, (m) => ({ titre: "Dans une autre ville", detail: m[1], court: "Autre ville" })],
  [/^Type de bien correspondant \((.+)\)/, (m) => ({ titre: "Type de logement", detail: m[1] })],
  [/^Type de bien différent \(recherche (.+)\)/, (m) => ({ titre: "Autre type de logement", detail: `vous cherchez : ${m[1]}`, court: "Autre type" })],
  [/^Type meublé correspondant/, () => ({ titre: "Meublé ou vide, comme voulu" })],
  [/^Type meublé non conforme/, () => ({ titre: "Pas le meublé ou le vide demandé", court: "Meublé ou vide" })],
  [/^Mots-clés positifs trouvés \((.+)\)/, (m) => ({ titre: "Ce que vous vouliez", detail: m[1] })],
  [/^Mots-clés positifs manquants \((.+)\)/, (m) => ({ titre: "Pas dans l'annonce", detail: m[1] })],
  [/^Mot-clé exclu présent \("(.+)"\)/, (m) => ({ titre: "Contient un mot à éviter", detail: m[1], court: "À éviter" })],
  [/^Annonce très récente/, () => ({ titre: "Repérée dès sa parution" })],
  [/^Annonce récente/, () => ({ titre: "Repérée le jour même" })],
  [/^Annonce <48h/, () => ({ titre: "Repérée sous deux jours" })],
  [/^Annonce >7j/, () => ({ titre: "En ligne depuis plus de 7 jours", detail: "peut être déjà prise", court: "Déjà ancienne" })],
  [/^Fraîchement détectée/, () => ({ titre: "Tout juste repérée" })],
  [/^Particulier/, () => ({ titre: "Loué par un particulier", detail: "souvent plus rapide" })],
  [/^Quartier ciblé \((.+)\)/, (m) => ({ titre: "Quartier voulu", detail: m[1] })],
  [/^Aucun quartier ciblé/, () => ({ titre: "Hors de vos quartiers", court: "Autre quartier" })],
  [/^(.+) demandé et présent/, (m) => ({ titre: m[1], detail: "présent" })],
  [/^(.+) demandé mais non mentionné/, (m) => ({ titre: m[1], detail: "pas mentionné" })],
  [/^(.+) demandé, non vérifiable/, (m) => ({ titre: m[1], detail: "à vérifier dans l'annonce" })],
  [/^Étage trop bas \((.+), min (.+)\)/, (m) => ({ titre: "Étage trop bas", detail: m[1], court: "Étage trop bas" })],
  [/^Étage trop haut \((.+), max (.+)\)/, (m) => ({ titre: "Étage trop haut", detail: m[1], court: "Étage trop haut" })],
  [/^Étage dans la fourchette \((.+)\)/, (m) => ({ titre: "Bon étage", detail: m[1] })],
  [/^Prudence : prix inconnu/, () => ({ titre: "Prix inconnu", detail: "à vérifier dans l'annonce" })],
  [/^Prudence : données partielles/, () => ({ titre: "Annonce incomplète", detail: "à vérifier dans l'annonce" })],
];

export function lireRaison(regle: string): Raison {
  for (const [motif, traduire] of REGLES) {
    const m = regle.match(motif);
    if (m) return traduire(m);
  }
  return { titre: regle };
}

/** Le verdict affiché partout : un mot utile plutôt qu'une note. */
export function verdict(r: ScoreReasons): { text: string; tone: Tone } {
  if (r.recommendation === "to_contact_fast") return { text: "Vaut le coup", tone: "good" };
  if (r.recommendation === "interesting") return { text: "À regarder", tone: "accent" };
  if (r.recommendation === "average") return { text: "Pourquoi pas", tone: "warn" };
  // Écartée : on dit pourquoi, avec le point faible qui a pesé le plus lourd.
  const pire = [...(r.breakdown ?? [])]
    .filter((b) => b.delta < 0)
    .sort((a, b) => a.delta - b.delta)
    .map((b) => lireRaison(b.rule).court)
    .find(Boolean);
  return { text: pire ?? "Peu adaptée", tone: "bad" };
}

/** Le même verdict quand il ne reste que la note (journal des réceptions). */
export function avisDepuisNote(note: number): { text: string; tone: Tone } {
  const recommendation =
    note >= 80 ? "to_contact_fast" : note >= 65 ? "interesting" : note >= 45 ? "average" : "ignore";
  return verdict({ recommendation } as ScoreReasons);
}
