import { MESSAGES } from "@/lib/exemples";
import { TitreSection } from "@/components/ui/TitreSection";
import { MessagesTons } from "@/components/sections/MessagesTons";

/**
 * Les messages que Terouva écrit. Vague 3 du pôle Design (11 décembre,
 * docs/design/VAGUE-3.md), corrigée après les deux critiques : une seule
 * lettre, large (60 % de la page) et lisible en entier, et trois pastilles de
 * ton au-dessus qui changent la lettre. Les lettres latérales rognées sont
 * parties : elles se lisaient comme des déchets, pas comme un choix.
 *
 * Par défaut, la lettre de Yanis (ton chaleureux) : celle de Camille est déjà
 * dans la fenêtre de l'app, plus haut.
 *
 * Ce ne sont pas des avis de clients : le produit n'est pas sorti, et inventer
 * des témoignages tromperait les visiteurs. Ce sont les brouillons produits par
 * le moteur pour trois profils, un par ton, recopiés tels quels. On montre le
 * travail, pas un compliment.
 */
// Ordre des pastilles : chaleureux, direct, professionnel.
const LETTRES = [MESSAGES[1], MESSAGES[0], MESSAGES[2]].filter(Boolean);

export function Messages() {
  return (
    <section id="messages" aria-labelledby="messages-titre" className="messages monde-papier scroll-mt-20">
      <div className="cadre">
        <TitreSection
          id="messages-titre"
          titre="Un message qui donne envie"
          accent="de vous répondre."
        />
        <p className="mx-auto mt-5 max-w-[38rem] text-center text-[17px] leading-relaxed text-ink-2 lg:text-[18px]">
          Qui vous êtes, vos revenus, votre garant, quand vous pouvez visiter : tout ce que le
          propriétaire veut savoir, en quelques lignes.
        </p>
        <MessagesTons lettres={LETTRES} depart={0} />
      </div>
    </section>
  );
}
