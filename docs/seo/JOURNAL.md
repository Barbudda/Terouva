# Journal SEO & GEO — Terouva

> Tenu par `/pole-seo-geo` (chantiers) et `seo-analyste` (mesures). Les entrées s'ajoutent en bas,
> datées. Ne pas réécrire une entrée passée : la corriger dans une entrée nouvelle.

## 2026-10-30 — Audit de départ (fait depuis BONDS)

Détail complet : `docs/seo/AUDIT-2026-10-30.md` (Septune `audit_site` et `geo_audit` sur
terouva.com, 15 pages).

### Mesures 2026-10-30
| Métrique | Valeur | Outil |
|---|---|---|
| performance, indexing, structure, schema, framework | 100 | Septune audit_site |
| metadata | 99 | Septune audit_site |
| images | 98 | Septune audit_site |
| internal-linking | 92 (15 paires manquantes) | Septune audit_site |
| GEO | 96 | Septune geo_audit |
| Titres formulés en question | 4 sur tout le site | Septune geo_audit |
| Domain Rating | 0 (relevé le 2026-11-03) | BlogSEO check_domain_rating |

Faux positif connu : `content-keyword-alignment` sur `/confidentialite`.

## 2026-11-04 — Mise en place du pôle SEO & GEO

- Livré : chef `/pole-seo-geo` et neuf sous-agents installés depuis BONDS (`equip --pole=seo-geo`),
  `docs/seo/` créé (brief, registre, faits, journal), audit du 30/10 rangé ici.
- État relevé dans le code, sans nouvelle mesure en ligne : mentions légales faites (2026-11-02),
  liens guide ↔ outil partiellement posés (8 guides sur 9 lient un outil), intertitres des guides
  pas encore en questions, `sameAs` absent, page `/telecharger` absente, fiche Chrome Web Store non
  rédigée, emoji de `Annonces.tsx` déjà retiré, 11 fichiers parasites vides dans `apps/web` retirés.
- Reste ouvert de l'audit du 30/10 (« Fini quand ») :
  1. Aucun bouton ne promet un téléchargement inexistant ; page `/telecharger` qui attend son URL.
  2. Texte de la fiche Chrome Web Store prêt et soumis à Hugo.
  3. Les 9 guides en questions-réponses (réponse autonome de 40 à 60 mots), plus de 30 titres
     interrogatifs au `geo_audit`.
  4. internal-linking ≥ 98.
  5. GEO 100 : `sameAs` réel (URL à demander à Hugo), schéma sur toutes les pages.
  6. `compare_sites` sans régression.
- À valider par Hugo : URL des profils publics (GitHub, X, LinkedIn, Product Hunt) pour `sameAs`.
- Ajout le même jour de huit agents (blog et contenu) : `blog-redacteur-en-chef`,
  `blog-veille-juridique`, `blog-donnees`, `blog-relecteur`, `blog-diffusion`, `seo-fraicheur`,
  `seo-pages-villes`, `seo-visuels`. Le prix et l'offre sortent du périmètre du pôle.
- Suivant : `seo-analyste` pour une mesure fraîche, puis le chantier « guides en questions-réponses »
  (`geo-citabilite`, trois lots de trois guides) en parallèle de `seo-fiches-stores`.

### Mesures 2026-11-04

Production https://terouva.com, 17 pages crawlées sur 17 URL du sitemap (15 le 30/10). Mêmes outils
que le 30/10, plus Search Console, test LLM et trace de performance.

| Métrique | Avant (2026-10-30) | Maintenant | Outil |
|---|---|---|---|
| metadata | 99 | 99 | Septune audit_site |
| indexing, structure, schema, framework | 100 | 100 | Septune audit_site |
| images | 98 | **84** | Septune audit_site |
| performance | 100 | **92** | Septune audit_site |
| internal-linking | 92 (15 paires manquantes) | **100** (0 paire suggérée) | Septune audit_site |
| Profondeur max, orphelines, liens cassés, doublons | 1 / 0 / 0 / 0 | 1 / 0 / 0 / 0 | Septune audit_site |
| GEO | 96 | 96 | Septune geo_audit |
| Titres formulés en question | 4 | **16** | Septune geo_audit |
| Pages avec schéma de réponse | non relevé | 12 / 17 | Septune geo_audit |
| Auteur nommé / date exposée | 12/12, 7/12 | 17/17, 10/17 | Septune geo_audit |
| `sameAs` | absent | absent (seul point « warn » du GEO) | Septune geo_audit |
| Robots IA bloqués | 0 | 0 sur 21 | Septune geo_audit |
| Search Console, 2026-10-05 → 11-01 | non mesuré | 5 clics, 261 impressions, CTR 1,9 %, position 31,2 | BlogSEO query_search_console |
| Search Console, 2026-08-02 → 11-01 | non mesuré | identique : premières données le 2026-10-13 | BlogSEO query_search_console |
| Visibilité LLM (5 questions × 4 moteurs) | non mesuré | cité 1 fois sur 20 réponses (Gemini) | BabyLoveGrowth run_llm_visibility_test |
| Mots-clés organiques estimés, AI Overviews | non mesuré | 0 / 0 | BabyLoveGrowth (domainStats) |
| Images de partage | non relevé | 15 pages en 200 ; `/cgu` et `/mentions-legales` en **404** | curl sur og:image et twitter:image |
| Accueil mobile, 4G lente, CPU ×4 | non mesuré | CLS 0,00 ; FCP 1 252 ms (cache chaud) ; **LCP non émis par Chrome** (2 traces, chaude et froide) ; 718 nœuds DOM | chrome-devtools performance trace |
| Trafic venu des assistants IA | non mesuré | non mesuré : aucune propriété GA4 connectée | — |

