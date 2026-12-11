import { MESSAGES, type MessageExemple } from "@/lib/exemples";
import { TitreSection } from "@/components/ui/TitreSection";

/**
 * Les messages que Terouva écrit. Vague 3 du pôle Design (11 décembre,
 * docs/design/VAGUE-3.md, maquette validée par Hugo) : la lettre du milieu est
 * grande et se lit en entier, de « Bonjour » à la signature ; les deux autres
 * sont posées derrière, inclinées, et ne montrent que leur début. Avant, les
 * trois étaient petites et rognées : aucune ne se lisait.
 *
 * Ce ne sont pas des avis de clients : le produit n'est pas sorti, et inventer
 * des témoignages tromperait les visiteurs. Ce sont les brouillons produits par
 * le moteur pour trois profils, un par ton, recopiés tels quels. On montre le
 * travail, pas un compliment.
 */
const [DEVANT, ...DERRIERE] = MESSAGES.slice(0, 3);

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

        {/* La scène : la lettre lisible au centre, deux débuts de lettre derrière
            (décor, masqués aux lecteurs d'écran : leur texte redirait la même
            chose). Sur téléphone, la lettre du milieu seule. */}
        <div className="messages-scene">
          {DERRIERE.map((m, i) => (
            <Lettre key={m.annonce} message={m} cote={i === 0 ? "gauche" : "droite"} />
          ))}
          <Lettre message={DEVANT} cote="centre" />
        </div>
      </div>
    </section>
  );
}

/** « Cordialement,\nCamille Martin\n06… » : le nom est la ligne qui suit la formule. */
function expediteur(texte: string) {
  const dernier = texte.split("\n\n").at(-1) ?? "";
  return dernier.split("\n")[1] ?? "";
}

function Lettre({
  message,
  cote,
}: {
  message: MessageExemple;
  cote: "centre" | "gauche" | "droite";
}) {
  const devant = cote === "centre";
  return (
    <article
      className="messages-lettre"
      data-cote={cote}
      aria-hidden={devant ? undefined : true}
      aria-label={devant ? `Exemple de message écrit par Terouva, ton ${message.ton.toLowerCase()}` : undefined}
    >
      <header className="flex items-baseline justify-between gap-4">
        <span className="truncate text-[18px] font-extrabold tracking-[-0.01em] text-ink">
          {expediteur(message.texte)}
        </span>
        <span className="etiquette-section shrink-0">Ton {message.ton.toLowerCase()}</span>
      </header>
      {/* Un paragraphe par bloc, à 8 px d'écart au lieu d'une ligne blanche :
          la lettre garde ses respirations et tient entière dans l'écran. */}
      <div className="messages-texte">
        {message.texte.split("\n\n").map((bloc) => (
          <p key={bloc} className="whitespace-pre-line">
            {bloc}
          </p>
        ))}
      </div>
    </article>
  );
}
