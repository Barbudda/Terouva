import Link from "next/link";
import { OUTILS } from "@/lib/catalogue";
import { MESSAGES } from "@/lib/exemples";
import { MULTIPLE_USAGE, formatEuros } from "@/lib/loyer";
import { TitreSection } from "@/components/ui/TitreSection";

/**
 * Ce qui sert déjà, gratuitement. Vague 3 du pôle Design (11 décembre,
 * docs/design/VAGUE-3.md, maquette validée par Hugo) : chaque carte montre ce
 * que l'outil produit (la liste cochée, le message et ses tons, le montant du
 * loyer), et son nom dessous. Avant, trois vignettes de dossier identiques en
 * forme : l'air d'un modèle tout fait, et rien à comprendre sans lire.
 *
 * Les aperçus ne sont pas des captures inventées : les pièces sont celles de
 * la checklist (décret du 5 novembre 2015), le message est le brouillon
 * « chaleureux » de lib/exemples.ts, le montant sort de la même règle que le
 * calculateur (MULTIPLE_USAGE).
 */
export function Outils() {
  return (
    <section id="outils" aria-labelledby="outils-titre" className="outils monde-papier scroll-mt-20">
      <div className="cadre">
        <TitreSection id="outils-titre" titre="Votre message et votre dossier," accent="gratuitement." />

        <ul className="outils-cartes">
          {OUTILS.map((o) => (
            <li key={o.chemin}>
              <Link href={o.chemin} className="outils-carte">
                <span className="outils-apercu" aria-hidden>
                  <Apercu chemin={o.chemin} />
                </span>
                <span className="outils-nom">{o.court}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center">
          <Link href="/outils" className="outils-tous">
            Tous les outils
          </Link>
        </p>
      </div>
    </section>
  );
}

/** Le résultat de chaque outil, en miniature. Décor : le nom de la carte suffit au lecteur d'écran. */
function Apercu({ chemin }: { chemin: string }) {
  if (chemin.includes("dossier")) return <ApercuDossier />;
  if (chemin.includes("message")) return <ApercuMessage />;
  return <ApercuLoyer />;
}

const PIECES: { libelle: string; etat: "oui" | "non" | "interdit" }[] = [
  { libelle: "Pièce d'identité", etat: "oui" },
  { libelle: "Trois derniers bulletins de salaire", etat: "oui" },
  { libelle: "Avis d'imposition", etat: "non" },
  { libelle: "Relevé de compte : interdit", etat: "interdit" },
];

function ApercuDossier() {
  return (
    <span className="flex flex-col gap-3 text-[16px] text-ink">
      {PIECES.map((p) => (
        <span key={p.libelle} className="outils-piece" data-etat={p.etat}>
          <span className="outils-case">
            {p.etat === "oui" && (
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m3.5 8.5 3 3 6-7" />
              </svg>
            )}
            {p.etat === "interdit" && (
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="m4.5 4.5 7 7m0-7-7 7" />
              </svg>
            )}
          </span>
          {p.libelle}
        </span>
      ))}
    </span>
  );
}

/** Le brouillon « chaleureux » : sa salutation et sa première phrase, entières. */
const CHALEUREUX = MESSAGES.find((m) => m.ton === "Chaleureux");
const TONS = ["Chaleureux", "Direct", "Professionnel"] as const;

function ApercuMessage() {
  // « Bonjour,\n\nJe viens… » devient une seule phrase entière : « Bonjour, je
  // viens… le calme. » Pas de points de suspension : l'aperçu ne coupe rien.
  const [salut = "", phrase = ""] = CHALEUREUX?.texte.split("\n\n") ?? [];
  const debut = `${salut} ${phrase.charAt(0).toLowerCase()}${phrase.slice(1)}`;
  return (
    <span className="flex flex-col gap-4">
      <span className="flex flex-wrap gap-1.5">
        {TONS.map((t, i) => (
          <span key={t} className="outils-ton" data-actif={i === 0 || undefined}>
            {t}
          </span>
        ))}
      </span>
      <span className="font-serif text-[16px] leading-[1.55] text-ink">{debut}</span>
    </span>
  );
}

/** Le revenu de Camille, l'exemple de la page, divisé par le repère d'usage. */
const REVENU_EXEMPLE = 2400;

function ApercuLoyer() {
  return (
    <span className="flex flex-col gap-1.5">
      <span className="text-[16px] text-ink-2">Avec {formatEuros(REVENU_EXEMPLE)} net par mois</span>
      <span className="text-[56px] leading-none font-black whitespace-nowrap tracking-[-0.03em] text-ink">
        {formatEuros(REVENU_EXEMPLE / MULTIPLE_USAGE)}
      </span>
      <span className="text-[16px] text-ink-2">de loyer, le repère des trois fois le loyer</span>
    </span>
  );
}
