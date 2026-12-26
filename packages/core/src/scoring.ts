import type { Listing, ScoreReasons, ScoringWeights, SearchProfile } from "./types";

type Rule = {
  rule: string;
  delta: number;
  positive: boolean;
};

/**
 * Minuscule + suppression des accents (NFD puis on retire les diacritiques). Rend
 * le matching FR robuste : « Périgueux » == « perigueux », « Meublé » == « meuble ».
 */
function norm(s: string): string {
  return s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

interface EquipmentSpec {
  keywords: string[];
  negators: string[];
}

const EQ_ELEVATOR: EquipmentSpec = {
  keywords: ["ascenseur"],
  negators: ["sans ascenseur", "pas d'ascenseur", "aucun ascenseur", "sans asc."],
};
const EQ_BALCONY: EquipmentSpec = {
  keywords: ["balcon", "terrasse", "loggia"],
  negators: ["sans balcon", "pas de balcon"],
};
const EQ_PARKING: EquipmentSpec = {
  keywords: ["parking", "garage", "box auto", "stationnement", "place de parking"],
  negators: ["sans parking", "pas de parking", "sans stationnement"],
};
const EQ_CAVE: EquipmentSpec = {
  keywords: ["cave"],
  negators: ["sans cave"],
};

function equipmentPresent(text: string, spec: EquipmentSpec): boolean {
  const lower = norm(text);
  if (spec.negators.some((n) => lower.includes(norm(n)))) return false;
  return spec.keywords.some((k) => {
    const nk = norm(k);
    const idx = lower.indexOf(nk);
    if (idx === -1) return false;
    // Évite que "cave" matche "cavet"/"caveau" (après norm, plus d'accents → [a-z]).
    const after = lower[idx + nk.length];
    return !after || !/[a-z]/.test(after);
  });
}

function applyEquipment(
  rules: Rule[],
  label: string,
  required: boolean,
  text: string,
  hasText: boolean,
  spec: EquipmentSpec,
): void {
  if (!required) return;
  const present = equipmentPresent(text, spec);
  if (present) {
    rules.push({ rule: `${label} demandé et présent`, delta: 8, positive: true });
  } else if (hasText) {
    // On a une description et l'équipement n'y est pas → vraie absence probable.
    rules.push({
      rule: `${label} demandé mais non mentionné`,
      delta: -12,
      positive: false,
    });
  } else {
    // Pas de description (carte LBC) → inconnu, pas absent : on ne pénalise pas.
    rules.push({
      rule: `${label} demandé, non vérifiable (pas de description)`,
      delta: 0,
      positive: false,
    });
  }
}

/**
 * Extract a floor number from free-form FR text.
 * Returns 0 for "RDC" / "rez-de-chaussée".
 * Returns null if no floor is mentioned.
 */
export function extractFloor(text: string): number | null {
  if (!text) return null;
  const lower = text.toLowerCase();
  if (/\b(rdc|rez[\s-]de[\s-]chauss[ée]e)\b/.test(lower)) return 0;
  const m = lower.match(/(\d{1,2})\s*(?:e|er|ère|ème|ième)?\s*[ée]tage\b/);
  if (m) {
    const n = parseInt(m[1], 10);
    if (!Number.isNaN(n) && n >= 0 && n < 50) return n;
  }
  return null;
}

function formatFloor(n: number): string {
  if (n === 0) return "RDC";
  return `${n}e étage`;
}

function hasAnyKeyword(text: string | null, keywords: string[]): string | null {
  if (!text || keywords.length === 0) return null;
  const lower = norm(text);
  for (const kw of keywords) {
    const trimmed = norm(kw.trim());
    if (trimmed && lower.includes(trimmed)) return kw.trim().toLowerCase();
  }
  return null;
}

function parseCsv(s: string | null): string[] {
  if (!s) return [];
  return s
    .split(/[,;\n]/)
    .map((x) => x.trim())
    .filter(Boolean);
}

/**
 * Lit une date enregistrée. La base écrit « 2026-12-26 14:13:00 » en heure
 * universelle, sans le dire : lue telle quelle, elle passait pour de l'heure
 * locale et toutes les annonces vieillissaient d'une ou deux heures en France.
 */
export function lireDate(iso: string | number): number {
  if (typeof iso === "number") return iso;
  return Date.parse(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}(:\d{2})?$/.test(iso) ? `${iso.replace(" ", "T")}Z` : iso);
}

