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
- Fiches déjà vues : elles ne sortent plus par le bas, elles remontent se ranger en bandes (3 au plus, `PILE.TAB_H`, `PILE.TABS`) juste au-dessus des fiches du fond, là où il y a de la place (pas de trou sous la dernière fiche). Taper une bande ramène à cette fiche ; faire défiler dans l'autre sens les redescend.
- Technique : `#pile-scroll` (toute la largeur de l'écran) contient une zone invisible (`#pile-spacer`) d'un cran par fiche ; la pile (`#pile-box`, `position: sticky`) est recalculée à chaque défilement par `layoutPile()`. Réglages dans la constante `PILE`.
- Taper la recette de devant ouvre la fiche complète en plein écran (`openRecipeSheet`, même rendu `cardHTML` et mêmes boutons que la liste, via `bindCardHandlers`).
- La recherche et les Favoris gardent l'affichage en liste (`#grid`) et cherchent dans toutes les familles. Une seule façon d'ouvrir une recette : taper une carte (pile, résultat de recherche, favoris, lien lié, lien `#id`) ouvre la fiche plein écran (`openRecipeSheet`). Fermeture : le chevron ‹ de la bande de couleur (ou Échap) ; pendant que la fiche est ouverte, la page derrière est `inert`.
- Pendant une recherche (champ actif ou texte saisi, classe `body.searching`) l'illustration se replie ; dans une famille (`body.in-family`) elle rétrécit. Messages « rien trouvé » / « aucun favori » dans `#empty` (tutoiement).
- Si le téléphone est réglé sur "Réduire les animations", la pile est désactivée et l'ancien accueil (tuiles de familles) reste affiché.
- "Pour combien" (personnes ou pièces) vient de la constante `PORTIONS` (par `id` de recette) ; à compléter quand on ajoute une recette. La pastille "À prévoir la veille" est déduite du temps et du sous-titre (`needsDayBefore`).
- Fond de page en mode clair : dégradé miel (`--page-bg-image`).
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
- Diagnostic : appui long (0,7 s) sur « MARMOTTON » affiche les dimensions vues par le téléphone (`inner`, `screen`, `visual`, hauteur d'un élément fixe).

## Accessibilité et typographie

- `<html lang="fr">` ; zoom autorisé (pas de `maximum-scale`), champs de saisie à 16 px minimum pour éviter le zoom automatique d'iOS ; `--ink-faint` ≥ 4,5:1 sur le papier (clair et sombre).
- `nbsp()` (appelée par `qText`) insère des espaces insécables entre un nombre et son unité (`180 °C`, `140 g`, `5 min`) et avant `: ; ! ? »` ; `.qty-inline` ne se coupe pas. Le titre de la page et `theme-color` suivent le thème clair/sombre.

## Quantités dans le texte

- Dans `steps`, `notes`, `intro`, `subtitle` et `heading`, on entoure d'accolades ce qui doit suivre le choix des portions : `Incorporer {140 g} de fromage`, `Diviser en {6} pâtons de 260 g`, `pour {4} personnes`. Le nombre de pièces et les quantités se marquent ; une taille unitaire (« pâtons de 260 g »), un rapport (« 1 litre d'eau par 100 g ») ou une longueur (« 1 cm ») ne se marquent pas.
- Rendu : `qText()` remplace `{…}` par un `<span class="qty-inline">` recalculé par `applyScale()` (fiche), ou par le texte déjà multiplié (mode cuisine, partage). `stripQ()` retire les accolades pour la recherche et la détection des minuteurs.
- Calcul : `scaleQtyString()` gère les fractions (`1/3`, `½`, `1½`), les plages (`350 à 400 g`) et arrondit lisiblement (fractions pour les cuillères et pièces, décimales pour poids et volumes).
- Exception connue : « souvent 4 œufs et demi suffisent » (gougères) n'est pas marqué, « et demi » ne se multiplie pas correctement.
- Les accolades sont visibles dans l'éditeur de recette (un rappel y est affiché) et sont conservées à l'enregistrement.

## Mode cuisine (carrousel pas à pas)

- Bouton "Mode cuisine" sur chaque recette (fonction `openCookMode`). Affiche un carrousel plein écran, une étape à la fois, construit à partir des `steps` existants de `RECIPES` (chaque étape d'une section devient une carte ; les sections avec seulement des `notes` sont regroupées sur une dernière carte "Notes"). Aucune nouvelle structure de données : rien à migrer, les 24 recettes existantes fonctionnent telles quelles.
- Navigation : balayage tactile (Pointer Events), boutons "Précédent"/"Suivant", indicateur "Étape X sur N" et points de progression. Flèches gauche/droite au clavier.
- Panneau "Ingrédients" déroulant en haut de l'écran, avec le sélecteur de portions (`SCALES`, partagé avec la vue normale) qui recalcule les quantités affichées dans ce panneau.
- Minuteur : si une étape contient une durée détectée (moteur existant `extractDurations`), un gros bouton Démarrer/Pause/Réinitialiser apparaît sur la carte. Il pilote le même minuteur flottant que les puces de durée de la vue normale (`ACTIVE_TIMERS`), donc il continue de tourner en changeant de carte ou en fermant le mode cuisine.
- Wake Lock (`navigator.wakeLock`) tant que le mode cuisine est ouvert, avec repli silencieux si l'API n'est pas disponible.
- Les quantités écrites dans le texte des étapes suivent aussi le sélecteur de portions, si elles sont marquées avec des accolades (voir « Quantités dans le texte »).

## Notes

- Pas de build, pas de dépendances — tout est en HTML/CSS/JS vanilla dans un seul fichier.
- Toutes les données personnelles (favoris, notes libres, liste de courses, jeton d'édition) vivent en `localStorage` : liées à un seul navigateur/appareil tant qu'il n'y a pas d'export/sync.
