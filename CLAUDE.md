# Mes Recettes

App web statique (une page) — carnet de recettes de cuisine personnel, installable en PWA sur iPhone/mobile.

## Structure

- `index.html` — tout l'appli : CSS (thème clair/sombre via variables CSS), et un unique script JS.
  - `FAMILIES` — catégories de recettes (apéritif, entrée, plat, pain, sauce, dessert) avec leurs couleurs.
  - `RECIPES` — tableau JS codé en dur, une entrée par recette : `id`, `title`, `family`, `subtitle`, `time`, `tags`, `intro`, `sections` (chacune avec `heading` + `ingredients`/`steps`/`notes`). Entouré des marqueurs `/* RECIPES:START */` … `/* RECIPES:END */` — ne pas les retirer, ils servent de point d'ancrage pour la réécriture automatique du fichier (voir "Édition en direct" ci-dessous).
  - Favoris stockés dans `localStorage` (clé `FAV_KEY`), pas de backend.
  - Recherche + filtre par famille + filtre favoris, tout côté client.
- `sw.js` — service worker : stratégie réseau-prioritaire avec fallback cache (`recettes-cache-v1`), pour permettre un usage hors-ligne basique.

## Pour ajouter une recette

Depuis l'appli, en mode édition (voir ci-dessous), ou manuellement en ajoutant une entrée dans le tableau `RECIPES` (index.html) en suivant la forme des entrées existantes.

Règle de présentation : toujours une section « Matériel » (en `notes`, une ligne par élément) **en premier, avant les ingrédients**, quand la recette demande du matériel précis (la carte « Avant de commencer » du mode cuisine la reprend). Puis les ingrédients par blocs (« Ingrédients — … »), les étapes regroupées par phase, et en dernier les notes (option la veille, conservation, points à ne pas rater, conseil). Ordre des clés d'une entrée : voir les recettes existantes (`id`, `title`, `family`, `subtitle`, `time`, `portions`, `related`, `tags`, `intro`, `sections`).

Règle de précision : dans les étapes comme dans la liste d'ingrédients, toujours nommer l'ingrédient **exactement** (« sucre blanc ordinaire », « cassonade ou vergeoise brune », « beurre doux mou », « lait entier », « farine T45 », « crème liquide entière », « levure boulangère sèche instantanée »…), avec les mêmes mots dans les deux endroits ; ne jamais écrire seulement « sucre », « farine », « beurre », « lait » quand plusieurs variantes existent. En cas de doute sur la variante, la demander. Chaque ingrédient cité dans une étape porte aussi sa **quantité entre accolades** (« {1 œuf} » — le nom dans les accolades pour que le pluriel suive —, « {47 g} de sucre blanc ordinaire », « {1 c. à café} d'extrait de vanille ») ; un ingrédient utilisé mais absent de la liste (huile ou beurre pour graisser…) y est ajouté (« un peu »). Le pluriel des noms comptables (œuf, gousse, pincée, branche, feuille, tranche) suit le choix des portions (`fixPlurals`).

## Édition en direct (depuis l'appli)

- Un bouton d'engrenage dans l'en-tête ouvre les paramètres d'édition : coller un jeton d'accès personnel GitHub (fine-grained, droits "Contents: Read and write" sur ce seul repo) active le mode édition **sur cet appareil**.
- Le jeton est stocké uniquement dans le `localStorage` de l'appareil qui l'a saisi — jamais dans le code source. Sans jeton, l'appli reste en lecture seule (c'est le cas pour toute personne à qui l'appli est partagée).
- En mode édition : bouton "Modifier" sur chaque recette, bouton "Supprimer" dans le formulaire d'édition (pas de bouton de création dans l'appli : une recette entière se rajoute via Claude Code, qui édite directement `RECIPES`).
- À la publication, l'appli appelle l'API GitHub Contents pour réécrire le bloc `RECIPES` directement dans `index.html` sur la branche `main`, et commite le changement (pas de relecture/PR, publication immédiate). GitHub Pages republie automatiquement ; les autres appareils récupèrent la mise à jour au chargement suivant (service worker réseau-prioritaire).
- Repo/branche/chemin ciblés par ce mécanisme : constantes `REPO_OWNER`, `REPO_NAME`, `REPO_BRANCH`, `REPO_FILE_PATH` en haut du script principal.

