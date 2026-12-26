import { article } from "@/lib/blog-format";

const ANIL =
  "https://www.anil.org/documentation-experte/analyses-juridiques-jurisprudence/analyses-juridiques-accueil/analyses-juridiques-2026/loi-pour-retrouver-la-confiance-et-lequilibre-dans-les-rapports-locatifs/";
const TITRE_ANIL = "ANIL · Loi pour retrouver la confiance et l'équilibre dans les rapports locatifs (analyse n° 2026-12)";
const F1314 = "https://www.service-public.gouv.fr/particuliers/vosdroits/F1314";
const TITRE_F1314 = "Service-public.gouv.fr · En quoi consiste l'encadrement des loyers à respecter en zone tendue ?";

export default article({
  slug: "encadrement-des-loyers-prolonge",
  titre: "Encadrement des loyers prolongé : ce qui change pour votre prochain bail",
  titreSeo: "Encadrement des loyers : prolongé jusqu'en 2028",
  description:
    "Le plafond des loyers est prolongé jusqu'au 24 novembre 2028 dans les mêmes villes. Où il s'applique, comment vérifier une annonce, et les nouveaux délais.",
  chapeau:
    "Le plafonnement des loyers est prolongé de deux ans, jusqu'au 24 novembre 2028, dans les mêmes villes qu'avant. Pour un nouveau bail, le plafond ne change pas de règle. Ce qui change, c'est le temps pour réclamer : vous avez désormais un an, que le problème vienne du loyer de base ou du complément de loyer.",
  publieLe: "2026-12-26",
  pilier: "D",
  format: "actualite",
  guidePilier: "/guides/preavis-location",
  guidesLies: ["/guides/repondre-a-une-annonce-de-location", "/guides/dossier-de-location"],
  statut: "publie",
  requete: "encadrement des loyers prolongé",
  faits: [
    {
      fait: "L'encadrement du niveau des loyers est prolongé de deux ans",
      valeur: "jusqu'au 24 novembre 2028",
      source: ANIL,
      titreSource: TITRE_ANIL,
      releveLe: "2026-12-26",
      citation: "nouvelle prolongation du dispositif pour une durée de deux ans, soit jusqu’au 24 novembre 2028",
    },
    {
      fait: "La loi est celle du 21 novembre 2026, parue le lendemain au Journal officiel",
      valeur: "loi n° 2026-1072 du 21 novembre 2026",
      source: ANIL,
      titreSource: TITRE_ANIL,
      releveLe: "2026-12-26",
      citation: "La loi du 21 novembre 2026 a été publiée au Journal officiel le 22 novembre 2026",
    },
    {
      fait: "Aucune nouvelle ville ne peut rejoindre le dispositif",
      valeur: "périmètre constant",
      source: ANIL,
      titreSource: TITRE_ANIL,
      releveLe: "2026-12-26",
      citation: "sans possibilité pour de nouvelles collectivités de candidater à son application",
    },
    {
      fait: "Le délai pour contester un complément de loyer passe à un an",
      valeur: "un an à partir de la signature du bail",
      source: F1314,
      titreSource: TITRE_F1314,
      releveLe: "2026-12-26",
      citation: "dans un délai d’un an à partir de la date de signature du bail",
    },
    {
      fait: "Le délai pour réclamer sur le loyer de base est réduit à un an",
      valeur: "un an, au lieu de trois en pratique",
      source: ANIL,
      titreSource: TITRE_ANIL,
      releveLe: "2026-12-26",
      citation: "ce délai est réduit à un an, à compter du jour où le titulaire du droit a connu ou aurait dû connaître les faits",
    },
    {
      fait: "Les nouveaux délais valent aussi pour les baux en cours, sans rouvrir un délai déjà expiré",
      valeur: "applicables aux contrats en cours",
      source: ANIL,
      titreSource: TITRE_ANIL,
      releveLe: "2026-12-26",
      citation: "ces nouveaux délais de prescription s’appliquent immédiatement aux contrats en cours",
    },
    {
      fait: "L'annonce doit afficher le loyer de référence et ses dérivés",
      valeur: "montants mentionnés dans le bail et l'annonce",
      source: F1314,
      titreSource: TITRE_F1314,
      releveLe: "2026-12-26",
      citation: "Ces différents montants doivent être mentionnés dans le bail et dans l’annonce immobilière",
    },
    {
      fait: "Un propriétaire qui dépasse le plafond risque une amende",
      valeur: "5 000 € au plus pour un particulier, 15 000 € pour une société",
      source: F1314,
      titreSource: TITRE_F1314,
      releveLe: "2026-12-26",
      citation: "il peut devoir payer une amende allant jusqu'à 5 000 €",
    },
    {
      fait: "La hausse entre deux locataires reste limitée en zone tendue",
      valeur: "du 1er août 2026 au 31 juillet 2027",
      source: "https://www.service-public.gouv.fr/particuliers/actualites/A17566",
      titreSource: "Service-public.gouv.fr · Encadrement des loyers : le plafonnement des hausses est prolongé jusqu'au 31 juillet 2027",
      releveLe: "2026-12-26",
      citation: "Le décret du 20 juillet 2026 reconduit ce dispositif",
    },
  ],
  corps: `
## L'encadrement des loyers est-il prolongé ? {#prolonge}
Oui. La loi du 21 novembre 2026, parue au Journal officiel le 22, prolonge le plafonnement des loyers jusqu'au 24 novembre 2028. Il devait s'arrêter en 2026. Le calcul reste le même : à la signature, le loyer de base, hors charges, ne peut pas dépasser le loyer de référence majoré, fixé par le préfet. Un complément de loyer peut s'y ajouter, sous conditions.

Un bail signé après le 24 novembre 2026 dans une ville concernée suit donc les mêmes règles qu'avant. Si on vous dit que « l'encadrement est terminé », c'est faux.

Le plafond vaut pour une résidence principale ou un bail mobilité. Il ne s'applique pas aux HLM, aux logements conventionnés par l'Anah ou soumis à la loi de 1948, aux meublés de tourisme, aux sous-locations, ni aux meublés d'une résidence avec services.

## Dans quelles villes le loyer est-il plafonné ? {#villes}
Dans neuf territoires, les mêmes qu'avant la loi, car aucune nouvelle ville ne peut s'ajouter. La loi permet en revanche à ces collectivités de demander à en sortir avant 2028, en tout ou en partie. Avant de compter sur le plafond, vérifiez donc que votre commune est toujours dans la liste officielle.

- Paris ;
- Est Ensemble, autour de Montreuil et Pantin ;
- Plaine Commune, autour de Saint-Denis et Aubervilliers ;
- Lille, avec Hellemmes et Lomme ;
- Lyon et Villeurbanne ;
- Bordeaux ;
- Montpellier ;
- une partie de Grenoble et de sa métropole : vérifiez l'adresse ;
- une partie du Pays basque.

La liste à jour, commune par commune, est sur la [fiche de Service-public](${F1314}).

## Comment vérifier le loyer d'une annonce ? {#verifier}
Regardez d'abord l'annonce : dans une ville plafonnée, elle doit afficher le loyer de référence, le loyer de référence majoré et, s'il y en a un, le complément de loyer. Comparez ensuite avec le simulateur officiel de la ville. Il demande l'adresse, le nombre de pièces, l'époque de construction et si le logement est meublé.

Comparez toujours le loyer de base, hors charges et hors complément, et vérifiez que les montants du simulateur couvrent la date de votre bail. À Paris, le simulateur est celui de la [Ville de Paris](https://teleservices.paris.fr/encadrementdesloyers/) ; la fiche de Service-public donne les autres.

Une annonce sans ces montants n'est pas forcément une mauvaise affaire, mais elle mérite une question avant la visite. Le guide pour [répondre à une annonce](/guides/repondre-a-une-annonce-de-location) aide à la poser sans perdre votre place.

## Combien de temps avez-vous pour contester ? {#delai}
Un an dans les deux cas, mais le départ n'est pas le même. Pour un complément de loyer, l'année commence à la signature du bail. Pour un loyer de base au-dessus du plafond, elle commence le jour où vous avez su, ou auriez dû savoir, que le loyer le dépassait. Le plus sûr est de vérifier dès la signature.

Avant la loi, vous n'aviez que trois mois pour un complément de loyer. Pour le loyer de base, on retenait trois ans : ce délai-là raccourcit.

Ces délais s'appliquent aussi aux baux en cours, mais ils ne rouvrent pas un délai déjà expiré : si vos trois mois pour contester un complément de loyer étaient passés avant la loi, il est trop tard. Pour le loyer de base d'un bail plus ancien, faites confirmer votre date limite par l'agence d'information sur le logement de votre département (ADIL), dont le conseil est gratuit.

## Que faire si votre loyer dépasse le plafond ? {#contester}
Écrivez d'abord au propriétaire, montants à l'appui. Sans accord, saisissez la commission départementale de conciliation, gratuitement. Pour le loyer de base, cette saisine met le délai d'un an en pause jusqu'à son avis. Si le désaccord continue, le juge des contentieux de la protection peut baisser le loyer et faire rembourser le trop-payé.

Pour un complément de loyer, le passage par la commission est obligatoire, puis vous avez trois mois après son avis pour saisir le juge.

Le propriétaire qui dépasse le plafond risque aussi une amende : jusqu'à 5 000 € pour un particulier, 15 000 € pour une société.

Gardez une capture datée de l'annonce : elle montre ce qui était affiché quand vous avez répondu.

## Et si votre ville n'est pas plafonnée ? {#zone-tendue}
Une autre règle peut vous protéger. Dans la plupart des communes en zone tendue, le propriétaire ne peut pas augmenter librement le loyer entre deux locataires. Cette limite court du 1er août 2026 au 31 juillet 2027, et elle ne dépend pas de la loi de novembre. Demandez donc au propriétaire le dernier loyer payé par le locataire précédent.

La même zone tendue ouvre souvent droit au [préavis d'un mois](/guides/preavis-location#zone-tendue) quand vous partirez.

Avant la signature, le plafond est aussi un argument : voyez comment [négocier le loyer](/blog/negocier-loyer-avant-signature-bail). Et comme un logement au bon prix part vite, gardez votre [dossier de location](/guides/dossier-de-location) prêt.
`,
});
