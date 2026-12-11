# Vague 3, session `vitrine` (11 décembre 2026)

Sections 4 à 7 de l'accueil, d'après `VAGUE-3.md` et la maquette validée.

## Fait

- **Messages** : la lettre du milieu (Camille Martin) se lit en entier, de « Bonjour » au téléphone,
  en Fraunces 17 px sur une carte de 42 rem ; Yanis et Awa sont posées derrière, inclinées de 5°,
  le bas fondu dans le crème au lieu d'être coupé net. Téléphone : la lettre du milieu seule.
- **Outils** : fond papier-2, chaque carte montre ce que l'outil produit (checklist cochée avec la
  pièce interdite en rouge, tons du message et début du brouillon « chaleureux », 800 € calculé par
  `MULTIPLE_USAGE`), le nom dessous. Plus de vignette de dossier sur l'accueil.
- **Questions** : plus de boîte sombre ; liste centrée de 51 rem, filets `rule-fort`, « + » orange
  qui pivote en « × ». `FAQ_ITEMS` inchangé, `<details>` gardé (FAQPage).
- **Clôture** : titre à 80 px au plus, prix en une ligne, pilule de 35 rem (bouton 60 px), une seule
  ligne dessous : la remise (`TARIF.remise`, plus de coupon pointillé), « Pas de publicité »,
  « Confidentialité ». `WaitlistForm` accepte maintenant un `avant` en ReactNode.
- Hauteurs à 1440 (`offsetHeight`, mouvement réduit) : messages 932, outils 846, questions 871
  (première ouverte), inscription 626. tsc propre, zéro erreur console.
- Captures 1440 et 375 (playwright-cli, session `vitrine`) dans le scratchpad de la session.

## Reste

- Messages dépasse de 32 px les 900 : le titre passe sur trois lignes à 1440 (voir Cheffe).
- La réassurance « Dans votre navigateur, sans installation » (`SIGNUP.platforms`) n'est plus
  affichée à la clôture : la maquette n'y met qu'une ligne. À trancher par le pôle Commerce.

## Cheffe

- `TitreSection` (max-w-5xl) casse « Un message qui donne envie » et « Votre message et votre
  dossier, » en deux lignes à 1440 ; la maquette les tient sur une. Élargir à 6xl réglerait les deux.

## Leçon

- `.monde-papier` est déclaré dans `globals.css` après les `@import` : une feuille de zone qui veut
  un autre fond doit doubler la classe (`.outils.monde-papier`).

## Passe de corrections (critiques, 11 décembre)

- Messages : une seule lettre de 52 rem, trois pastilles de ton (onglets ARIA, flèches) dans `MessagesTons.tsx` ; Yanis par défaut, plus de lettres latérales ; au pouce, fondu après une douzaine de lignes.
- Outils : aperçus entiers (phrase complète, « 800 € » en 56 px), texte à 15-16 px, coches de 23 px, fond crème mêlé à 10 % d'orange brûlé, pilule encre « Tous les outils ».
- Clôture : « 7 € » en chiffre héros (184 px à 1440) au-dessus du titre, la suite en 20 px, réassurances en 14 px. Réponses des questions vérifiées à 16 px.
- 1440 : messages 945, outils 862, questions 871, clôture 800. tsc propre, zéro erreur console, pas de débordement à 375.
- Reste : Messages dépasse les 900 de 45 px ; à 375 la pastille « Professionnel » de la carte message passe à la ligne.