## Accueil en pile de fiches

- L'accueil affiche une pile de fiches en perspective : d'abord les familles (`TILE_GROUPS`, dans l'ordre d'un repas : Pains, Sauces, Apéritifs, Entrées, Plats, Desserts), puis, quand on tape la famille de devant, les recettes de cette famille (bouton retour `#pile-back`). La fiche de devant est en bas de l'écran, les autres remontent en rétrécissant ; glisser vers le bas fait avancer la pile, jusqu'à la dernière fiche (pas de boucle : on revient en glissant dans l'autre sens). Taper une fiche du fond fait avancer la pile jusqu'à elle. La position est mémorisée par niveau.
- Mise en page : en mode pile, la page est une colonne plein écran (`body.pile-mode > .wrap` en `position: fixed; inset: 0`, flex) ; l'en-tête garde sa hauteur et `#pile-scroll` prend tout le reste, jusqu'au bord bas (la fiche de devant touche le bas de l'écran, pas de bandeau). La hauteur de `#pile-box` est lue par un `ResizeObserver`, jamais calculée depuis `window.innerHeight` (mal rapporté au lancement sur iPhone). Variables `--safe-top` / `--safe-bottom` pour les zones sûres.
- À la première ouverture la pile fait un petit va-et-vient puis revient sur la première fiche. Les fiches du fond s'effacent en bas (`--peek`, `.pile-card::after`) au lieu d'avoir une ligne coupée.
- Technique : `#pile-scroll` (toute la largeur de l'écran) contient une zone invisible (`#pile-spacer`) d'un cran par fiche ; la pile (`#pile-box`, `position: sticky`) est recalculée à chaque défilement par `layoutPile()`. Réglages dans la constante `PILE`.
- Taper la recette de devant ouvre la fiche complète en plein écran (`openRecipeSheet`, même rendu `cardHTML` et mêmes boutons que la liste, via `bindCardHandlers`).
- La recherche et les Favoris gardent l'affichage en liste (`#grid`) et cherchent dans toutes les familles. Une seule façon d'ouvrir une recette : taper une carte (pile, résultat de recherche, favoris, lien lié, lien `#id`) ouvre la fiche plein écran (`openRecipeSheet`). Fermeture : le chevron ‹ de la bande de couleur (ou Échap) ; pendant que la fiche est ouverte, la page derrière est `inert`.
- Pendant une recherche (champ actif ou texte saisi, classe `body.searching`) l'illustration se replie ; dans une famille (`body.in-family`) elle rétrécit. Messages « rien trouvé » / « aucun favori » dans `#empty` (tutoiement).
- Si le téléphone est réglé sur "Réduire les animations", la pile est désactivée et l'ancien accueil (tuiles de familles) reste affiché.
- "Pour combien" (personnes ou pièces) vient de la constante `PORTIONS` (par `id` de recette) ; à compléter quand on ajoute une recette. La pastille "À prévoir la veille" est déduite du temps et du sous-titre (`needsDayBefore`).
- Fond de page en mode clair : dégradé miel (`--page-bg-image`).
- Rôles des couleurs (jetons dans `:root`, valables en clair et en sombre) : **marque** `--brand` (jaune moutarde : bande des fiches, surlignage `cook-key`, pastille « À prévoir la veille ») ; **action** `--action` / `--action-ink` (orange en sombre, terracotta en clair : « Mode cuisine », « Suivant », minuteur, pastille « Reprendre », progression) ; **appui** `--support` (vert : liste de courses, « Ajouter à la liste », cases à cocher, « Bon appétit »). Ne pas utiliser le jaune pour une action.
- En-tête : une barre du haut (`.topbar`) avec l'aide « ? » à gauche, le mot-symbole « MARMOTTON » (`h1.wordmark`, Anton espacé) au centre, thème + réglages à droite ; dessous l'illustration (marmite en mosaïque, fond transparent, image `.hero-logo` en base64). Le haut de l'en-tête est décalé de `--safe-top` + 0,6 rem pour sortir de la zone floue d'iOS.
- Thème : le bouton `#theme-btn` passe de automatique (suit le téléphone) à clair puis sombre ; le choix est gardé dans `localStorage` (clé `marmotton-theme`) et appliqué dans le `<head>` avant l'affichage via `data-theme` sur `<html>`.

## Fichiers, installation et reprise

- Les images ne sont plus codées dans `index.html` : `icons/` contient les `apple-touch-icon-*.jpg`, `hero.webp` (illustration de l'en-tête) et `icon-192/512.png` ; `manifest.webmanifest` décrit l'appli installable. `sw.js` (cache `recettes-cache-v4`) précharge le manifeste et l'illustration.
- Mode cuisine : l'étape atteinte est mémorisée (`localStorage`, clé `marmotton-cook`, 24 h). Si elle est > 1, l'accueil affiche une pastille « Reprendre l'étape N/M · recette » (`#resume-chip`) qui rouvre le mode cuisine à cette étape ; elle disparaît en terminant.
- Le va-et-vient de la pile ne se joue qu'aux 3 premiers lancements (`marmotton-nudges`).
- En thème sombre, l'illustration a un liseré clair (`filter: drop-shadow`) pour rester lisible.
- Titres de recettes volontairement courts (le détail va dans le sous-titre).

## Hauteur d'écran sur iPhone installé

- Sur iPhone, l'appli installée a montré une bande vide en bas (pile, mode cuisine) : la hauteur « fixe » annoncée est plus courte que l'écran. `syncAppHeight()` pose `--app-h` (hauteur réelle de l'écran en mode installé, `100%` sinon) ; la pile (`body.pile-mode > .wrap`), la fiche plein écran et les `.cook-overlay` s'en servent comme hauteur. Le mode cuisine n'a plus de marge basse et reprend le fond dégradé miel (en-tête et barre du bas transparents, sans flou).
- Clavier : `keyboardOpen()` ne vaut vrai que si un champ est actif ET que la partie visible (`visualViewport`) est de plus de 120 px plus petite que l'écran. Alors `--app-h` / `--app-top` suivent la partie visible et le champ est ramené au milieu de l'écran. Un champ qui garde le focus clavier fermé ne doit rien changer (l'iPhone annonce alors une zone visible décalée d'environ 58 px : c'était la cause d'une barre du bas tronquée dans le mode cuisine) ; l'ouverture du mode cuisine retire aussi le focus du champ. On ne remet pas la page à zéro pendant la saisie.
- `--doc-h` : hauteur de la page elle-même (`html`/`body`, `min-height`, et `height` en mode pile), égale à l'écran en mode installé au lieu de `100dvh` : hypothèse retenue pour la bande non dessinée en bas (l'iPhone annonce parfois ~59 px de moins que l'écran et ne dessine pas sous la page).
- `--clip-bottom` : si la zone visible (`innerHeight` / `visualViewport`) est plus courte que l'écran en mode installé, la barre du bas du mode cuisine, la feuille d'ingrédients et la fiche plein écran remontent d'autant (jamais de bouton coupé). Si le bas reste coupé, le diagnostic ci-dessous donne la version (`APP_VERSION`) et les mesures.
- Diagnostic : appui long (0,7 s) sur « MARMOTTON » affiche les dimensions vues par le téléphone (`inner`, `screen`, `visual`, hauteur d'un élément fixe).

## Accessibilité et typographie

- `<html lang="fr">` ; zoom autorisé (pas de `maximum-scale`), champs de saisie à 16 px minimum pour éviter le zoom automatique d'iOS ; `--ink-faint` ≥ 4,5:1 sur le papier (clair et sombre).
- `nbsp()` (appelée par `qText`) insère des espaces insécables entre un nombre et son unité (`180 °C`, `140 g`, `5 min`) et avant `: ; ! ? »` ; `.qty-inline` ne se coupe pas. Le titre de la page et `theme-color` suivent le thème clair/sombre.

## Quantités dans le texte

- Dans `steps`, `notes`, `intro`, `subtitle` et `heading`, on entoure d'accolades ce qui doit suivre le choix des portions : `Incorporer {140 g} de fromage`, `Diviser en {6} pâtons de 260 g`, `pour {4} personnes`. Le nombre de pièces et les quantités se marquent ; une taille unitaire (« pâtons de 260 g »), un rapport (« 1 litre d'eau par 100 g ») ou une longueur (« 1 cm ») ne se marquent pas.
- Rendu : `qText()` remplace `{…}` par un `<span class="qty-inline">` recalculé par `applyScale()` (fiche), ou par le texte déjà multiplié (mode cuisine, partage). `stripQ()` retire les accolades pour la recherche et la détection des minuteurs.
- Calcul : `scaleQtyString()` gère les fractions (`1/3`, `½`, `1½`), les plages (`350 à 400 g`) et arrondit lisiblement (fractions pour les cuillères et pièces, décimales pour poids et volumes).
- Exception connue : « souvent 4 œufs et demi suffisent » (gougères) n'est pas marqué, « et demi » ne se multiplie pas correctement.
- Liquides : les données gardent les `ml` / `cl` / `L`, et l'appli ajoute **toujours** l'équivalent en poids (« 250 ml (≈ 260 g) ») car c'est plus facile de tout peser. `withWeight(nom, quantité)` dans les listes d'ingrédients (fiche, mode cuisine, liste de courses, partage), `qText` pour les quantités entre accolades du texte (liquide repéré dans les mots qui suivent ou précèdent), `mergeMenuIngredients` pour le menu. Les masses volumiques (g/ml) sont dans `LIQUID_DENSITY` : **ajouter tout nouveau liquide à cette table** (nom sans accent, minuscules). Arrondi : 1 g sous 30 g, 5 g au-delà, kg à partir de 1 kg. Ne jamais écrire le poids à la main dans une recette : le calcul suit déjà le choix des portions.
- Lien vers une autre recette dans un texte : `[[identifiant|texte affiché]]` (étapes, notes, intro, sous-titre). Dans la fiche, `qText(…, interactive)` le rend en bouton cliquable (`.inline-recipe-link`, classe `related-link`, ouvre l'autre recette) ; dans le mode cuisine, le partage et la recherche (`stripQ`), il n'y a que le texte affiché. Exemple : gelée de coing ↔ pâte de coing.
- Les accolades sont visibles dans l'éditeur de recette (un rappel y est affiché) et sont conservées à l'enregistrement.

## Mode cuisine (carrousel pas à pas)

- Bouton "Mode cuisine" sur chaque recette (`openCookMode`). Plein écran, fond dégradé miel, une carte à la fois, construite à partir des données existantes de `RECIPES` (rien à migrer). Paquet de cartes : « Avant de commencer » (matériel = notes dont le titre contient matériel/ustensile/équipement ou « conseil essentiel », pastille « À prévoir la veille », « Pour N »), les étapes (une carte par `steps`), les autres notes, puis « Bon appétit ! » (favori, « Ajouter une note »).
- En-tête : compteur « Étape N sur M » + ✕ (44 px) ; fine barre de progression dessous (plus de points). Barre du bas : ‹ précédent, « Ingrédients », Suivant (Commencer / Terminer). Balayage tactile, flèches du clavier, léger glissement entre les cartes.
- Texte de l'étape : taille selon la longueur (`data-size` xl/l/m/s) ; quantités, températures, durées et vitesses surlignées (`cookHighlight`, `.cook-key`).
- « Ingrédients » ouvre une feuille en bas (fermer : fond, ✕, poignée glissée, Échap) : sélecteur de portions (`SCALES`, partagé avec la fiche), « Pour cette étape » (ingrédients retrouvés dans le texte par `ingredientsForStep`, approximatif) puis tous les ingrédients.
- Minuteur : une carte par durée détectée (`extractDurations`, qui ignore les durées de moins de 5 secondes et de plus de 6 heures), bouton pleine largeur ; un complément « pour le/la/les/l' … » juste après la durée devient le libellé (« 30 min pour les navets ») ; quand une étape a plusieurs durées, un bouton « Lancer les N minuteurs » les démarre toutes ensemble (ex. curry vert, étape 13) ; pilote le même minuteur flottant (`ACTIVE_TIMERS`) que les puces de la fiche, qui reste visible sous l'en-tête pendant la cuisine (`body.cook-open`).
- Dans la feuille « Ingrédients », chaque ingrédient se coche (`COOK_CHECKS`, gardé jusqu'à la fin de la recette). Boutons A− / A+ dans l'en-tête (taille du texte, `--cook-scale`, clé `marmotton-cook-font`). Un appui franc (< 350 ms, sans glisser) sur la bande tout au bord de l'écran (20 % de chaque côté) avance ou recule ; l'en-tête, les boutons et les cases ne déclenchent jamais cela.
- « Partager » (`shareRecipe`) envoie un seul texte (sans `url` séparé, pour que le lien reste en haut) : un petit mot, le lien `…/?r=identifiant`, puis la recette complète. Le paramètre `?r=` (lu par `openDeepLink`, retiré de la barre d'adresse après ouverture) remplace `#identifiant`, que les messageries retirent ; `#identifiant` reste accepté. Un lien placé tout au début du texte faisait perdre le reste du message sur iPhone.
- Wake Lock tant que le mode est ouvert. Reprise : voir « Fichiers, installation et reprise » (index de carte mémorisé).
- Les quantités écrites dans le texte suivent le sélecteur de portions si elles sont marquées avec des accolades.

## Menu de la semaine et nouvelle recette

- « Ajouter au menu » (bouton vert de la fiche) range la recette, avec ses portions, dans `marmotton-menu` (`localStorage`). Le menu a son propre écran (`openMenuPlanner`, bouton « Menu » entre Favoris et Courses sur l'accueil ; pastilles de compte dans le coin, masquées à 0), séparé de la liste de courses : on y règle les portions de chaque recette ; « Ajouter les ingrédients à ma liste de courses » additionne tous les ingrédients (`mergeMenuIngredients` : mêmes noms, mêmes unités g/kg/ml/cl/L/cuillères/pièces ; « au goût » est repris tel quel) et les met dans la liste (étiquette « Menu de la semaine », remplacée à chaque génération).
- Réglages (engrenage, avec jeton actif) → « Créer depuis un texte collé » : `draftRecipeFromText` repère titre, « Pour N », « Préparation : … Cuisson : … », ingrédients (`Nom – quantité` ou tabulation, parenthèses → remarque), étapes (« Étape N – titre » ou « 1. Titre » = nouvelle section), astuces/conseils ; le brouillon s'ouvre dans l'éditeur (`openRecipeEditor`, recette sans id = nouvelle) pour relecture avant publication. Le champ « Pour combien » (`portions`, prioritaire sur la constante `PORTIONS`) est dans l'éditeur.

## Notes

- Pas de build, pas de dépendances — tout est en HTML/CSS/JS vanilla dans un seul fichier.
- Toutes les données personnelles (favoris, notes libres, liste de courses, jeton d'édition) vivent en `localStorage` : liées à un seul navigateur/appareil tant qu'il n'y a pas d'export/sync.
