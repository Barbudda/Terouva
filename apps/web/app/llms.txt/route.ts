import {
  BLOG,
  PILIERS,
  articlesDuPilier,
  cheminArticle,
  cheminPilier,
  piliersAvecPage,
  piliersHabites,
} from "@/lib/blog";
import { GUIDES, OUTILS } from "@/lib/catalogue";
import { TARIF } from "@/lib/content";
import { DEFINITION_TEROUVA, getSiteUrl } from "@/lib/site";

/**
 * Tous les articles publiés, rangés par pilier, avec leur date. La section ne
 * listait que les dix derniers : un assistant qui lit ce fichier ignorait
 * alors plus de quatre-vingt-dix pages, toutes sourcées. Rien tant que le blog
 * est vide : une section sans entrée annoncerait un contenu qui n'existe pas.
 */
function sectionArticles(base: string): string {
  const piliers = piliersHabites();
  if (piliers.length === 0) return "";
  const avecPage = new Set(piliersAvecPage());
  const blocs = piliers.map((p) => {
    const lien = avecPage.has(p) ? ` ([tous les articles](${base}${cheminPilier(p)}))` : "";
    const lignes = articlesDuPilier(p).map(
      (a) => `- [${a.titre}](${base}${cheminArticle(a)}) (${a.publieLe}) : ${a.description}`,
    );
    return `### ${PILIERS[p]}${lien}\n\n${lignes.join("\n")}`;
  });
  // L'intitulé garde « Articles récents » : `lib/blog.test.ts` s'en sert pour savoir si la
  // rubrique est ouverte.
  return `## Articles récents et anciens, par thème\n\n${blocs.join("\n\n")}\n\n`;
}

/**
 * `llms.txt` : une description du site en texte clair, pour les assistants qui
 * répondent aux questions à la place d'un moteur de recherche.
 *
 * Ce n'est pas un standard imposé, et aucun assistant ne garantit le lire. Mais
 * le fichier ne coûte rien, il dit en une page ce que fait Terouva et où sont
 * les sources, et il évite qu'un assistant décrive l'outil de travers. On n'y
 * écrit que des choses vraies : un fichier qui gonfle le produit se retourne
 * contre lui dès qu'un lecteur vérifie.
 */
export const dynamic = "force-static";

export function GET() {
  const base = getSiteUrl();

  const corps = `# Terouva

> ${DEFINITION_TEROUVA}

## État du produit

L'application n'est pas encore ouverte au public (décembre 2026). Une liste
d'attente prévient de l'ouverture.

Prix : ${TARIF.premierMois} le premier mois, puis ${TARIF.parMois} par mois. Les inscrits
de la liste d'attente paient ${TARIF.remise} de moins sur leurs trois premiers mois
(${TARIF.premierMoisRemise} le premier, ${TARIF.parMoisRemise} les deux suivants). Les outils de ce site (générateur de
message, checklist de dossier, calculateur de loyer) restent gratuits et sans inscription.

## Ce que Terouva ne fait pas

- Il ne consulte pas les sites d'annonces à la place de l'utilisateur et ne les requête jamais.
- Il n'envoie aucun message automatiquement : l'humain relit, colle et envoie lui-même.
- Il ne demande ni compte ni mot de passe de site d'annonces.
- Il n'a aucun lien avec Leboncoin ni avec un autre site d'annonces.

## Outils gratuits, sans inscription

${OUTILS.map((o) => `- [${o.titre}](${base}${o.chemin}) : ${o.description}`).join("\n")}

## Guides

${GUIDES.map(
  (g) =>
    `- [${g.titre}](${base}${g.chemin}) : ${g.description}${
      g.sources?.length ? ` Sources : ${g.sources.map((s) => s.url).join(", ")}.` : ""
    }`,
).join("\n")}

${sectionArticles(base)}## Pages

- [Accueil](${base}/)
- [Outils gratuits](${base}/outils)
- [Guides](${base}/guides)
${piliersHabites().length > 0 ? `- [Blog](${base}${BLOG})\n` : ""}- [Confidentialité](${base}/confidentialite)
- [Mentions légales](${base}/mentions-legales)

## Contact

Terouva est édité par Blue Lake Dev, entreprise individuelle de Hugo Moëne (voir les
mentions légales). Les informations juridiques citées dans les guides renvoient
à service-public.gouv.fr et à Légifrance ; vérifier la version en vigueur avant de s'en servir.
`;

  return new Response(corps, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