Régressions :
- `images` 98 → 84 : 56 images en `alt=""` et 68 images `next/image` en `fill` sans width/height,
  sur l'accueil, `/outils`, `/guides` et les 9 guides. Vérifié dans le HTML servi : aucune image
  n'est sans attribut `alt` ; ce sont des vignettes décoratives ajoutées par les refontes depuis le
  30/10 (commits 285156f, 671bec1, 7721c55, d9108d5). Septune compte `alt=""` comme absent. À
  arbitrer : décor légitime, mais les photos des guides perdent la recherche d'images. Plus 5 JPEG
  de 98 à 185 Ko servis en 3840 px (`img-legacy-format`).
- `performance` 100 → 92 : `perf-render-blocking` sur les 17 pages (1 script, 2 feuilles de style
  dans `<head>`), confirmé par la trace (RenderBlocking, LegacyJavaScript 11,8 à 14,6 Ko,
  ForcedReflow). Chrome n'émet pas de LCP sur l'accueil : à expliquer avant tout chiffre LCP
  (contenu du hero qui apparaît par animation, piste à vérifier).
- og:image 404 sur `/cgu` et `/mentions-legales` : `apps/web/lib/seo.tsx:33` construit
  `<chemin>/opengraph-image` pour chaque page, et ces deux routes n'ont pas de fichier
  `opengraph-image` (`/confidentialite` retombe bien sur l'image de l'accueil).

Gisements (les 5 plus gros) :
1. `/guides/repondre-a-une-annonce-de-location` : 92 impressions, position 6,7, **0 clic**. Seule
   page en première page avec du volume ; requête visible « bonjour je suis intéressé par votre
   annonce de location » (position 6,8). Titre et description à retravailler pour le clic.
2. Question « Quel outil de recherche d'appartement aide à rédiger un message de candidature ? » :
   Gemini cite Terouva en 2e position (source `/outils/message-de-candidature`), derrière RentLetter ;
   Claude cite RentLetter et pas nous ; ChatGPT et Perplexity ne citent ni l'un ni l'autre.
3. Grappe « garant » : `/guides/garant-caution` 44 impressions, position 41,6 ; requêtes « actionner
   le garant », « un garant est il obligatoire » (28,5), « qui peut se porter garant » (32), « garant
   locataire famille » (37,7). `/guides/louer-sans-garant` : 22 impressions, position 82,7.
4. `/guides/refus-de-dossier` : 25 impressions, position 43,6, 1 clic ; « refus de dossier location »
   à 78,6 avec 11 impressions, la requête la plus vue du site.
5. Questions où un concurrent est cité et pas nous : alternatives à 123Loger pour le dossier
   (123loger.com cité 15 fois sur le test, DossierFacile, LocService) et alertes de nouvelles
   annonces (Jinka, MoteurImmo, Kazaki). Aucune requête n'est en positions 5 à 20 avec plus de
   5 impressions : le gisement « page 2 » n'existe pas encore.

Limites de la mesure :
- `run_llm_visibility_test` choisit lui-même ses 5 questions (pas de paramètre de questions) :
  « plateformes de recherche de logement en 2026 », « plateforme pour étudiants », « alternatives à
  MoteurImmo », « mieux que 123Loger », « outil qui aide à rédiger un message de candidature ». Les
  questions du brief n'ont pas pu être posées telles quelles.
- BabyLoveGrowth est mal branché pour la Search Console : sa propriété est `sc-domain:rush-pilot.com`.
  La Search Console de Terouva est lue par BlogSEO (`sc-domain:terouva.com`).
- Les lignes par requête ne couvrent qu'une partie des 261 impressions (requêtes anonymisées par
  Google).

Faux positifs connus :
- `content-keyword-alignment` sur `/confidentialite` (déjà connu), et désormais sur `/` (« suis,
  pour, vous ») et `/guides/depot-de-garantie` (« mois, est, pas ») : des mots vides pris pour le
  sujet de la page.
- `img-dimensions-missing` sur les `next/image` en `fill` : le conteneur porte les dimensions, CLS
  mesuré à 0,00.

### Mesures vague 3 (prévisualisation)

**Prévisualisation de `second/auto` :**
https://terouva-git-second-auto-hugopoene74-1336s-projects.vercel.app (alias de branche Vercel,
build du commit 47bd484, statut GitHub « Deployment has completed »). Publique, sans
authentification : 200 sur `/` et `/guides`. Elle sert bien la vague 3 (nouveau titre de « répondre
à une annonce »). Vercel y ajoute `X-Robots-Tag: noindex`. Canoniques et sitemap pointent vers
terouva.com, comme prévu.

