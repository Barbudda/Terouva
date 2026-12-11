import Image from "next/image";
import { FAQ_ITEMS, SIGNUP, TARIF } from "@/lib/content";
import { BandeNuit } from "@/components/layout/coquilles/BandeNuit";
import { Questions } from "@/components/ui/Questions";
import { TitreSection } from "@/components/ui/TitreSection";
import { WaitlistForm } from "@/components/ui/WaitlistForm";

/**
 * La fin de l'accueil, en deux temps. Vague 3 du pôle Design (11 décembre,
 * docs/design/VAGUE-3.md, maquette validée par Hugo).
 *
 * D'abord les questions, posées à même le crème : une liste centrée à filets
 * fins, un « + » orange par question. La boîte sombre de la vague 2 coupait la
 * page en deux sans rien dire de plus. Le texte complet des réponses reste dans
 * le DOM (le `<details>` suffit) : le balisage `FAQPage` exige que la réponse
 * affichée soit la réponse balisée.
 *
 * Puis la clôture, seconde et dernière bande nuit : le prix en chiffre géant,
 * le titre, le formulaire en pilule, et une seule ligne dessous (la remise des
 * inscrits, puis les deux réassurances). Le seul geste possible est de laisser
 * son adresse ; le succès ouvre toujours le billet (`WaitlistForm`).
 */
export function Inscription() {
  return (
    <>
      <section id="questions" aria-labelledby="questions-titre" className="accueil-questions monde-papier plein-cadre">
        <div className="cadre">
          <TitreSection id="questions-titre" titre="Avant de vous" accent="inscrire." />
          <Questions
            questions={FAQ_ITEMS}
            titre={null}
            ouvrirPremiere
            grand
            className="mx-auto mt-10 max-w-[51.25rem] lg:mt-12"
          />
        </div>
      </section>

      {/* `isolate` : le fond photo (z-index -1) reste au-dessus du bleu nuit de la bande. */}
      <BandeNuit id="inscription" className="arrivee relative isolate overflow-hidden scroll-mt-20">
        <div className="arrivee-fond" aria-hidden>
          <Image src="/guides/facade-1.jpg" alt="" width={1600} height={1000} sizes="100vw" className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="cadre py-10 lg:py-12">
          {/* Le prix en chiffre héros, au-dessus du titre, comme les chiffres
              géants de la référence ; la suite du tarif en une ligne dessous. */}
          <p className="tarif monte">
            <span className="tarif-chiffre">{TARIF.premierMois}</span>
            <span className="tarif-suite">
              le premier mois, puis <strong>{TARIF.parMois}</strong> par mois
            </span>
          </p>
          <TitreSection
            titre={SIGNUP.titleLead}
            accent={SIGNUP.titleTail}
            className="arrivee-tete monte mt-8 lg:mt-10"
          />
          <div
            className="monte mx-auto mt-8 max-w-[46rem] text-center lg:mt-10"
            style={{ "--decalage": 1 } as React.CSSProperties}
          >
            <WaitlistForm
              dark
              avant={
                <>
                  Sur la liste d&apos;attente : <strong>−{TARIF.remise}</strong> sur vos trois
                  premiers mois
                </>
              }
            />
          </div>
        </div>
      </BandeNuit>
    </>
  );
}
