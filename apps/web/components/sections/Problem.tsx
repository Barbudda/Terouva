import Image from "next/image";
import type { CSSProperties } from "react";
import { PROBLEM } from "@/lib/content";
import { Mosaique } from "@/components/layout/coquilles/Mosaique";

/** « Vous répondez dès l'alerte. » devient « …, vous répondez dès l'alerte. » */
const enSuite = (phrase: string) => phrase.charAt(0).toLowerCase() + phrase.slice(1);

/**
 * 64,3 % des candidats contactent l'annonceur dans l'heure (Enquêtes leboncoin
 * immo 2026, 852 locataires, relu le 4 novembre ; docs/commerce/MESSAGE.md).
 * Arrondi à l'entier, comme le chiffre de la maquette.
 */
const CHIFFRE = 64;

/**
 * Les annonces qui tombent pendant qu'on lit le chiffre : des exemples, comme
 * la liste de la fenêtre de l'app, sur les photos déjà servies par les guides.
 * Tailles inégales et un décalage sur deux (signal n°17 : jamais de cartes
 * identiques en rang).
 */
const ANNONCES_RUBAN = [
  { src: "/guides/etat-des-lieux.jpg", alt: "Séjour vide et lumineux, parquet et grandes fenêtres", site: "Leboncoin", publie: "il y a 1 min", titre: "T2 lumineux avec balcon, Croix-Rousse", prix: "890 €", largeur: "18rem", hauteur: "22rem" },
  { src: "/guides/facade-2.jpg", alt: "Immeuble haussmannien d'angle, balcons en fer forgé", site: "SeLoger", publie: "il y a 4 min", titre: "T3 haussmannien, Paris 17e", prix: "1 480 €", largeur: "15rem", hauteur: "19rem", decalage: "2rem" },
  { src: "/guides/facade-4.jpg", alt: "Façade rose aux volets ouverts sur une cour", site: "PAP", publie: "il y a 6 min", titre: "Studio sur cour, Montmartre", prix: "760 €", largeur: "17rem", hauteur: "21rem" },
  { src: "/guides/facade-3.jpg", alt: "Immeuble en pierre de taille derrière les arbres", site: "Bien'ici", publie: "il y a 9 min", titre: "T2 avec balcon filant, Paris 16e", prix: "1 290 €", largeur: "16rem", hauteur: "20rem", decalage: "1rem" },
  { src: "/guides/preavis-location.jpg", alt: "Cartons de déménagement et plantes dans un salon", site: "La Carte des Colocs", publie: "il y a 12 min", titre: "Chambre en colocation, Villeurbanne", prix: "480 €", largeur: "18rem", hauteur: "22rem" },
  { src: "/guides/facade-1.jpg", alt: "Toits en zinc et lucarnes au soleil couchant", site: "Leboncoin", publie: "il y a 15 min", titre: "Studio sous les toits, Paris 8e", prix: "690 €", largeur: "15rem", hauteur: "19rem", decalage: "2rem" },
];

/**
 * Le temps gagné, en bande nuit. Vague 3 du pôle Design (11 décembre,
 * docs/design/VAGUE-3.md) : un seul chiffre géant, deux lignes, la source,
 * puis le bouton « Être prévenu », le même que sous la fenêtre de l'app.
 * Les deux colonnes de la vague 2 (le texte en cadre, l'exemple en verre)
 * faisaient deux points focaux ; il n'en reste qu'un, comme les « 48 h
 * gagnées » de FanClaw.
 *
 * Sous le bouton, le ruban d'annonces (Hugo, 11 décembre) : pendant que
 * 64 % des candidats écrivent dans l'heure, les annonces continuent de tomber.
 * Il passe sous le chiffre, jamais à côté, pour ne pas lui voler le focus.
 *
 * Le `h2` porte le chiffre et la phrase : un lecteur d'écran lit « 64 % des
 * candidats écrivent dans l'heure. »
 */
export function Problem() {
  return (
    <section id="gains" aria-labelledby="gains-titre" className="temps scroll-mt-20">
      <div className="cadre temps-corps">
        <p className="etiquette-section">{PROBLEM.eyebrow}</p>
        <h2 id="gains-titre" className="temps-titre">
          <span className="temps-chiffre">
            {CHIFFRE}
            <span className="temps-pourcent">&#8239;%</span>
          </span>
          <span className="temps-phrase">des candidats {PROBLEM.titreTail}</span>
        </h2>
        <p className="temps-gain">
          {PROBLEM.vie.avec.nom}, {enSuite(PROBLEM.vie.avec.titre)}
        </p>
        {/* Le chiffre se vérifie en un clic : c'est ce qui le distingue d'une accroche. */}
        <a href={PROBLEM.source.href} target="_blank" rel="noopener noreferrer" className="lien temps-source">
          Source : {PROBLEM.source.label}
        </a>
        <a href="#inscription" className="bouton bouton--accent etapes-bouton temps-bouton">
          Être prévenu
        </a>
      </div>

      <Mosaique
        className="temps-ruban"
        ariaLabel="Exemples d'annonces reçues"
        tuiles={ANNONCES_RUBAN.map((a) => (
          <li
            key={a.titre}
            className="ruban-fiche ruban-annonce-fiche"
            style={{ "--largeur": a.largeur, "--hauteur": a.hauteur, "--decalage": a.decalage ?? "0" } as CSSProperties}
          >
            <div className="ruban-annonce-photo">
              <Image src={a.src} alt={a.alt} width={1600} height={1000} sizes="18rem" className="absolute inset-0 size-full object-cover" />
              <span className="ruban-annonce-publie">
                <span className="pouls" aria-hidden />
                {a.publie}
              </span>
            </div>
            <div className="ruban-annonce-corps">
              <p className="ruban-annonce-site">{a.site}</p>
              <p className="ruban-annonce-titre">{a.titre}</p>
              <p className="ruban-annonce-prix">
                {a.prix} <span>/ mois</span>
              </p>
            </div>
          </li>
        ))}
      />
    </section>
  );
}