| Métrique | Production (2026-11-04) | Prévisualisation | Outil |
|---|---|---|---|
| Intertitres h2/h3 finissant par « ? », `repondre-a-une-annonce-de-location` | 0 sur 15 | **4 sur 15** | curl, comptage du HTML servi |
| Idem `garant-caution` | 0 sur 13 | **6 sur 13** | idem |
| Idem `refus-de-dossier` | 0 sur 13 | **7 sur 13** | idem |
| Schéma JSON-LD des 3 guides | Article + FAQPage (4, 9, 4 Q/R) + Breadcrumb | identique | idem |
| Nombre de mots (répondre / garant / refus) | 1 629 / 2 325 / 1 719 | 1 741 / 2 636 / 1 943 | Septune audit_page |
| Titre de « répondre » | Répondre à une annonce de location · Terouva | Répondre à une annonce de location : modèle · Terouva | Septune audit_page |
| Description de « répondre » | Comment écrire un message de candidature… | « Bonjour, je suis intéressé par votre annonce » ne suffit pas… | Septune audit_page |
| metadata, structure, schema, internal-linking (3 guides) | 100 | 100 | Septune audit_page |
| performance (3 guides) | 92 (`perf-render-blocking` : 1 script, 2 CSS) | **100** (1 seule CSS dans `<head>`) | Septune audit_page + curl |
| images (3 guides) | 84 | 84 (inchangé, `alt=""` décoratifs) | Septune audit_page |
| indexing (3 guides) | 100 | 66 | Septune audit_page |
| GEO du site | 96 | non mesurable (65, 0 page lue) | Septune geo_audit |

Régressions : aucune imputable au code.
- `indexing` 66 et `indexing-sitemap-hygiene` viennent de l'environnement : `X-Robots-Tag: noindex`
  posé par Vercel sur toute prévisualisation, et sitemap sur terouva.com. Septune ne les classe pas
  à part en `audit_page`. Ils disparaissent en production.
- `geo_audit` sur la prévisualisation est inutilisable : il lit 0 page (« 0/0 page(s) ») et rend
  65, probablement parce que les pages en `noindex` sont écartées. Le score GEO de la vague 3 se
  mesurera après mise en production.

Gains :
- 17 intertitres en question sur les 3 guides, contre 0 en production (comptage des « ? » ; le
  chiffre de 16 du `geo_audit` en production suit une autre règle, par mots interrogatifs, et ne se
  compare pas à ce comptage).
- performance 92 → 100 sur les 3 guides : une feuille de style bloquante de moins dans `<head>`.
  Cause non vérifiée : la vague 3 ne touche pas `layout.tsx`, c'est donc sans doute un autre commit
  de la branche.

À mesurer après mise en production : `geo_audit` (titres en question, attendu > 16), `audit_site`
(performance, images), Search Console sur « répondre » (CTR, à J+14 au plus tôt), test LLM.

## 2026-11-04 (soir) — Mise en production des vagues 1 à 4

- Livré : `main` avancé de `10a593b` à `b83cbd3` (71 commits, avance rapide, sans conflit), déployé
  sur terouva.com ; 17 adresses soumises à IndexNow (HTTP 200). Portes passées sur la
  prévisualisation Vercel pour les vagues 3 et 4 (`docs/seo/portes/`), relectures dans
  `docs/seo/relectures/`.
- Contrôle en ligne : `/blog` en `noindex`, absent du sitemap (17 URL) ; images de partage de `/cgu`
  et `/mentions-legales` en 200 ; adresse d'article inconnue en 404.

### Mesures production 2026-11-04 (soir)
| Métrique | 30/10 | 4/11 matin | 4/11 soir | Outil |
|---|---|---|---|---|
| Titres formulés en question | 4 | 16 | **43** | Septune geo_audit |
| GEO | 96 | 96 | 96 (seul avertissement : `sameAs`) | Septune geo_audit |
| Pages avec schéma de réponse | non relevé | 12/17 | 12/17 | Septune geo_audit |
| Pages avec faits chiffrés | 6/12 | non relevé | 9/17 | Septune geo_audit |
| performance | 100 | 92 | **100** | Septune audit_site |
| images | 98 | 84 | 84 | Septune audit_site |
| internal-linking | 92 | 100 | 100 | Septune audit_site |
| metadata, indexing, structure, schema, framework | 99-100 | 99-100 | 99-100 | Septune audit_site |

- Reste ouvert : `images` 84 (56 vignettes décoratives en `alt=""` comptées comme absentes, 5 JPEG
  servis en 3 840 px) ; `sameAs` (profils à créer par Hugo, bios prêtes dans
  `docs/seo/autorite/PROFILS.md`) ; extension à corriger par le pôle CTO avant la fiche store.
- Suivant : effet en Search Console et test de visibilité LLM dans 2 à 3 semaines (`seo-analyste`) ;
  publication de l'article sur l'encadrement des loyers après revérification de l'état du texte à
  l'Assemblée ; lot 3 des guides en questions-réponses (dépôt, état des lieux, préavis).

## 2026-11-04 (nuit) — Le blog s'ouvre : lot 1 en production

- Livré : `main` avancé de `b83cbd3` à `f1c048f`. Sept articles publiés (nouveau modèle de bail,
  révision du loyer avec l'IRL, frais d'agence, arnaques à la location, lettre de motivation,
  filigrane sur le dossier, Visale refusée), le troisième outil `/outils/quel-salaire-pour-un-loyer`,
  le blog relié au site (nav, pied de page, « Articles liés » dans les guides, flux RSS).
- Contrôle en ligne : `/blog` en `index, follow`, sept articles et l'outil en 200, brouillons en 404,
  plan du site de 17 à 26 adresses ; 26 adresses soumises à IndexNow (HTTP 200).
- Relu avant publication par trois relecteurs qui n'en étaient pas les auteurs
  (`docs/seo/relectures/blog/`) ; porte du lot sur la prévisualisation (`docs/seo/portes/2026-11-04-lot1.md`).
