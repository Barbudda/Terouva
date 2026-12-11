import Image from "next/image";
import { PLATEFORMES } from "@/lib/content";
import { TitreSection } from "@/components/ui/TitreSection";

/**
 * Les sites où l'on cherche, juste sous le plein cadre. Vague 3 du pôle Design
 * (11 décembre, docs/design/VAGUE-3.md) : un titre géant et les huit icônes en
 * grand, rien d'autre. La carte qui disait les gains du site choisi redisait
 * les étapes en petit, juste avant la section qui les montre en grand : elle
 * est partie, et avec elle les onglets. La section redevient un composant
 * serveur.
 *
 * Les icônes officielles ont été relevées le 11 novembre dans la balise
 * `apple-touch-icon` de chaque site (`public/plateformes/`). Le pied de page
 * dit que Terouva n'a de lien avec aucun d'eux.
 */
export function Plateformes() {
  return (
    <section
      id="plateformes"
      aria-labelledby="plateformes-titre"
      className="plateformes monde-papier scroll-mt-20"
    >
      <div className="cadre">
        <TitreSection id="plateformes-titre" titre={PLATEFORMES.titre} />

        <ul className="plateformes-icones">
          {PLATEFORMES.liste.map((s) => (
            <li key={s.id} data-site={s.id} className="plateformes-site">
              <span className="plateformes-tuile">
                {/* Le nom est écrit dessous : l'image est décorative. */}
                <Image src={s.icone} alt="" width={180} height={180} unoptimized className="plateformes-icone" />
              </span>
              <span className="plateformes-nom">{s.nom}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
