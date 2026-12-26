# Direction artistique de Terouva

> Écrit le 21 octobre 2026, réécrit le 30 octobre 2026 après la seconde refonte
> graphique. La première version corrigeait des défauts ; celle-ci pose un parti
> pris. Un site d'où l'on a retiré tout ce qui dépasse est propre et
> interchangeable : la direction ne naît pas de la suppression des erreurs.

## Révision du 30 octobre au soir : la nuit devient la base

Hugo a vu la version « papier dominant » et a tranché : « le fond blanc
éblouit ». Les briefs et la checklist BONDS sont des inspirations, pas des
règles ; son point de vue évolue, et c'est la dernière décision qui compte.
Trois décisions du soir :

- **Nuit dominante.** L'accueil, les outils, les textes courts et le pied sont
  sur minuit `#02070a`. Le papier chaud ne reste que là où on lit longtemps : les
  guides, les CGU, la confidentialité, et la feuille d'annonce de l'accueil,
  posée comme une feuille sur une table sombre. Techniquement, les jetons
  gardent leurs noms et la classe `.monde-papier` les redéfinit : les coquilles
  ne savent pas dans quel monde elles sont rendues.
- **Bleu électrique et orange** à la place du magenta. Le bleu `#0297de` est
  l'accent d'interface (liens, focus, état actif, jauges, arc du cadran), sur
  papier il s'assombrit en `#0a6aa8` pour tenir 4,5:1. L'orange `#fc734d` est
  l'accent d'action : le bouton principal d'un écran, texte minuit, jamais
  blanc (2,73:1). La marque passe au carré bleu, favicon et images de partage
  comprises.
- **Un halo franc** sur toute la section d'accueil, titre compris : lueur
  orange qui monte du bas, flancs bleus, rayons verticaux, comme la référence.
  La checklist pas-IA le classe en signal n°1 ; Hugo tranche, et c'est noté
  dans `bonds-lock.json` pour que l'audit ne le remonte plus. C'est le seul
  dégradé du site, et c'est ce qui fait l'accueil.

Puis, une heure plus tard, trois retouches sur ses retours (« un bordel sans
nom », « trop sombre », « ça ne ressemble pas assez à l'image ») :
l'accueil reprend la composition de la référence, titre centré sur l'aurore,
chiffres de part et d'autre, trois panneaux produit qui mordent la section
suivante ; le masthead tient en une ligne avec deux boutons ; la base passe
du noir au bleu nuit `#081120` ; l'orange circule (numéros d'index, chiffres
clés, arc de la note, bouton) et le bleu clair porte les mentions ; tout entre
en scène à l'arrivée et l'aurore dérive lentement.

