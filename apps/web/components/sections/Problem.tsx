import { PROBLEM } from "@/lib/content";

/** « Vous répondez dès l'alerte. » devient « …, vous répondez dès l'alerte. » */
const enSuite = (phrase: string) => phrase.charAt(0).toLowerCase() + phrase.slice(1);

/**
 * 64,3 % des candidats contactent l'annonceur dans l'heure (Enquêtes leboncoin
 * immo 2026, 852 locataires, relu le 4 novembre ; docs/commerce/MESSAGE.md).
 * Arrondi à l'entier, comme le chiffre de la maquette.
 */
const CHIFFRE = 64;

/**
 * Le temps gagné, en bande nuit. Vague 3 du pôle Design (11 décembre,
 * docs/design/VAGUE-3.md) : un seul chiffre géant, deux lignes, la source,
 * puis le bouton « Être prévenu », le même que sous la fenêtre de l'app.
 * Les deux colonnes de la vague 2 (le texte en cadre, l'exemple en verre)
 * faisaient deux points focaux ; il n'en reste qu'un, comme les « 48 h
 * gagnées » de FanClaw.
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
    </section>
  );
}
