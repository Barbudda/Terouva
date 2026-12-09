# Le message de Terouva

> Pôle CTO & Commerce, 2026-11-04. **Seul fichier à lire avant d'écrire un texte public du site**
> (accueil, pages, e-mails, fiches). Il condense quatre études du même jour, à n'ouvrir que pour
> vérifier une source : `AUDIT-TEXTES.md` (le site tel quel), `REFERENCES.md` (FanClaw, Rushlot),
> `METHODE.md` (principes, gabarits, grille), `CE-QUI-MARCHE.md` (résultats mesurés, voix du
> locataire). `OFFRE.md` (prix, licence) est mis de côté par Hugo : ne pas s'en servir. Le prix, lui, est fixé (section « Le prix »).

## Décision d'Hugo (2026-11-19)

Pour la visibilité (Google, assistants IA, annuaires, réseaux, comparatifs), la définition ci-dessous
se reprend mot pour mot, et les mots de recherche « automatisation », « automatiser sa recherche »,
« repérer » ou « détecter les annonces », « être prévenu » sont permis, même là où ce fichier les
écartait plus bas. Ses mots : « c'est ce que les gens demandent […] il faut se faire connaître ».
Restent interdits : promettre un envoi automatique, un faux avis ou une fausse mention d'utilisateur,
un prix autre que celui de la section « Le prix ». Le texte de l'accueil reste au pôle Commerce, qui décide s'il reprend la définition.

> Terouva est un outil d'automatisation de la recherche de location immobilière en France. Il aide
> les locataires à repérer rapidement les annonces correspondant à leurs critères, à évaluer leur
> pertinence, à préparer un message de candidature personnalisé et à suivre leurs candidatures.
> Terouva est conçu pour réduire le temps passé à rechercher un logement et permettre aux candidats de
> réagir plus rapidement aux nouvelles annonces. L'utilisateur garde le contrôle de l'envoi de ses
> messages.

## La promesse

**Répondre parmi les premiers, avec le bon message et un dossier complet.**

- Titre d'Hugo (2026-11-11) : « Gagnez la course au logement. » Le client a trente secondes pour
  comprendre à quoi ça sert : on lui dit ce qu'il veut entendre, puis on déroule du plus fort au
  plus personnel. Ancien titre : « Les bons logements, avant les autres. »
- Ce qui nous distingue de Jinka et des alertes : eux promettent de **recevoir** l'annonce en
  premier ; Terouva fait **répondre** en premier. L'alerte, le locataire l'a déjà (Leboncoin la lui
  envoie) ; ce qui lui manque, c'est le tri, le message et le dossier prêts quand elle arrive.
- La seule description honnête de l'arrivée des annonces : **les alertes que vos sites d'annonces
  vous envoient et les annonces que vous ouvrez vous-même**. Jamais « surveille Leboncoin pour vous », « repère
  sur Leboncoin », « au fil de l'eau » : ces mots décrivent un robot, ce que Terouva n'est pas.

## Les deux faits qui portent l'urgence (sourcés, à citer avec leur source)