- En attente : six brouillons corrigés en contre-relecture (lot 2 avec « après la visite » et le
  DPE) ; quatre retenus pour cannibalisation ; l'article sur l'encadrement des loyers après le vote
  de l'Assemblée du 18 novembre.
- Suivant : vérifier l'indexation du lot 1 une semaine après (`seo-analyste`), avant le lot 2.

## 2026-11-04 (nuit, suite) — Lot 2 en production, sur décision d'Hugo

- Livré : huit articles de plus (refus au chômage, étude des zones tendues, DossierFacile,
  propriétaire qui ne répond pas, trouver un appartement rapidement, questions à poser en visite,
  après la visite, DPE recalculé), soit **15 articles publiés**. Hugo a choisi de ne pas attendre la
  mesure d'indexation du lot 1 que prévoyait le brief.
- Trois liens vers des brouillons retenus redirigés vers des pages publiées ; contrôle : aucun lien
  vers un brouillon sur les 15 articles. En ligne : les 8 en 200, brouillon retenu en 404, plan du
  site à 36 adresses, soumises à IndexNow.
- Reste en brouillon : 4 articles retenus pour cannibalisation, l'article sur l'encadrement des
  loyers (vote de l'Assemblée le 18 novembre). Vague 6 planifiée (25 articles).
- Suivant : mesurer l'indexation des 15 articles (Search Console) d'ici une à deux semaines.

## 2026-11-04 (soir) — Vague 6 publiée, premier passage de la méthode série

- Livré : 25 articles écrits au format série par 6 rédacteurs, relus (lot entier, un article tiré au
  sort étant tombé), publiés : **40 articles en ligne**, plan du site à 63 adresses soumises à IndexNow.
- Coût : ≈ 26 points de la fenêtre de 5 h pour toute la vague, zéro aller-retour auteur-relecteur
  (`docs/seo/blog/MESURES-TOKENS.md`).
- Optimisations pour la vague 7 : trois pièges récurrents devenus règles du vérificateur, relecteur
  qui applique et vérifie ses propres corrections, sources lisibles par le script de préférence,
  réutilisation des faits déjà validés, 3 rédacteurs à 8 articles.

## 2026-11-04 (soir) — Vague 8 publiée, chef relayé par une session neuve

- Livré : 22 articles (bail avant signature, paiement, situation du candidat, garanties, entrée dans
  les lieux), relus par une session distincte (22 publiables, 220 citations sur 220 retrouvées) :
  **84 articles en ligne**, plan du site à 107 adresses soumises à IndexNow (HTTP 200).
- Coût : ≈ 22 points de la fenêtre de 5 h plan compris, 15 sans le plan ; essai de Sonnet sur un
  rédacteur, exact mais d'une voix plus faible (`docs/seo/blog/MESURES-TOKENS.md`).
- Vérificateur : le récit de la recherche (« fiches officielles lues ») est désormais refusé.
- Suivant : vérifier que le plan du site est déclaré dans la Search Console ; mesurer l'indexation
  et la visibilité LLM d'ici une à deux semaines.

## 2026-11-06 (nuit) — Audit des mots clés, vague 9 publiée

- Audit (registre, section 10) : autocomplétion Google par script, Search Console, sitemaps de deux
  concurrents, forums. Semrush sans unités d'API. Aucun volume mesuré : la demande est prouvée, pas chiffrée.
- Livré : 22 articles, surtout l'entrée dans le logement et les garanties hors du proche, relus par une
  session distincte (22 publiables, 354 citations sur 374 par le script, les 20 autres lues à la source) :
  **106 articles en ligne**, plan du site à 129 adresses soumises à IndexNow (HTTP 200).
- Coût : 14 points de la fenêtre de 5 h, audit compris (`docs/seo/blog/MESURES-TOKENS.md`).
- Ouvert : âge Visale à trancher sur la source (F33453 écrit « jusqu'à moins de 30 ans » dans son
  introduction, « 30 ans et moins » dans ses titres) ; demande réelle hors plan sur la moisissure et le
  loyer impayé (locataire déjà installé), à décider avec Hugo.

## 2026-11-15 — Petite session référencement : mesures et corrections techniques

### Mesures production avant (2026-11-15)
| Métrique | Valeur | Outil |
|---|---|---|
| metadata / indexing / structure / schema / framework | 99 / 100 / 100 / 100 / 100 | Septune audit_site (24 pages) |
| images / internal-linking / performance | 89 / 97 / 91 | Septune audit_site |
| GEO | 96 (seul avertissement : `sameAs`) ; 76 titres en question ; 18/24 pages avec schéma de réponse | Septune geo_audit |
| Liens morts | 0 sur tout le site | parcourir.mjs |
| Descriptions > 165 signes | 10 (`/outils`, `/cgu`, 8 articles du blog) | parcourir.mjs |
| Search Console, 15/10 au 12/11 | **88 pages avec impressions** (le blog est indexé), ~30 clics ; de 8 impressions/jour fin octobre à 250-450 depuis le 6/11 | blogseo query_search_console |
| Accueil après le pôle Design | un seul h1, titre et description en place, WebSite + Organization + FAQPage valides, 9 images `alt=""` décoratives (faux positif Septune) | audit_page, curl |

Constats : les articles se placent en position 4 à 10, les **guides restent en 33 à 80** sur les
requêtes génériques (« garant location », « louer sans garant ») ; le guide « répondre à une annonce »
a 158 impressions en position 5,7 du 6 au 12/11 et aucun clic ; `llms.txt` ne citait que 10 articles
sur 106 et pas `/blog` ; les trois outils ne liaient aucun article.

### Corrections (commits `c7eb649`, `feb15c4`, non poussés)
- `llms.txt` : les 106 articles par pilier, avec les pages de pilier, et `/blog` dans les pages.
- Schéma `Organization` : description (même phrase que le site) et `sameAs` branché sur une liste vide
  à remplir dans `app/layout.tsx` quand Hugo aura créé les profils (`docs/seo/autorite/PROFILS.md`).
- Titre du guide « répondre » : « « Je suis intéressé par votre annonce » : modèle », la phrase tapée.
- Descriptions de `/outils` (169 → 156) et `/cgu` (169 → 143).
- Bloc « Articles liés » sous les trois outils (articles du guide qui explique chaque outil).
- Vérifié : typecheck, 1 501 tests, build ; bloc vérifié en 375 px, sans débordement.

### Reste ouvert
- 8 descriptions d'articles > 165 signes (`garant-location-fonctionnaire` 184, `louer-sans-avis-d-imposition`
  184, `procuration-etat-des-lieux` 173, `taxe-ordures-menageres-locataire` 171, `detecteur-de-fumee-location`
  171, `garant-obligatoire-en-cdi` 168, `attestation-hebergement-dossier-location` 168,
  `logement-decent-criteres-visite` 167) : au blog, après la vague 10.
