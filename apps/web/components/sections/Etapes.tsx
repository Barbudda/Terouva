import Image from "next/image";
import { PARCOURS } from "@/lib/content";
import { ANNONCES, DECOMPOSITION, EXEMPLES_ACCUEIL } from "@/lib/exemples";
import { TitreSection } from "@/components/ui/TitreSection";
import { EtapesOnglets } from "./EtapesOnglets";

/** L'annonce de la démonstration, celle qu'on ouvre et à laquelle on répond. */
const { annonce: A, message: M } = EXEMPLES_ACCUEIL[0];

/**
 * La liste du jour : l'annonce ouverte, puis deux que le tri écarte. Les sites
 * sont posés ici, les annonces d'exemple n'en ont pas ; les verdicts sont les
 * libellés d'interface de la maquette du 11 décembre.
 */
const LISTE = [
  { annonce: A, site: { id: "leboncoin", nom: "Leboncoin" }, verdict: "Vaut le coup", ton: "bon" },
  { annonce: ANNONCES[4], site: { id: "pap", nom: "PAP" }, verdict: "Trop petit", ton: "neutre" },
  { annonce: ANNONCES[5], site: { id: "seloger", nom: "SeLoger" }, verdict: "Hors budget", ton: "non" },
] as const;

/** Les trois raisons montrées sous le verdict : budget, quartier, surface. */
const RAISONS = DECOMPOSITION.lignes.filter((l) =>
  ["Prix dans le budget", "Ville correspondante", "Surface suffisante"].includes(l.critere),
);

/** Le brouillon réel, sans le numéro de téléphone de la signature. */
const LETTRE = M.texte.replace(/\n0\d[\d ]+$/, "").split("\n\n");

const euros = (n: number) => `${n.toLocaleString("fr-FR")} €`;

/**
 * Le récit produit, vague 3 du pôle Design (11 décembre, docs/design/VAGUE-3.md).
 *
 * La vague 2 posait une petite carte au milieu d'un grand cadre vide : on ne
 * voyait jamais le produit. Ici, comme la fenêtre centrale de FanClaw, une
 * grande fenêtre de l'app en trois zones (les annonces du jour, l'annonce
 * ouverte avec son verdict, le message prêt). Les quatre onglets ne changent
 * plus d'écran : ils éclairent la zone de leur étape et atténuent les autres,
 * si bien que l'app entière reste lisible et que l'œil suit le chemin.
 *
 * La section est un composant serveur : la fenêtre est rendue ici, en HTML.
 * Seule la rangée d'onglets (`EtapesOnglets`) vit dans le navigateur ; elle
 * reçoit la fenêtre en enfant et pose l'étape active en attribut.
 */
export function Etapes() {
  const etapes = PARCOURS.etapes.map((e) => ({
    nom: e.nom,
    // Une phrase par étape : la seconde de la dernière est coupée (journal v2-etapes).
    phrase: e.texte.split(". ")[0].replace(/\.?$/, "."),
  }));

  return (
    <section id="fonctions" aria-labelledby="etapes-titre" className="etapes monde-papier scroll-mt-20">
      <div className="cadre">
        <TitreSection
          id="etapes-titre"
          etiquette="Ce que fait Terouva"
          titre="De l'alerte à votre réponse,"
          accent="sans y passer la soirée."
        />

        <EtapesOnglets etapes={etapes}>
          <div className="app-fenetre">
            <div className="app-barre" aria-hidden>
              <span className="app-barre-point" />
              <span className="app-barre-point" />
              <span className="app-barre-point" />
              <span className="app-barre-adresse">terouva.com/app</span>
            </div>

            <div className="app-zones">
              {/* 1. Les annonces arrivées : l'alerte. */}
              <div className="app-zone app-zone--liste">
                <p className="app-etiquette flex items-center gap-2.5">
                  <span className="pouls" aria-hidden />
                  Annonces du jour
                </p>
                <ul className="app-liste">
                  {LISTE.map(({ annonce, site, verdict, ton }, i) => (
                    <li key={annonce.titre} data-site={site.id} className="app-annonce" data-ouverte={i === 0 || undefined}>
                      <p className="app-annonce-tete">
                        <span className="app-annonce-site">{site.nom}</span>
                        <span>{annonce.publie}</span>
                      </p>
                      <p className="app-annonce-titre">{annonce.titre}</p>
                      <p className="app-annonce-pied">
                        <span className="app-annonce-prix">{euros(annonce.prix)}</span>
                        <span className="app-verdict" data-ton={ton}>
                          {verdict}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2. L'annonce ouverte : le verdict et ce qui le fait. */}
              <div className="app-zone app-zone--detail">
                <div className="app-detail-tete">
                  {/* La photo de l'annonce, comme dans l'app ; décorative, le titre dit déjà le logement. */}
                  <div className="app-detail-vignette" aria-hidden>
                    <Image src="/guides/etat-des-lieux.jpg" alt="" width={1600} height={1000} sizes="8.25rem" className="absolute inset-0 size-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="app-detail-source">
                      Leboncoin · {A.publie} · {A.auteur}
                    </p>
                    <p className="app-detail-titre">{A.titre}</p>
                    <p className="app-detail-prix">
                      {euros(A.prix)}
                      <span> / mois</span>
                    </p>
                  </div>
                </div>
                <p className="app-detail-verdict">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="size-5.5" aria-hidden>
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                  Vaut le coup
                </p>
                <ul className="app-raisons">
                  {RAISONS.map((r) => (
                    <li key={r.critere}>
                      <span>{r.critere}</span>
                      <span className="app-raison-detail">{r.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Le message prêt, puis l'envoi qui reste le vôtre. */}
              <div className="app-zone app-zone--message">
                <p className="app-etiquette">Votre message · ton {M.ton.toLowerCase()}</p>
                <div className="app-lettre">
                  {LETTRE.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {/* Des boutons dessinés : la démonstration ne copie ni n'ouvre rien. */}
                <div className="app-actions" aria-hidden>
                  <span className="app-action app-action--plein">Copier le message</span>
                  <span className="app-action">Ouvrir l&apos;annonce</span>
                </div>
              </div>
            </div>
          </div>
        </EtapesOnglets>

        <p className="etapes-suite">
          <a href="#inscription" className="bouton bouton--accent etapes-bouton">
            Être prévenu
          </a>
        </p>
      </div>
    </section>
  );
}
