# Vague 3 du pôle Design : montrer le produit

> Brief de la cheffe, 11 décembre 2026. Chaque session lit ce fichier, `docs/design/REFERENCE.md`
> (la manière FanClaw et Rushlot, toujours valable), la maquette, puis ses propres fichiers. Rien
> d'autre.

## Ce qu'Hugo a dit

« Le hero, ça va, mais c'est le reste. Il faut améliorer notre design, la façon dont on présente les
choses, sans que ça fasse IA. » Il a validé la maquette Claude Design le 11/12 (« Oui, lance-les ») :
https://claude.ai/artifact/DFUERPmCsjW2UFgJTJEVzQ. Sa source est copiée dans
`docs/design/VAGUE-3-maquette.dc.html` (HTML lisible : styles en ligne, données dans `renderVals()`).
**La maquette fait foi pour la composition, les tailles et l'ordre.** Les couleurs et polices restent
les jetons du site (`globals.css`, monde `monde-papier` sur crème).

## Le constat (site en ligne, 1440 px)

1. On ne voit jamais le produit : dans `Etapes`, une petite carte d'annonce flotte dans un grand
   cadre vide. FanClaw met une grande fenêtre de l'app au centre de la page ; c'est ce qui manque.
2. La carte sous les icônes de `Plateformes` redit les étapes en petit.
3. La bande nuit de `Problem` a deux colonnes et deux points focaux.
4. Les lettres de `Messages` sont petites et coupées sur les bords ; aucune ne se lit en entier.
5. `Outils` : trois cartes à icône de dossier, l'air d'un modèle tout fait.
6. Les questions sont une boîte sombre posée sur le crème.

## La page (hero, nav et pied ne bougent pas)

| # | Section | Fond | Dans la maquette | Session |
|---|---|---|---|---|
| 1 | Plateformes : titre géant, icônes officielles en grand (88 px), **plus de carte dessous** | crème | « Partout où vous cherchez. » | `produit` |
| 2 | Étapes : 4 onglets côte à côte + **une grande fenêtre de l'app** en trois zones (annonces du jour, annonce ouverte avec verdict, message prêt) ; l'onglet actif éclaire sa zone, les autres s'atténuent ; bouton « Être prévenu » dessous | crème | « De l'alerte à votre réponse » | `produit` |
| 3 | Le temps : **un seul chiffre géant** (64 %, source MESSAGE.md), deux lignes, la source ; plus de colonne d'exemple | nuit | « 64 % » | `produit` |
| 4 | Messages : lettre du milieu grande et lisible en entier, deux lettres inclinées derrière | crème | « Un message qui donne envie » | `vitrine` |
| 5 | Outils : chaque carte montre **ce que l'outil produit** (liste cochée, message et ses tons, montant du loyer), le nom dessous | papier-2 | « Votre message et votre dossier » | `vitrine` |
| 6 | Questions : liste centrée, filets fins, « + » orange ; plus de boîte sombre | crème | « Avant de vous inscrire. » | `vitrine` |
| 7 | Clôture : titre, prix, formulaire en pilule, une ligne | nuit | `#inscription` | `vitrine` |

## Qui fait quoi (fichiers disjoints)

| Session | Possède | Feuilles |
|---|---|---|
| `produit` | `components/sections/{Plateformes,Etapes,Problem,TempsCompteur}.tsx` | `app/styles/{plateformes,accueil-etapes,accueil-recit}.css` |
| `vitrine` | `components/sections/{Messages,Outils,Inscription}.tsx`, `components/ui/{Questions,WaitlistForm}.tsx` | `app/styles/{accueil-produit,visuels,arrivee}.css` |

À la cheffe : `globals.css`, jetons, `TitreSection`, `Hero*`, `Nav`, `Footer`, `app/page.tsx`. Une
session qui a besoin d'y toucher l'écrit dans son journal, section « Cheffe ». `HeroExemples` peut
être **importé** (ses annonces reconstituées servent la fenêtre de l'app), pas modifié.

## Texte

Aucun texte nouveau (pôle Commerce). On garde les titres et phrases du site, on coupe ce qui dépasse
deux lignes sous un titre. Les libellés de la fenêtre de l'app (« Annonces du jour », « Vaut le
coup », « Hors budget », « Copier le message », « Ouvrir l'annonce ») sont de l'interface de démo,
permis. Le prix vient de `TARIF` (`lib/content.ts`), les questions de `FAQ_ITEMS` : ne rien recopier
en dur. Interdits : tiret cadratin, emoji, faux avis, « envoie à votre place ».

## Règles

- Mobile d'abord : à 375 px, la fenêtre de l'app devient trois cartes empilées, les onglets une rangée
  qui défile ; titres vers 40 px ; zones tactiles ≥ 44 px.
- Une section ≤ un écran à 1440 (≈ 900 px), mesuré par `offsetHeight` après défilement ; la fenêtre
  de l'app est la seule exception (≤ 1 150 px avec ses onglets).
- Onglets : vrais `button` avec `role="tab"`, `aria-selected`, flèches gauche et droite ; l'atténuation
  passe par l'opacité (pas de texte sous 4,5:1 dans la zone active).
- Mouvement : transitions 200-300 ms, easing maison du site, rien sous `prefers-reduced-motion`.
- Rendu serveur : les sections restent des composants serveur ; seule la feuille interactive (les
  onglets) porte `"use client"`.
- Commit **de ses chemins seulement** (`git commit -m "…" -- <chemins>`, jamais `git add -A`), pas de
  push, pas de `globals.css`.

## Fini quand (make it)

1. `node node_modules/typescript/bin/tsc --noEmit` propre dans `apps/web`.
2. Une capture 1440 et une 375 de ses sections, en mouvement réduit, avec **son propre navigateur**
   (skill `playwright-cli`, pas le MCP partagé), regardées une fois, à côté de la maquette. Serveur
   partagé : `http://127.0.0.1:3031` (déjà lancé ; ne pas le relancer).
3. Commit, puis `docs/design/journal/v3-<session>.md` en 30 lignes au plus : fait, reste, cheffe,
   leçon.

Pas de Lighthouse, pas d'audit, pas de sous-agent : les deux critiques passent ensuite sur toute la
page et leurs corrections reviennent en une passe.
