# Vague 3, session `produit` : Plateformes, Étapes, le temps (11 décembre 2026)

## Fait
- **Étapes** : la petite carte dans un grand cadre vide devient une grande fenêtre de l'app
  (barre, `terouva.com/app`) en trois zones : annonces du jour (3 annonces, verdicts « Vaut le
  coup », « Trop petit », « Hors budget »), annonce ouverte (prix, verdict, trois raisons tirées de
  `DECOMPOSITION`), message prêt (le brouillon réel de `EXEMPLES_ACCUEIL[0]`, sans le téléphone).
  L'onglet actif éclaire sa zone (anneau orange intérieur), les autres passent à 0,42 d'opacité ;
  l'étape 4 éclaire le message et entoure les deux boutons dessinés. « Être prévenu » dessous.
- La section est redevenue serveur ; seuls les onglets vivent en client dans un nouveau fichier,
  `components/sections/EtapesOnglets.tsx`, qui reçoit la fenêtre en enfant. Lecture auto 5 s,
  pause au survol, flèches, Début et Fin conservés.
- **Plateformes** : carte des gains et onglets retirés, tuiles de 88 px, composant serveur.
- **Le temps** : un seul « 64 % » géant (64,3 %, MESSAGE.md), deux lignes, la source.
  `TempsCompteur.tsx` supprimé (plus utilisé) ; règles mortes du rail et du verre retirées.
- Mesures à 1440 : Plateformes 471 px, temps 706 px, onglets + fenêtre 749 px (section 1 285 px
  avec titre et bouton, sous l'exception de 1 150 px pour la fenêtre). tsc propre.
- Captures 1440 et 375 en mouvement réduit (`playwright-cli -s=produit`), regardées à côté de
  la maquette : composition conforme ; à 375, trois cartes empilées, onglets en rangée qui défile.

## Reste
- À 375, la section Étapes est longue (trois cartes complètes) ; si la critique le relève,
  replier la lettre à 6 lignes sur téléphone.
- `PLATEFORMES.liste[].gains` (lib/content.ts) n'est plus lu nulle part.

## Cheffe
- Rien à toucher dans `globals.css`. Une console a montré un 500 passager du serveur partagé
  pendant une recompilation ; la page se chargeait ensuite.

## Leçon
- Une fenêtre en trois zones atténuées dit mieux le parcours que quatre écrans qui se remplacent :
  on voit l'app entière et l'œil suit l'orange.

## Passe de corrections (11 décembre, après les deux critiques)
- Fenêtre : rien sous 14 px (vérifié par script), titres d'annonce et lettre à 16 px, étiquettes en `ink-2` ; zones inactives à 0,6 par leurs enfants, boutons du message toujours en pleine couleur.
- 375 : quatre pastilles numérotées, titre de l'étape active dessous, seule la zone active affichée ; section de 921 à 1 230 px selon l'étape (était 2 119).
- Plateformes : tuiles 104 px, légendes 14 px ; vide entre plateformes et étapes réduit de 96 + 64 px à 32 + 0 px à 1440.
- Bande 64 % : bouton « Être prévenu » sous la source (même classe que sous la fenêtre). À 1440 : 802 px ; Étapes 1 306 px.