- Articles à fortes impressions sans clic (`a-quel-age-louer-un-appartement` 130, `changer-de-garant-en-cours-de-bail`
  99, `acompte-reservation-location-appartement` 92, `etre-garant-de-plusieurs-locataires` 81,
  `louer-sans-avis-d-imposition` 81) : titre et description à reprendre au blog.
- Guides mal placés face à leurs propres articles : vérifier la cannibalisation guide / articles du
  pilier C (garant) avant d'écrire d'autres articles sur le garant.
- Mesurer l'effet du nouveau titre « répondre » à J+14 (Search Console).

### Ne dépend que d'Hugo, par ordre de gain
1. Search Console : déclarer `https://terouva.com/sitemap.xml` (Sitemaps) si ce n'est pas fait, puis
   lire le rapport « Pages » (indexées / explorées non indexées).
2. Demander l'indexation (Inspection d'URL) des pages clés : `/`, `/guides/repondre-a-une-annonce-de-location`,
   `/guides/garant-caution`, `/guides/louer-sans-garant`, `/outils/quel-salaire-pour-un-loyer`, `/blog`.
3. Créer les profils `sameAs` (LinkedIn personnel puis page Terouva, Crunchbase, Peerlist) avec les
   textes de `docs/seo/autorite/PROFILS.md`, et envoyer les URL.
4. Recharger des unités d'API Semrush (volumes de recherche, positions des concurrents).

## 2026-11-15 (soir) — Vague 10 publiée, âge Visale tranché

- Âge Visale tranché à la source : visale.fr (« entre 18 et 30 ans » ou « salariés de + de 30 ans ») et
  F33453 (« Locataire de 30 ans et moins », « Locataire de 31 ans et plus ») : la règle des articles,
  « 30 ans ou moins » puis « à partir de 31 ans », est juste ; aucun article corrigé.
- Audit (registre, section 11) : 80 débuts de requête d'autocomplétion, forums pour la preuve. Sept
  requêtes seulement dans le périmètre de la recherche de logement : pas de quota rempli.
- Livré : 7 articles, relus en entier (7 publiables, 115 citations, dont 24 de Légifrance lues à la
  source) : **113 articles en ligne**, plan du site à 136 adresses soumises à IndexNow (HTTP 200).
- Coût : 17 points de la fenêtre de 5 h, pôles Design et référencement actifs en même temps.
- Leçon : le checkout est partagé ; les commits du référencement sont partis à 21 h 14 sans porte
  Septune, avec ceux du Design. Contrôle après coup par le chef : aucune régression.

## 2026-11-15 (nuit) — Reprise de l'existant après la vague 10

- **Descriptions « de plus de 165 signes » : faux positif.** Le parcours (`verif-site-en-ligne`,
  `parcourir.mjs`) compte les entités HTML sans les décoder : `&#x27;` vaut 6 signes au lieu d'une
  apostrophe. Le texte réel des 8 articles tient sous 155 signes, limite déjà imposée par le
  vérificateur. Rien à corriger dans les articles ; le script est à corriger dans BONDS.
- **Articles affichés sans clic** (Search Console, 15/10 au 12/11 ; peu d'impressions par requête, 7 au
  plus, donc signal faible) : deux titres de recherche reprennent la question tapée (« Peut-on être
  garant de plusieurs personnes ? », « Peut-on changer de garant en cours de bail ? ») ; deux
  descriptions répondent d'abord « Oui » (garant de plusieurs, louer sans avis d'imposition, qui
  nomme Visale). `a-quel-age-louer-un-appartement` et `acompte-reservation-location-appartement`
  laissés tels quels : leur titre suit déjà la requête. Effet à mesurer à J+14 (vers le 29/11).
- **Maillage** : le guide état des lieux renvoie vers les documents que le propriétaire doit fournir.
  Les trois liens proposés par Septune sont écartés : curatelle ↔ RIB (similarité de gabarit, sujets
  sans rapport) et accueil → DossierFacile (accueil des pôles Commerce et Design).