function hoursSince(iso: string | null): number | null {
  if (!iso) return null;
  const t = lireDate(iso);
  if (Number.isNaN(t)) return null;
  return (Date.now() - t) / 3_600_000;
}

/** Le type de bien de l'annonce (libellé libre LBC) correspond-il au type voulu ? */
function matchesPropertyType(want: "apartment" | "house", got: string): boolean {
  const g = norm(got);
  if (want === "apartment") {
    return /appart|apartment|studio|\bflat\b|\bt[1-9]\b|\bf[1-9]\b/.test(g);
  }
  return /maison|house|villa|pavillon|longere|fermette/.test(g);
}

export const DEFAULT_WEIGHTS: ScoringWeights = {
  price: 1,
  surface: 1,
  rooms: 1,
  location: 1,
  property_type: 1,
  furnished: 1,
  keywords: 1,
  equipment: 1,
  recency: 1,
  floor: 1,
};

export function scoreListing(
  listing: Listing,
  profile: SearchProfile,
  weights?: Partial<ScoringWeights>,
): { score: number; reasons: ScoreReasons } {
  const wt = { ...DEFAULT_WEIGHTS, ...weights };
  const wd = (base: number, category: keyof ScoringWeights): number =>
    Math.round(base * wt[category]);
  const rules: Rule[] = [];
  /** When true, the score is forced to 0 regardless of other rules. */
  let killed = false;

  // ── Confiance : part des critères RÉELLEMENT évaluables sur cette annonce.
  // Sur le flux temps réel, la carte LBC ne fournit que url/titre/prix/surface ;
  // ville/description/etc. sont nuls → beaucoup de critères ne peuvent pas être
  // vérifiés. On le mesure pour ne pas présenter un score « sûr » sur peu de data.
  /**
   * Gain maximal atteignable sur les critères réellement évalués. Sert à ramener
   * les bonus à l'échelle (voir l'agrégation) pour que les points faibles
   * continuent de compter sur une recherche détaillée.
   */
  let maxGain = 0;
  const gain = (n: number) => {
    maxGain += n;
  };
  let criteriaSet = 0;
  let criteriaEval = 0;
  const consider = (isSet: boolean, canEval: boolean): boolean => {
    if (!isSet) return false;
    criteriaSet++;
    if (canEval) criteriaEval++;
    return canEval;
  };
  const hasDesc = !!(listing.description && listing.description.trim());
  const hasGeoText = !!(
    listing.title ||
    listing.description ||
    listing.city ||
    listing.postal_code
  );

  // PRICE
  if (profile.price_max) {
    const evaluable = consider(true, listing.price != null);
    if (evaluable && listing.price != null) {
      gain(wd(35, "price"));
      if (listing.price <= profile.price_max) {
        const margin = (profile.price_max - listing.price) / profile.price_max;
        const bonus = wd(25 + Math.round(margin * 10), "price");
        rules.push({ rule: `Prix dans le budget (${listing.price}€ ≤ ${profile.price_max}€)`, delta: bonus, positive: true });
      } else {
        const over = listing.price - profile.price_max;
        const ratio = over / profile.price_max;
        let penalty: number;
        if (ratio < 0.1) penalty = wd(15, "price");
        else if (ratio < 0.25) penalty = wd(35, "price");
        else if (ratio < 0.5) penalty = wd(60, "price");
        else {
          penalty = 100;
          killed = true;
        }
        rules.push({
          rule: `Prix au-dessus du budget (+${over}€, ${Math.round(ratio * 100)}%)`,
          delta: -penalty,
          positive: false,
        });
      }
    }
  }

  // SURFACE
  if (profile.surface_min) {
    const evaluable = consider(true, listing.surface != null);
    if (evaluable && listing.surface != null) {
      gain(wd(20, "surface"));
      if (listing.surface >= profile.surface_min) {
        rules.push({ rule: `Surface ≥ ${profile.surface_min}m² (${listing.surface}m²)`, delta: wd(20, "surface"), positive: true });
      } else {
        rules.push({
          rule: `Surface inférieure (${listing.surface}m² < ${profile.surface_min}m²)`,
          delta: -wd(25, "surface"),
          positive: false,
        });
      }
    }
  }

  // ROOMS
  if (profile.rooms_min) {
    const evaluable = consider(true, listing.rooms != null);
    if (evaluable && listing.rooms != null) {
      gain(wd(10, "rooms"));
      if (listing.rooms >= profile.rooms_min) {
        rules.push({ rule: `Pièces ≥ ${profile.rooms_min} (${listing.rooms})`, delta: wd(10, "rooms"), positive: true });
      } else {
        rules.push({ rule: `Pièces insuffisantes (${listing.rooms} < ${profile.rooms_min})`, delta: -wd(15, "rooms"), positive: false });
      }
    }
  }

  // CITY
  if (profile.city) {
    const evaluable = consider(true, listing.city != null);
    if (evaluable && listing.city) {
      gain(wd(20, "location"));
      if (norm(listing.city).includes(norm(profile.city))) {
        rules.push({ rule: `Ville correspondante (${listing.city})`, delta: wd(20, "location"), positive: true });
      } else {
        rules.push({ rule: `Ville différente (${listing.city})`, delta: -wd(10, "location"), positive: false });
      }
    }
  }

  // PROPERTY TYPE — une maison contre une recherche "appartement" (et inversement)
  // est quasi hors-sujet : forte pénalité (sans kill, le parser peut se tromper).
  if (profile.property_type && profile.property_type !== "any") {
    const evaluable = consider(true, listing.property_type != null);
    if (evaluable && listing.property_type) {
      gain(wd(12, "property_type"));
      const label = profile.property_type === "house" ? "maison" : "appartement";
      if (matchesPropertyType(profile.property_type, listing.property_type)) {
        rules.push({ rule: `Type de bien correspondant (${label})`, delta: wd(12, "property_type"), positive: true });
      } else {
        rules.push({ rule: `Type de bien différent (recherche ${label})`, delta: -wd(30, "property_type"), positive: false });
      }
    }
  }

  // FURNISHED
  if (profile.furnished && profile.furnished !== "any") {
    const evaluable = consider(true, listing.furnished !== null);
    if (evaluable && listing.furnished !== null) {
      gain(wd(5, "furnished"));
      const want = profile.furnished === "yes" ? 1 : 0;
      if (listing.furnished === want) {
        rules.push({ rule: `Type meublé correspondant`, delta: wd(5, "furnished"), positive: true });
      } else {
        rules.push({ rule: `Type meublé non conforme`, delta: -wd(10, "furnished"), positive: false });
      }
    }
  }

  // KEYWORDS MUST
  const must = parseCsv(profile.keywords_must);
  if (must.length > 0) {
    consider(true, hasDesc);
    gain(wd(5, "keywords") * must.length);
    const text = `${listing.title ?? ""} ${listing.description ?? ""}`;
    const lower = norm(text);
    const found = must.filter((k) => lower.includes(norm(k)));
    if (found.length > 0) {
      rules.push({ rule: `Mots-clés positifs trouvés (${found.join(", ")})`, delta: wd(5, "keywords") * found.length, positive: true });
    }
    const missing = must.filter((k) => !lower.includes(norm(k)));
    if (missing.length > 0) {
      rules.push({ rule: `Mots-clés positifs manquants (${missing.join(", ")})`, delta: -wd(5, "keywords") * missing.length, positive: false });
    }
  }

  // KEYWORDS EXCLUDE — KILL SWITCH: if the user explicitly said "I don't want X"
  // and X is in the listing, we force the score to 0. Surfacing it as a -100
  // delta keeps the breakdown transparent in the UI.
  const excl = parseCsv(profile.keywords_exclude);
  if (excl.length > 0) {
    consider(true, hasDesc);
    const text = `${listing.title ?? ""} ${listing.description ?? ""}`;
    const hit = hasAnyKeyword(text, excl);
    if (hit) {
      rules.push({
        rule: `Mot-clé exclu présent ("${hit}") : annonce écartée`,
        delta: -100,
        positive: false,
      });
      killed = true;
    }
  }

  // RECENCY — bonus FORT seulement si la date de publication est connue. Sur le flux
  // temps réel published_at est null : on ne suppose PAS "très récente" (c'était un
  // +20 systématique trompeur). On crédite juste une détection fraîche, modérément.
  const pubH = hoursSince(listing.published_at);
  if (pubH !== null) {
    gain(20);
    if (pubH < 2) rules.push({ rule: `Annonce très récente (<2h)`, delta: 20, positive: true });
    else if (pubH < 12) rules.push({ rule: `Annonce récente (<12h)`, delta: 15, positive: true });
    else if (pubH < 48) rules.push({ rule: `Annonce <48h`, delta: 8, positive: true });
    else if (pubH > 168) rules.push({ rule: `Annonce >7j (peut être prise)`, delta: -10, positive: false });
  } else {
    const discH = hoursSince(listing.discovered_at);
    if (discH !== null && discH < 6) {
      gain(8);
      rules.push({ rule: `Fraîchement détectée`, delta: 8, positive: true });
    }
  }

  // PUBLISHER TYPE
  if (listing.publisher_type === "private" || listing.publisher_type === "particular") {
    rules.push({ rule: `Particulier (souvent plus rapide)`, delta: 5, positive: true });
  }

  // NEIGHBORHOODS — CSV list. Match if any token appears in title/desc/city/postcode.
  const neighborhoods = parseCsv(profile.neighborhoods);
  if (neighborhoods.length > 0) {
    consider(true, hasGeoText);
    gain(12);
    const hay = norm(
      `${listing.title ?? ""} ${listing.description ?? ""} ${listing.city ?? ""} ${listing.postal_code ?? ""}`,
    );
    const found = neighborhoods.filter((n) => hay.includes(norm(n)));
    if (found.length > 0) {
      rules.push({
        rule: `Quartier ciblé (${found.join(", ")})`,
        delta: 12,
        positive: true,
      });
    } else {
      rules.push({
        rule: `Aucun quartier ciblé trouvé`,
        delta: -8,
        positive: false,
      });
    }
  }

  // EQUIPMENTS — only scored when the user marked them as must-have.
  const descBag = `${listing.title ?? ""} ${listing.description ?? ""}`;
  for (const required of [
    profile.must_have_elevator,
    profile.must_have_balcony,
    profile.must_have_parking,
    profile.must_have_cave,
  ]) {
    if (required !== 1) continue;
    if (consider(true, hasDesc)) gain(8);
  }
  applyEquipment(rules, "Ascenseur", profile.must_have_elevator === 1, descBag, hasDesc, EQ_ELEVATOR);
  applyEquipment(rules, "Balcon / terrasse", profile.must_have_balcony === 1, descBag, hasDesc, EQ_BALCONY);
  applyEquipment(rules, "Parking", profile.must_have_parking === 1, descBag, hasDesc, EQ_PARKING);
  applyEquipment(rules, "Cave", profile.must_have_cave === 1, descBag, hasDesc, EQ_CAVE);

  // FLOOR — only matters if the user set a min or a max.
  if (profile.floor_min !== null || profile.floor_max !== null) consider(true, hasDesc);
  const floor = extractFloor(descBag);
  if (floor !== null && (profile.floor_min !== null || profile.floor_max !== null)) {
    gain(6);
    if (profile.floor_min !== null && floor < profile.floor_min) {
      rules.push({
        rule: `Étage trop bas (${formatFloor(floor)}, min ${profile.floor_min})`,
        delta: -15,
        positive: false,
      });
    } else if (profile.floor_max !== null && floor > profile.floor_max) {
      rules.push({
        rule: `Étage trop haut (${formatFloor(floor)}, max ${profile.floor_max})`,
        delta: -8,
        positive: false,
      });
    } else {
      rules.push({
        rule: `Étage dans la fourchette (${formatFloor(floor)})`,
        delta: 6,
        positive: true,
      });
    }
  }

  // Aggregate
  // Les bonus sont ramenés à l'échelle du gain maximal possible (au moins 50) :
  // une annonce qui coche tout monte vers 100, et les pénalités, elles, gardent
  // leur poids plein. Sans cela, une recherche détaillée faisait dépasser +50 de
  // bonus et saturait la note à 100 malgré plusieurs points faibles.
  const positives = rules.reduce((acc, r) => acc + Math.max(0, r.delta), 0);
  const negatives = rules.reduce((acc, r) => acc + Math.min(0, r.delta), 0);
  const scaledPositives = (positives * 50) / Math.max(50, maxGain);
  const aggregated = Math.max(0, Math.min(100, Math.round(50 + scaledPositives + negatives)));
  const score = killed ? 0 : aggregated;

  // Confiance ∈ [0,1] : 1 si aucun critère posé, sinon part des critères évaluables.
  const confidence = criteriaSet === 0 ? 1 : criteriaEval / criteriaSet;
  const priceUnknown = !!profile.price_max && listing.price == null;

  let recommendation: ScoreReasons["recommendation"];
  if (score >= 80) recommendation = "to_contact_fast";
  else if (score >= 65) recommendation = "interesting";
  else if (score >= 45) recommendation = "average";
  else recommendation = "ignore";

  // Garde-fou honnêteté : ne JAMAIS dire « à contacter vite » sur données partielles
  // (carte LBC, beaucoup de nuls) ou sans prix connu — on ouvre l'annonce d'abord.
  // Le kill switch (score 0) n'est pas concerné.
  if (recommendation === "to_contact_fast" && !killed && (confidence < 0.5 || priceUnknown)) {
    recommendation = "interesting";
    rules.push({
      rule: priceUnknown
        ? `Prudence : prix inconnu, ouvrez l'annonce pour confirmer`
        : `Prudence : données partielles, ouvrez l'annonce pour confirmer`,
      delta: 0,
      positive: false,
    });
  }

  const reasons: ScoreReasons = {
    positive: rules.filter((r) => r.positive).map((r) => r.rule),
    negative: rules.filter((r) => !r.positive).map((r) => r.rule),
    recommendation,
    breakdown: rules.map((r) => ({ rule: r.rule, delta: r.delta })),
    confidence: Math.round(confidence * 100) / 100,
  };
  return { score, reasons };
}

export function recommendationLabel(r: ScoreReasons["recommendation"]): {
  text: string;
  className: string;
} {
  switch (r) {
    case "to_contact_fast":
      return { text: "À contacter vite", className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40" };
    case "interesting":
      return { text: "Intéressant", className: "bg-violet-500/15 text-violet-300 border-violet-500/40" };
    case "average":
      return { text: "Moyen", className: "bg-amber-500/15 text-amber-300 border-amber-500/40" };
    case "ignore":
      return { text: "À ignorer", className: "bg-zinc-700/40 text-zinc-400 border-zinc-600/40" };
  }
}
