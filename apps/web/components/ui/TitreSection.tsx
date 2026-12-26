import { cn } from "@/lib/utils";

/**
 * Le titre de toutes les sections de l'accueil après le hero (vague 2 du pôle
 * Design, docs/design/VAGUE-2.md). Une première ligne très grasse, une seconde
 * en couleur, et rien au-dessus : pas de surtitre (Hugo, 26 décembre).
 * Le style vit dans globals.css (`.titre-section`) et suit le monde de la
 * section : sur crème, l'orange s'assombrit tout seul (`.monde-papier`).
 */
export function TitreSection({
  id,
  titre,
  accent,
  aligne = "centre",
  className,
}: {
  id?: string;
  titre: string;
  accent?: string;
  aligne?: "centre" | "gauche";
  className?: string;
}) {
  return (
    <div className={cn(aligne === "centre" && "mx-auto text-center", "max-w-6xl", className)}>
      <h2 id={id} className="titre-section text-ink">
        {titre}
        {accent && <span className="titre-section__accent">{accent}</span>}
      </h2>
    </div>
  );
}