- Trois intitulés internes de faits Visale suivent la règle d'âge tranchée (« 30 ans ou moins »).
- Porte Septune `compare_sites` (production contre prévisualisation de `second/auto`) : aucun problème
  nouveau ni aggravé ; score 98 → 92 dû au seul `noindex` de prévisualisation. Puis production,
  contrôle des titres et du lien en ligne, IndexNow (136 adresses, HTTP 200).
- Build local en échec sur une erreur OneDrive (`readlink EINVAL` dans `.next`, dossier partagé avec
  un autre serveur) ; le build de prévisualisation Vercel a servi de contrôle.

## 2026-11-15 (nuit) — Trois guides piliers repris sur leur requête générale

Mesure de départ (Search Console, 15/10 au 12/11), par guide : répondre à une annonce 273 impressions
en position 6 (titre changé le 15/11, laissé à mesurer) ; **garant-caution 78, position 43** ;
**refus-de-dossier 51, position 44** ; **louer-sans-garant 30, position 76** ; préavis 23 (36) ;
dépôt de garantie 17 (47) ; dossier 14 (34) ; état des lieux 13 (36) ; Visale 13 (64). Clics : 2 en tout.

- Repris : garant-caution, louer-sans-garant, refus-de-dossier. Pour chacun, titre de recherche sur
  la requête tapée, description, sections que couvrent les trois premiers résultats (lus par
  WebSearch, moteur américain : Google.fr n'était pas lisible), questions de FAQ, sources.
- Cannibalisation : le guide garde la requête générale, l'article la question précise ; « garant
  obligatoire » et « pas de garant » vont à louer-sans-garant ; deux questions de FAQ en double entre
  les deux guides du garant retirées ; sept articles renvoient vers leur guide (ancres reprises).
- Correction juridique : le guide refus présentait la décision 2019-001 comme sanctionnant la nature
  des revenus ; elle retient le handicap (§ 36), et préférer des revenus d'activité n'est pas interdit
  en soi (§ 28).
- Relecture distincte : faits contrôlés à la source, formulations sans source adoucies, `FAITS.md`
  complété (12 lignes). Légifrance a bloqué le navigateur après l'art. 2288 : les art. 2297, 22-1 et
  l'art. 6 de la loi de 1990 restent appuyés sur leurs citations déjà relevées et sur service-public.
- Porte Septune : aucune régression (titres changés comme voulu ; écarts dus à l'échantillon de
  24 pages et au `noindex` de prévisualisation). Production, titres contrôlés en ligne, IndexNow
  (136 adresses, HTTP 200).
- **Mesure de l'effet : vers le 29/11**, avec la reprise des titres d'articles.

## 2026-11-19 — Visibilité auprès des assistants IA et de Google

- **Contrôle technique** : Septune `geo_audit` sur la production, **96/100** ; tous les robots IA de
  recherche autorisés, `llms.txt` bien formé, texte dans le HTML serveur partout, 85 intertitres en
  question. Seul manque : `sameAs` (profils à créer par Hugo). Parité HTML serveur sans JavaScript :
  accueil 1 072 mots, `/outils` 795, les trois outils de 1 196 à 1 435 mots.
- **Définition unique** (décision d'Hugo, mot pour mot) dans `lib/site.ts`, lue par le schéma
  `WebSite` / `Organization` et par `llms.txt` ; consignée dans `MESSAGE.md` et le brief. L'accueil
  reste au pôle Commerce : la phrase lui est proposée.
- **Cinq pages d'intention « outil »**, Terouva éditeur déclaré, définition reprise, ce qu'il fait et
  ne fait pas, liste d'attente sans date, aucun prix : `meilleures-applications-trouver-location`
  (comparatif par catégories), `jinka-application-location`, `alerte-location-appartement`,
  `automatiser-recherche-location`, `chasseur-immobilier-location`. Demande prouvée par
  l'autocomplétion, sauf « automatiser » (gardée pour les assistants IA, sujet d'Hugo). Publicité
  comparative relue (L122-1 et suivants). Relecture distincte : 5 publiables, 19 citations lues au
  navigateur (sites qui refusent le script).
- **Captures** : le format série accepte une figure ; trois captures de la démonstration de `/app`
  (données d'exemple), barre latérale retirée. Vérifiées en ligne sur mobile.
- **Mentions hors site** : `docs/seo/autorite/PLAN.md` et six brouillons dans `docs/seo/brouillons/` ;
  l'ancien `docs/plan-backlinks.md` est marqué remplacé.
- Porte Septune : aucune régression (l'« FAQ perdue » de `/blog` était le changement d'article à la
  une ; aucune des deux versions n'a de schéma FAQ). Production, IndexNow (141 adresses, HTTP 200).

## 2026-12-09 — Les deux vidéos d'Hugo : outils gratuits et filtre regex de la Search Console

- **Vidéo 1, dix outils gratuits.** Appliqués sans compte : parcours du site façon Screaming Frog
  (`verif-site-en-ligne`, toutes les pages en 200, aucun défaut) ; Lighthouse mobile, le moteur de
  PageSpeed Insights (l'API sans clé était à court de quota) : accueil 93 / 97 / 100 / 100
  (LCP 2,5 s), article 98 / 100 / 100 / 100, outil 99 / 100 / 100 / 100 ; test des résultats
  enrichis de Google : `datePublished` sans fuseau sur articles et guides. Corrigés et en production
  (`fbd21aa` dates, `c3735fc` contraste des onglets étapes, 3,64 → 5,06:1). Retest Google après mise
  en ligne : 0 problème. Porte Septune : aucun défaut nouveau.
- Écartés : Yoast (WordPress), Google Business Profile (réservé aux lieux ou zones de service, pas à
  un outil en ligne), Planner / Trends / AnswerThePublic / Ubersuggest (le registre a déjà ses
  sources ; Semrush est à sec).
- **Vidéo 2, la question longue en H2.** Performance › Résultats de recherche › 16 derniers mois ›
  filtre Requête › Personnalisé (regex), syntaxe RE2 (filtre regex : avril 2021 ; « ne correspond
  pas » : juin 2021). Trier par impressions ; pour chaque question, onglet Pages : si la page est
  entre 8 et 15 avec un CTR bas, ajouter la question mot pour mot en H2 et y répondre en deux
  phrases. Regex :
  - huit mots ou plus (celle de la vidéo) : `^(\S+\s+){7,}\S+$`
  - questions en français : `^(comment|pourquoi|combien|quand|quel|quelle|quels|quelles|qui|que|qu'|quoi|est-ce|peut-on|faut-il|dois-je|puis-je|où)[ '-]`
- **Filtre « requêtes de marque »** (annoncé par Google le 20/11/2025) : absent des sites à faible
  volume d'impressions, probablement le cas de terouva.com aujourd'hui.
- **Search Console lue le soir même** (Chrome d'Hugo). Total 16 mois (données depuis le 11/10) :
  70 clics, 6 990 impressions, position 17,1, 460 requêtes. Regex huit mots : 27 requêtes, 141
  impressions, 0 clic. Regex questions : 46 requêtes, 127 impressions, 0 clic.
- **Question en H2, cinq pages** (`4f64888`), chaque question déjà servie par sa page dédiée :
  guide répondre à une annonce (« bonjour je suis intéressé par votre annonce de location », 49 imp.,
  pos. 7,8), signer le bail le jour de la visite (« combien de temps entre la visite et la signature
  du bail », 36, 8,9 : section ajoutée), garant de plusieurs personnes (18 imp. en cinq formulations,
  6 à 10), à quel âge louer (6, 8,4), RSA-AAH et garant (4, 10,5). Notes « Ce qui a changé » datées.
  IndexNow (HTTP 200). Laissé : « bail à un seul nom mais vit en couple impôt » (3 imp.), il faudrait
  des faits fiscaux sourcés.
- **Mesures du 29/11 et du 3/12** (avant : 15/10 au 12/11, 29 jours ; après : 16/11 au 7/12,
  22 jours ; impressions, position) : garant de plusieurs 81 / 9,6 → 183 / 8,2 ; louer sans avis
  d'imposition 81 / 8,1 → 276 / 7,5 (1 clic) ; acompte 92 / 6,7 → 167 / 10,2 ; changer de garant
  99 / 11,5 → 115 / 12,6 ; à quel âge 130 / 6,2 → 97 / 6,7 ; guide répondre 273 / 6,0 → 243 / 7,0 ;
  guide garant-caution 78 / 43,2 → 220 / 65,7 (plus de requêtes génériques) ; refus 51 / 43,6 →
  60 / 43,9 ; louer sans garant 30 / 76,4 → 38 / 82,2. Les titres en question doublent ou triplent
  les impressions, pas encore les clics. Les trois guides piliers ne bougent pas.
- **Pages outil du 19/11** : seule `meilleures-applications-trouver-location` apparaît (44 imp.,
  31,5). Jinka : « Détectée, actuellement non indexée », jamais explorée.
- **Indexation** : 92 pages dans l'index, 59 hors index : 48 détectées non explorées, 8 explorées
  non indexées (7 images de partage et `flux.xml`, normal ; une vraie page,
  `location-appartement-pour-stage`), 3 redirections `http` / `www` (normal). Plan du site déclaré
  le 4/11, lu le 7/12, 141 adresses.
- **404 servie** : `/blog/negocier-le-loyer-avant-signature-bail` (absente du dépôt, affichée en
  position 1) redirige vers l'article (`48e6cd8`).
- **Indexation demandée** (accord d'Hugo, son Chrome, 9/12 au soir) pour neuf pages : les cinq
  modifiées et les quatre pages outil. Jinka était « Détectée, non indexée » ; alerte, automatiser
  et chasseur étaient « Google ne reconnaît pas cette URL », bien qu'au plan du site (lu le 7/12).
- **Remesure vers le 23/12** : mêmes regex, mêmes pages, état d'indexation des neuf.

## 2026-12-09 (nuit) — Titres de recherche alignés sur les requêtes réelles

- **Méthode** : Search Console, filtre Page, 16 mois ; requêtes visibles par page (Google masque
  les rares : 394 impressions pour 11 visibles sur louer-sans-avis). On retitre quand la formulation
  dominante manque au titre.
- **Six titres de recherche** (`101e2fd`, puis `location-sans-bail-ecrit`) : « Acte de
  cautionnement : signature électronique » (92 + 32 imp., pos. 27 à 47) ; « Loyer au prorata :
  calcul du premier mois » et « prorata temporis » en description (une soixantaine, 40 à 70) ;
  « Louer en couple : bail au nom de deux personnes ? » (32, pos. 51) ; « Combien doit gagner un
  garant pour une location ? » (6, 15 à 25) ; « Bail non écrit : quelle valeur, quels droits ? »
  (20, pos. 86). Description de changer-de-garant : répond « Oui » d'abord. IndexNow HTTP 200.
- Laissé : les pages en position 6 à 9 sans clic (louer sans avis, deux garants, à quel âge…) ;
  leurs descriptions répondent déjà d'abord, et leurs requêtes sont surtout masquées.
- **Sujets d'articles repérés** (à passer au registre) : payer plusieurs mois de loyer d'avance
  (« peut on payer 1 an de loyer d'avance », 6 + 4 imp., servi au hasard par le prorata, pos. 42 à
  48) ; « garant en ligne » (15, pos. 42) ; « actionner le garant » (13, pos. 41) ; « nouvel acte de
  cautionnement » (23, pos. 40) ; « modele lettre refus dossier location » (16, pos. 62).
- **Remesure vers le 23/12**, avec les neuf pages dont l'indexation a été demandée.
- **Suite, les cinq sujets** : chacun a déjà sa page dans Google (Search Console, détail par page) ;
  un article de plus l'aurait concurrencée, on complète. Sections ajoutées : « Faut-il un nouvel acte
  de cautionnement ? » (changer de garant), « Peut-on proposer de payer un an de loyer d'avance ? »
  (loyer d'avance, plutôt que le prorata qui reçoit la requête) ; modèle de message pour demander le
  motif (guide refus de dossier). « actionner le garant » a déjà son intertitre dans le guide garant ;
  « garant en ligne » arrive sur l'article retitré. Relu par blog-relecteur (deux faits ajoutés).
  Règle de l'article 22 (pas de dépôt si loyer payé d'avance plus de deux mois) non citée : Légifrance
  bloque la lecture automatique, à relever à la main avant de l'écrire. IndexNow HTTP 200.

## 2026-12-26 : passe « standards Opus 5.6 » (app, encadrement des loyers)

- **App `/app`** : même fenêtre que l'accueil, verdict en deux mots au lieu de la note sur 100. Deux
  défauts corrigés avec test : âge des annonces faux d'une à deux heures, date d'envoi effacée.
- **Blog** : `/blog/encadrement-des-loyers-prolonge` remplace le brouillon qui attendait le vote (loi
  n° 2026-1072 du 21 novembre 2026). Sources : ANIL n° 2026-12 et fiche F1314. Relu par blog-relecteur,
  quatre corrections appliquées. Captures de l'app refaites dans quatre articles.
- **Porte** : 1 771 tests, build Vercel, Septune production contre préversion : aucun problème nouveau.
- **En ligne** (`ecc9845`), parcours rejoués sur terouva.com, IndexNow envoyé pour neuf pages.
- **À faire** : repasser les articles « 1er janvier 2027 » (DPE, zone tendue) début janvier.

## 2026-12-26 (soir) : remesure Search Console

Deux fenêtres de 15 jours : avant = 25/11 au 9/12, après = 10/12 au 24/12. Petits volumes et période de
fêtes : des indices, pas des preuves.

- **Site** : clics 30 → 24, impressions 2 900 → 3 170, position 19,4 → 18,2. Total depuis le 11/10 :
  98 clics, 10 600 impressions, position 17,4 (le 9/12 : 70 clics, 6 990, 17,1).
- **Indexation** : 92 → 132 pages dans l'index, 59 → 21 hors index (3 redirections, 12 explorées non
  indexées, 6 détectées). Vraies pages explorées non indexées : `trouver-un-appartement-rapidement`,
  `location-appartement-pour-stage`, `louer-en-apprentissage-alternance`. Détectées : clauses abusives,
  logement décent, retraité, épargne, loyer en espèces, travaux promis.
- **Les quatre pages outil demandées le 9/12 reçoivent des impressions** : alerte 0 → 43 (pos. 16,4), Jinka
  0 → 43 (19,7), automatiser 3 (8,7), chasseur 1. Mais `meilleures-applications` 54 (29,8) → 1.
- **Question en H2** : « combien de temps entre la visite et la signature du bail » 8,2 → 3,8, premier
  clic ; « bonjour je suis intéressé… » 8,6 → 5,6 ; garant de plusieurs 124 / 7,9 → 243 / 7,1, un clic ;
  question AAH 10,3 → 7,3 ; à quel âge louer 105 → 74, position égale (6,5).
- **Titres changés le 9/12 : pas de gain.** Acte de cautionnement 95 / 27,5 → 52 / 45,0 (« signature
  électronique » 30,6 → 47,4 ; « en ligne » 35,8 → 86,0) ; prorata 129 / 27,7 → 32 / 22,8 ; bail non écrit
  38 / 48,5 → 13 / 69,1 ; revenu du garant 54 / 10,0 → 21 / 8,2 ; bail en couple 68 / 27,4 → 54 / 28,3,
  un clic. Description de changer de garant : 55 / 12,2 → 67 / 19,1.
- **Nouvelle requête** : « dossier locataire leboncoin », 68 impressions, position 80,7.
- **Indexation demandée** pour `/blog/encadrement-des-loyers-prolonge` (inconnue de Google avant).
- **Ancien titre rétabli** (accord d'Hugo, `192968c`, en ligne le 26/12) pour l'acte de cautionnement :
  « Garant loin : signer l'acte de caution à distance ». La description du 9/12 reste. IndexNow envoyé.
- **Prochaine mesure** vers le 12/01/2027, hors fêtes, mêmes fenêtres de 15 jours.
