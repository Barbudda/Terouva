import { article } from "@/lib/blog-format";

export default article({
  slug: "changer-de-garant-en-cours-de-bail",
  titre: "Changer de garant en cours de bail : comment faire",
  // Titre repris de la Search Console (15/10 au 12/11) : « peut on changer de garant en cours de bail ».
  titreSeo: "Peut-on changer de garant en cours de bail ?",
  description:
    "Oui, avec l'accord du propriétaire. Ce que peut faire un garant qui veut partir, comment proposer un remplaçant, et que faire sans garant du tout.",
  chapeau:
    "On peut changer de garant en cours de bail, mais avec l'accord du propriétaire : l'acte de cautionnement lie le garant à lui, pas à vous. Si l'acte fixe une durée, le garant ne peut pas partir avant son terme. Sans durée, il peut résilier, avec effet à la fin du bail. Proposer un remplaçant aide à l'obtenir.",
  publieLe: "2026-11-04",
  modifieLe: "2026-12-09",
  misesAJour: [{ le: "2026-12-09", quoi: "réponse ajoutée sur le nouvel acte de cautionnement." }],
  pilier: "C",
  format: "cas-pratique",
  guidePilier: "/guides/garant-caution",
  guidesLies: ["/guides/louer-sans-garant", "/guides/garantie-visale"],
  statut: "publie",
  requete: "changement de garant en cours de bail",
  faits: [
    {
      fait: "La caution s'engage par un acte écrit envers le propriétaire",
      valeur: "acte de cautionnement envers le propriétaire",
      source: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31267",
      titreSource: "Service-public.gouv.fr · Caution du locataire ou du colocataire",
      releveLe: "2026-11-04",
      citation: "s'engage à payer les dettes faites par le locataire ou le colocataire à l'égard du propriétaire du logement",
    },
    {
      fait: "Quand l'acte fixe une durée, la caution ne peut pas résilier",
      valeur: "pas de résiliation si une durée est fixée",
      source: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31267",
      titreSource: "Service-public.gouv.fr · Caution du locataire ou du colocataire",
      releveLe: "2026-11-04",
      citation: "Quand une durée précise est indiquée dans l'acte de cautionnement, la caution ne peut pas résilier son engagement",
    },
    {
      fait: "Sans durée, la caution peut résilier à tout moment, avec effet à l'expiration du bail",
      valeur: "résiliation avec effet à l'expiration du bail",
      source: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31267",
      titreSource: "Service-public.gouv.fr · Caution du locataire ou du colocataire",
      releveLe: "2026-11-04",
      citation: "La caution peut faire cette démarche à tout moment, mais cette résiliation ne prend effet qu'à l'expiration du bail",
    },
    {
      fait: "La caution qui résilie reste tenue des dettes nées pendant le bail",
      valeur: "dettes nées pendant le bail",
      source: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31267",
      titreSource: "Service-public.gouv.fr · Caution du locataire ou du colocataire",
      releveLe: "2026-11-04",
      citation: "la caution qui résilie son engagement reste obligée de payer les dettes locatives faites durant le bail",
    },
    {
      fait: "La résiliation se notifie au propriétaire par lettre recommandée avec accusé de réception",
      valeur: "lettre recommandée avec accusé de réception",
      source: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31267",
      titreSource: "Service-public.gouv.fr · Caution du locataire ou du colocataire",
      releveLe: "2026-11-04",
      citation: "La caution doit l'envoyer au propriétaire par lettre recommandée avec accusé de réception",
    },
    {
      fait: "La demande de Visale se fait avant la signature du bail",
      valeur: "avant la signature du bail",
      source: "https://www.service-public.gouv.fr/particuliers/vosdroits/F33453",
      titreSource: "Service-public.gouv.fr · Garantie Visale : caution pour le locataire",
      releveLe: "2026-11-04",
      citation: "La demande doit être faite avant la signature du bail",
    },
    {
      fait: "L'acte fait apparaître le loyer et sa révision tels qu'ils figurent au bail",
      valeur: "loyer et conditions de révision repris du bail",
      source: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000044073458",
      titreSource: "Légifrance · Loi du 6 juillet 1989, article 22-1",
      releveLe: "2026-11-05",
      citation: "faisant apparaître le montant du loyer et les conditions de sa révision tels qu'ils figurent au contrat de location",
    },
    {
      fait: "La caution personne physique appose elle-même la mention de son engagement, à peine de nullité",
      valeur: "mention apposée par la caution elle-même",
      source: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071230",
      titreSource: "Légifrance · Code civil, article 2297 (en vigueur depuis le 1er janvier 2022)",
      releveLe: "2026-11-04",
      citation: "la caution personne physique appose elle-même la mention qu'elle s'engage en qualité de caution à payer au créancier ce que lui doit le débiteur",
    },
  ],
  corps: `
## Peut-on changer de garant en cours de bail ? {#possible}
Oui, si le propriétaire l'accepte. Le garant s'est engagé par un acte de cautionnement envers le propriétaire, et vous n'êtes pas partie à cet engagement : vous ne pouvez ni le libérer ni lui substituer quelqu'un seul. Le changement passe donc par trois accords, celui du nouveau garant, celui du propriétaire, et la libération écrite de l'ancien.

Les règles de l'acte lui-même, mention comprise, sont dans le [guide du garant](/guides/garant-caution). Cet article prend le point de vue du locataire qui doit trouver la solution.

## Votre garant veut arrêter : en a-t-il le droit ? {#garant-veut-arreter}
Cela dépend de son acte. Si une durée précise y figure, il ne peut pas résilier : il reste engagé jusqu'à la date prévue. Si aucune durée n'y figure, il peut résilier à tout moment par lettre recommandée au propriétaire, mais la résiliation ne prend effet qu'à l'expiration du bail en cours, et il reste tenu des dettes nées pendant ce bail.

Autrement dit, un garant qui « se retire » au milieu du bail ne vous laisse pas sans garantie du jour au lendemain. Ce qu'il change, c'est le bail suivant : à la reconduction, le propriétaire n'aura plus de caution. Relisez l'acte avec lui avant toute démarche, pour savoir lequel des deux cas s'applique.

## Comment proposer un nouveau garant au propriétaire ? {#proposer}
Par écrit, avec un dossier complet du remplaçant, avant de parler de libérer l'ancien. Le propriétaire compare deux garanties : il dira plus facilement oui si la nouvelle vaut au moins la précédente. Une fois d'accord, le nouveau garant signe son propre acte de cautionnement, et le propriétaire écrit qu'il libère l'ancien à compter d'une date précise.

L'ordre qui évite les trous de garantie :

1. le nouveau garant réunit ses pièces : identité, domicile, activité et ressources ;
2. vous envoyez la proposition au propriétaire, avec ces pièces ;
3. le nouveau garant signe l'acte, avec la mention qu'il appose lui-même ;
4. le propriétaire remet un écrit qui libère l'ancien garant, daté.

Tant que l'étape 4 n'est pas faite, l'ancien garant reste engagé : gardez-le informé, il est le premier intéressé.

## Faut-il un nouvel acte de cautionnement ? {#nouvel-acte}
Oui. Le nouveau garant s'engage envers le propriétaire par son propre acte écrit : l'engagement de l'ancien ne passe pas sur lui. L'acte reprend le loyer et ses règles de révision, et le nouveau garant y appose lui-même la mention de son engagement. S'il habite loin, il peut [signer l'acte à distance](/blog/garant-signer-acte-de-caution-a-distance), en ligne ou par courrier.

## Le propriétaire peut-il refuser le changement ? {#refus}
Oui. Rien ne l'oblige à libérer un garant qui reste engagé, ni à accepter un remplaçant qu'il juge moins solide. Son refus ne change rien à votre bail : l'ancien garant reste tenu selon son acte, et vous continuez à payer comme avant. Il vous reste à rendre la proposition plus convaincante, ou à attendre la fin du bail.

Si le propriétaire hésite, proposez d'ajouter le nouveau garant sans retirer l'ancien jusqu'à la fin du bail en cours. Le guide du [garant de location](/guides/garant-caution) détaille ce que chaque caution peut devoir en cas d'impayé, ce qui aide le nouveau garant à mesurer son engagement.

## Plus de garant du tout : que faire ? {#plus-de-garant}
Pour le bail en cours, payer à l'heure reste votre meilleure garantie, et le garant qui résilie sans durée fixée couvre le bail jusqu'à son terme. Visale ne vient pas remplacer un garant sur un bail déjà signé : sa demande se fait avant la signature. Elle redevient une option pour votre prochain logement, ou si un nouveau bail est conclu.

Les solutions sans garant, assurance du propriétaire, Visale et organismes de caution, sont rassemblées dans le guide [louer sans garant](/guides/louer-sans-garant) et dans celui de la [garantie Visale](/guides/garantie-visale).
`,
});
