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

- L'accueil affiche une pile de fiches en perspective : d'abord les familles (`TILE_GROUPS`), puis, quand on tape la famille de devant, les recettes de cette famille (bouton retour `#pile-back`). La fiche de devant est en bas de l'écran, les autres remontent en rétrécissant ; glisser vers le bas fait avancer la pile, jusqu'à la dernière fiche (pas de boucle : on revient en glissant dans l'autre sens). Taper une fiche du fond fait avancer la pile jusqu'à elle. La position est mémorisée par niveau.
- Technique : `#pile-scroll` (toute la largeur de l'écran) contient une zone invisible (`#pile-spacer`) d'un cran par fiche ; la pile (`#pile-box`, `position: sticky`) est recalculée à chaque défilement par `layoutPile()`. Réglages dans la constante `PILE`.
- Taper la recette de devant ouvre la fiche complète en plein écran (`openRecipeSheet`, même rendu `cardHTML` et mêmes boutons que la liste, via `bindCardHandlers`).
- La recherche et les Favoris gardent l'affichage en liste (`#grid`) et cherchent dans toutes les familles.
- Si le téléphone est réglé sur "Réduire les animations", la pile est désactivée et l'ancien accueil (tuiles de familles) reste affiché.
- "Pour combien" (personnes ou pièces) vient de la constante `PORTIONS` (par `id` de recette) ; à compléter quand on ajoute une recette. La pastille "À prévoir la veille" est déduite du temps et du sous-titre (`needsDayBefore`).
- Fond de page en mode clair : dégradé miel (`--page-bg-image`).
- En-tête : l'illustration (marmite en mosaïque, fond transparent, image `.hero-logo` en base64) au centre ; à droite, en colonne, les boutons thème, réglages et aide ; le titre « Marmotton » n'est plus affiché, il reste pour les lecteurs d'écran.
- Thème : le bouton `#theme-btn` passe de automatique (suit le téléphone) à clair puis sombre ; le choix est gardé dans `localStorage` (clé `marmotton-theme`) et appliqué dans le `<head>` avant l'affichage via `data-theme` sur `<html>`.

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