Le 31 octobre, deux retouches de plus. La mention « France · 2026 » disparaît
(« typique d'une IA ») : il ne reste que « Bientôt disponible ». Et les rayons
verticaux, qui faisaient lignes de cahier, deviennent un **graphique en
bâtons** : soixante traits verticaux épais qui poussent depuis le bas du hero
et dont les sommets dessinent la courbe, montée progressive, montée en pic,
descente en pic, descente progressive. Bleus à la base, orange au sommet des
plus hauts ; ils poussent à l'arrivée depuis le centre, puis ondulent
lentement. Un fondu vers le haut les efface là où passe le texte : « attention
à ce que ça ne cache pas le texte ». Sur petit écran ils gardent leur
proportion, se posent derrière les chiffres clés, un bâton sur deux.

Le 31 octobre encore, Hugo envoie deux images de sa référence et demande de
lui ressembler, « trois étapes pour avoir un design mémorable ». L'accueil
les suit dans l'ordre. Un : le **rideau de lumière**, un mur de fins traits
verticaux serrés, bleu électrique, sous le titre, dont la silhouette dessine
la courbe (montée progressive, pic au centre, descente progressive) avec un
léger aléa d'un trait à l'autre ; il se lève à l'arrivée, respire, une lueur
le balaie ; le titre reste au-dessus, rien ne passe derrière ; sur petit écran
il devient une bande entre le texte et les chiffres. Deux : les chiffres de
part et d'autre, et un **bouton rond** « Voir la démo » posé au sommet du
rideau, l'inscription en lien dessous et en pilule dans le masthead. Trois :
la **chaleur**, cœur orange au bas du rideau et de l'aurore, et les trois
panneaux produit en **perspective** (les extérieurs pivotent vers le centre),
légende à point bleu au-dessus de chacun, coins arrondis. Les boutons passent
en pilule sur tout le site, le sous-titre en DM Mono, quelques étoiles fixes
dans le haut du cadre. Puis, sur son retour (« le reste du hero doit suivre le
dégradé, exactement comme sur la photo »), le halo cesse d'être une lueur sur
la nuit : c'est un champ plein, nuit en haut, bleu électrique au milieu, cœur
pêche en bas, flancs bleus, et les traits du rideau ne sont plus que des
stries plus claires dessus. Les textes posés sur le clair (lien sous le bouton
rond, légendes des panneaux) prennent une pastille de nuit translucide.
Enfin, troisième image (« étends plus sur la page, exactement comme sur la
photo, je veux tout copier ») : le champ remonte derrière le masthead, de
fines stries couvrent tout le hero, le faisceau cyan monte derrière le titre,
l'orange, le pêche et le rose occupent le tiers bas où reposent les panneaux.
Le titre tient en deux lignes au sommet ; dessous, une rangée flèche ronde et
chiffres blancs à gauche, texte et bouton rond au centre, chiffres et flèche à
droite. Les **flèches** ne sont pas décoratives : elles font défiler les six
annonces de la démonstration dans les trois panneaux (annonce, note, message),
et les barres du graphique de notes se cliquent aussi. Panneaux comme la
référence : blanc à gauche, vitre claire au centre, nuit à droite. Le masthead
prend un point orange sur la rubrique en cours et un bouton blanc « Être
prévenu ». Le pied de page se ferme sur la même aurore, derrière le grand
logotype. La vidéo de promotion est refaite dans ce design : même scénario,
champ et rideau en fond, et le récit passe du froid au chaud, l'orange
montant quand Terouva entre en scène.
Techniquement le rideau est du CSS pur : un champ de
couleur masqué par une silhouette SVG en escalier calculée au rendu, puis par
un motif de barres au même pas ; aucun élément par trait.

Le reste du document décrit le système tel qu'il tient toujours : trois voix,
six coquilles, les trois gestes, la grille. Là où il dit « papier chaud » pour
la page, lire « minuit », sauf dans les guides.

## Révision du 5 novembre : tout le site au niveau du hero

Le pôle Design a fait travailler six sessions de zone, puis une passe finale
(mouvement, performance, contrôle). Le hero ne bouge pas ; le reste le rejoint
sans le copier, une matière par section au lieu d'une suite de cartes bleu nuit
au même grain. Le détail, zone par zone, est dans `docs/design/journal/`.

- **Navigation.** Sur téléphone, passé le premier écran, la barre descend sous le
  pouce (« Menu » et « Être prévenu ») et se range quand le formulaire est à
  l'écran. L'action vise le formulaire de la page courante. Le blog entre dans la
  barre. La fin de page est un cadre de nuit, même sur papier.
- **Récit** (rail et avant / après). Le rail prend la lumière ; l'avant / après
  devient une frise sur une seule échelle de temps, l'écart en surface.
- **Produit.** Les fonctions forment un seul instrument, une plaque ; les
  messages sont des lettres de papier qu'on ouvre.
- **Visuels.** Chaque outil et chaque guide a une vignette SVG : l'objet dont il
  parle, en papier chaud posé sur la nuit, au-dessus d'un petit rideau de bâtons
  tiré de son chemin. Plus de capture d'écran en carte, plus de zone vide. La règle
  pour un nouveau guide est dans `docs/design/journal/visuels.md`.
- **Arrivée.** La FAQ est un index numéroté ; l'inscription répond au hero, un
  guichet en une pilule, et le succès est un billet.
- **Lecture.** Une colonne de revue (34 rem, 18 px, césure française), un sommaire
  qui suit, l'index du blog qui finit en table des matières.
- **Mouvement et mesure.** `prefers-reduced-motion` donne un rendu statique
  complet. Lighthouse mobile simulé : performance 88 à 93, accessibilité 100, CLS
  nul sur les guides et les outils (il était à 0,16 et 0,21), LCP entre 2,9 et
  3,5 s à confirmer sur la prévisualisation.
- **Jeton ajouté** : `--color-night-bad`, le rouge d'erreur du monde nuit, que le
  papier ne redéfinit pas.

## Le parti pris, en une phrase

**Terouva est un dossier de presse immobilier dans lequel est encastré un
instrument de mesure.** Deux mondes, visuellement opposés, et le passage de
l'un à l'autre correspond à un changement de nature du contenu : le papier
parle, l'instrument mesure.

| | Monde papier | Monde nuit |
|---|---|---|
| Ce qu'il porte | les guides, les droits, le discours, la confiance | l'outil, le score, la donnée, la démonstration |
| Fond | papier chaud `#f7f3ed` | encre `#17181a` |
| Voix | Fraunces à fort contraste, grandes tailles, beaucoup de vide | Archivo et DM Mono, petites tailles, densité |
| Rythme | lent, aéré, asymétrique (`--spacing-pas`) | serré, aligné, tabulaire (`--spacing-pas-nuit`) |
| Preuve | filets, numéros dans la marge, références d'articles de loi | chiffres, jauges, horodatages |

Trois gestes tiennent la différence entre « correct » et « on s'arrête de
défiler » : **le chevauchement** (le panneau d'accueil mord le visuel, le cadran
dépasse de sa bande, le logotype est coupé par le bord bas), **la typographie
comme matière** (le logotype du pied remplit la largeur), **l'index plutôt que
la carte** (toute liste est une suite de lignes à filets, numéro à gauche,
mention à droite).

## Typographie : trois voix, une par fonction

| Voix | Police | Où, exclusivement |
|---|---|---|
| Titre | **Fraunces** (variable, axes SOFT 0, WONK 1, opsz) | niveaux 1 et 2 du monde papier, chiffres clés, mentions italiques, logotype, numéros dans la marge |
| Texte et interface | **Archivo** | corps, navigation, boutons, libellés, niveaux 3 et au-delà, **tous les titres du monde nuit** |
| Instrument | **DM Mono** | monde nuit : champs (`.champ`), scores, horodatages ; et les références d'articles de loi (`.loi`) dans les guides |

Interdits : graisse au-dessus de 500 sur Fraunces ; capitales espacées sur un
titre ; `text-transform: uppercase` sur Fraunces. Les capitales sont réservées
à `.champ`, en monospace. La serif n'entre pas dans le monde nuit, la monospace
n'entre pas dans le monde papier hors `.loi`.

Classes : `.titre` / `.titre--petit`, `.mention`, `.enonce` (38 rem), `.marge`,
`.champ`, `.loi`, `.numero`. Échelles dans `@theme` (`--text-titre-1` …
`--text-nuit-champ`), fluides entre 390 et 1440 px.

## Couleur : deux bases par monde, un accent par monde

Le fait qui décide de tout : `#c92d6a` sur `#17181a` donne 3,58:1. Le magenta
de marque ne porte donc jamais de texte sur fond sombre. Le monde nuit reçoit
`--color-night-accent: #e85a8f` (5,32:1), et le texte d'un bouton nuit est à
l'encre (4,8:1), jamais en blanc (3,75:1).

**L'accent, quatre emplois et pas un cinquième** : le bouton d'action principal
d'un écran (un seul), les liens dans le corps, l'état actif ou le focus, le
remplissage de la jauge de score. Chevrons, puces, coches, filets, icônes : à
l'encre. **Le vert a disparu des scores** : un score se dit par sa valeur et sa
jauge.

Tokens dans `apps/web/app/globals.css`, tous les rapports de contraste calculés
en commentaire. Aucune couleur en dur dans les composants ; `lib/og.tsx` reprend
les valeurs pour les images de partage.

## Grille et rythme

Douze colonnes (`.grille`), 88 rem au plus. **Deux sections consécutives ne
démarrent jamais à la même colonne.** Mesure de lecture : 38 rem pour l'énoncé,
34 rem à 18 px pour la prose des guides et des articles (environ 68 signes mesurés, révision du 5 novembre). Aucun arrondi au-delà de 4 px.

## Six coquilles, pas une de plus

`apps/web/components/layout/coquilles/`. Les sections les consomment, elles ne
les réinventent pas. Chacune apparaît au plus deux fois sur l'accueil, jamais
deux fois de suite.

| | Coquille | Sur l'accueil |
|---|---|---|
| A | `PleinCadre` : visuel bord à bord, panneau chevauchant, ligne de base | l'accueil (annonce composée en HTML, pas de photographie) |
| B | `PapierLarge` : énoncé en colonne 2 ou 3, seconde voix dans un cadre à droite, cadre illustré dessous | le problème (la vie d'une annonce), la confidentialité (où vivent vos données) |
| C | `IndexFilets` : lignes numérotées à filets, mention à droite | ce que fait l'outil, guides et outils |
| D | `BandeNuit` : fond encre, densité, un élément qui dépasse | l'instrument (cadran, décomposition, annonces, vidéo), questions et inscription |
| E | `Mosaique` : tuiles de tailles inégales, défilantes | les messages |
| F | `PiedLogotype` : colonnes intitulées, logotype coupé par le bord bas | le pied |

Le masthead est un en-tête de publication : logotype grand, trois colonnes
intitulées, non collant ; une barre compacte revient après 70 vh. Sur petit
écran, un panneau plein écran qui piège le focus et se ferme à Échap.

## Mouvement

Une courbe, `--ease-terouva: cubic-bezier(0.22, 0.75, 0.3, 1)`. Quatre gestes :
le filet se trace (`.filet-trace`), le bloc monte (`.monte`, cinq ensemble au
plus, 80 ms d'écart), le cadre entre (`.encadre` : il monte, son arête bleue
puis orange se trace, son contenu arrive pièce par pièce), le cadran se remplit
(une fois, 900 ms, décomposition à 80 ms d'écart). Au survol, une seule chose
bouge par élément. `@media print` révèle tout et rend le monde nuit clair ;
`prefers-reduced-motion` éteint tout.

**Tout ne joue qu'en descendant** (Hugo, 1er novembre : « pour éviter la
friction quand on remonte »). Les apparitions étaient liées au défilement et
se rejouaient à l'envers en remontant. Un seul observateur
(`components/ui/Revelateur.tsx`) les déclenche désormais, une fois, quand le
bloc entre dans l'écran pendant qu'on descend. Ce qui entre pendant qu'on
remonte, ou ce qui est déjà à l'écran à l'ouverture, est là sans animation.
Sans JavaScript, rien n'est caché.

## Imagerie

Pas de photographie, ni de stock, ni d'image générée. Le visuel plein cadre est
fait de la matière du produit : une annonce, un écran. Un seul cercle sur tout
le site, le cadran.

## Ce qu'on ne fait pas

Une bande sombre posée sur une page claire banale ; des cartes arrondies
remplacées par des cartes carrées (la réponse est de retirer un niveau de
contenant) ; la serif dans le monde nuit ; animer tout ce qui est survolable ;
toucher aux textes des guides ou au balisage pour des raisons de mise en page.

## D'où vient cette direction

Trois sources du 30 octobre 2026, dont on prend la structure, jamais l'effet :
une maquette d'architecture d'intérieur (masthead à plan du site, panneau
chevauchant, index à filets, logotype géant), une maquette de complément
alimentaire (bande instrumentée, module circulaire, monospace ; refusés : le halo
violet et les panneaux vitrés), un reel sur la couleur (deux bases sages, un
accent inattendu sur petite surface).

## Révision du 11 décembre : montrer le produit (vague 3)

Hugo : le hero tient, le reste ne présente pas bien les choses. Maquette Claude Design validée
(https://claude.ai/artifact/DFUERPmCsjW2UFgJTJEVzQ, source `docs/design/VAGUE-3-maquette.dc.html`),
brief `docs/design/VAGUE-3.md`, journaux `docs/design/journal/v3-*.md`.

- Le point focal de la page est une **fenêtre de l'app** en trois zones (annonces du jour, annonce
  ouverte et son verdict, message prêt) que quatre onglets éclairent zone par zone ; sur téléphone,
  une étape à la fois. On garde onglets plus scène, jamais N cartes empilées.
- Une idée par section, un visuel par section : icônes seules, un chiffre géant (64 %), une lettre
  lisible en entier avec trois tons, des outils qui montrent ce qu'ils produisent, un prix géant en
  clôture (7 €).
- Rythme : crème, nuit (64 %), crème, bande chaude (outils, crème mêlé à 10 % d'orange), crème, nuit.
- « Être prévenu » revient sous la fenêtre, sous le 64 % et à la clôture.
- Aucun texte sous 14 px dans les visuels du produit ; zones atténuées à 0,6 au plus bas.

## Révision du 26 décembre : l'app rejoint la vitrine

- `/app` montre la fenêtre promise par l'accueil : les annonces, celle qui est ouverte et son verdict,
  le message prêt. Trois zones dès 1 366 px, deux en dessous, une fiche qui se déplie sur téléphone.
- Un verdict en deux mots remplace la note sur 100 : « Vaut le coup », « À regarder », « Pourquoi pas »,
  ou le défaut principal (« Hors budget », « Trop petit »).
- Le bouton orange passe avant le texte du message : il se voit sans défiler sur un petit portable.
- Fond papier, boutons en pilule de 44 px, ni italique ni surtitre.