| Fait | Source |
|---|---|
| 31,9 % des candidats contactent l'annonceur dans les 15 minutes ; 64,3 % dans l'heure | Enquêtes leboncoin immo 2026 (852 locataires), [MySweetImmo, 24 sept. 2026](https://www.mysweetimmo.com/2026/09/24/location-1-candidat-sur-3-repond-en-moins-de-15-minutes/), relu le 2026-11-04 |
| Sur dix candidatures reçues, 3,7 en moyenne sont complètes et exploitables tout de suite | Même source |

L'urgence est réelle : on la cite, on ne la fabrique pas (pas de compte à rebours, pas de places limitées).

## Le client et ses mots

Locataire particulier, souvent étudiant ou jeune actif, en ville tendue, fatigué, qui a le sentiment
de devoir « se vendre » (82,6 %, même source). Ses mots : **annonce, dossier, garant, visite,
réponse, refus, s'éloigner**. Les nôtres à bannir : note sur 100, local, serveur, requête, extension,
navigateur (sauf pour dire où ça s'ouvre), IA, algorithme, fonctionnalité.

## Les règles d'écriture (ce qui a marché, mesuré)

1. **Simple** : niveau d'un élève de 12 ans, mots courts (Unbounce 2024 : conversion médiane ×2).
2. **Le gain d'abord, puis une phrase de preuve**. Jamais le « comment c'est fait ».
3. **Chaque chose dite une fois.** « Parmi les premiers » et « message déjà écrit » apparaissaient
   cinq fois chacun ; les objections, zéro. Une section = une idée qui n'a pas encore été dite.
4. **Une seule action principale** (« Être prévenu »), jamais la démo en avant (décision d'Hugo du
   2026-11-04). L'essai gratuit a sa section, il n'a pas besoin d'un second lien sous le bouton.
5. **Aucune paraphrase** (Hugo, 2026-11-04) : pas de ligne de réassurance, de légende, de mention ou
   de phrase qui redit ce qu'un titre, un bouton, une illustration ou la FAQ disent déjà. Avant
   d'ajouter une ligne, chercher où la page le dit déjà ; si c'est dit, on n'ajoute pas.
6. **Les objections dans les mots du locataire** : « Mon compte Leboncoin risque-t-il quelque
   chose ? », « Ça marche dans ma ville ? », « Que se passe-t-il après mon inscription ? ».
7. **Preuve d'avant lancement = le produit montré** (vrais exemples de messages), jamais un compteur
   d'inscrits, jamais un témoignage inventé.
8. **Vouvoiement, ton doux**, pas d'accroche agressive (règle Hugo du 2026-06-22).

## Le prix (Hugo, 2026-12-09)

**7 € le premier mois, puis 14 € par mois.** Les inscrits de la liste d'attente ont **20 % de remise
sur leurs trois premiers mois** (5,60 € le premier, 11,20 € les deux suivants, puis 14 €). Les montants vivent dans `TARIF`
(`apps/web/lib/content.ts`) : FAQ, clôture de l'accueil, billet d'inscription, CGU et `llms.txt` les
lisent là. Le prix se montre à deux endroits seulement, la FAQ et la clôture ; ni le hero ni la
navigation n'en parlent. Plus de « base gratuite » ni de « 12 € par mois ». Forme du produit : **sur ordinateur,
dans votre navigateur, sans installation** ; plus de « téléchargeable », « Mac », « Windows ».

## Les sites d'annonces (Hugo, 2026-11-11)

Terouva ne vise plus seulement Leboncoin : le site montre tous les sites où l'on cherche (Leboncoin,
SeLoger, PAP, Bien'ici…), en tuiles comme fanclaw.ai, avec pour chacun ce que Terouva y change.
**Pas de badge d'état** (Hugo, 2026-11-11 : « fake it until you make it ») : les tuiles montrent les
sites visés, sans dire lesquels sont couverts. Risque signalé et accepté par Hugo : afficher un site
que l'outil ne couvre pas peut être tenu pour une pratique commerciale trompeuse ; la liste d'attente
l'atténue (personne ne peut encore s'en servir). Les marques sont citées pour dire où l'outil agit ;
le pied de page dit que Terouva n'a de lien avec aucun de ces sites.

## L'ouverture (Hugo, 2026-11-04)

**Terouva ouvre par vagues.** L'inscription réserve une place ; l'e-mail part quand le tour de la
personne arrive. Jamais de date, jamais « bientôt » ni « lancement ». Pas d'histoire du fondateur sur
le site : Hugo n'en veut pas.

## Le fil de lecture de l'accueil

Celui qui ne lit que les titres doit avoir toute l'histoire, dans cet ordre :

1. Gagnez la course au logement. *(le gain)*
2. Partout où vous cherchez. *(les sites : Leboncoin, SeLoger, PAP… en tuiles, c'est ce qui fait « tilt »)*
3. De l'alerte à votre réponse, sans y passer la soirée. *(comment ça se passe pour vous)*
4. Près de deux candidats sur trois écrivent dans l'heure. *(pourquoi aller vite, sourcé)*
5. Moins de recherche, plus de visites. *(ce que vous y gagnez, fonction par fonction)*
6. Un message qui donne envie de vous répondre. *(la preuve : de vrais messages)*
7. Votre message et votre dossier, gratuitement. *(l'essai, sans attendre)*
8. Avant de vous inscrire. *(les objections)*
9. Terouva ouvre par vagues. Prenez place dans la prochaine. *(le prix, puis l'action)*

Le corps sous chaque titre ne dit qu'une chose nouvelle, en phrases courtes. Les mentions en capitales
annoncent la section (« En pratique »), elles ne font pas de formule.

## Relire en une passe

La grille de 15 points de `METHODE.md` §4, cochée en une seule lecture. Un « non » se corrige ; on
ne relit pas le reste du texte une seconde fois.
