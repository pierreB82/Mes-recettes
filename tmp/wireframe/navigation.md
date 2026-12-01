# Parcours — Navigation principale

## ACC-01 — Accueil, aucun favori (clé)
- **Route** : `#/` (état par défaut, aucun filtre, aucune recherche, aucun favori)
- **Arrivée depuis** : ouverture de l'appli, ou retour depuis une famille
- **Mène vers** : ACC-03 (toucher une famille), ACC-04 (taper une recherche)
- **Contenu, de haut en bas** :
  - titre : « Bonjour » / « Marmotton »
  - bouton rond : aide à l'installation (« ? »)
  - bouton rond : paramètres d'édition (roue crantée)
  - champ : recherche une recette ou un ingrédient
  - raccourci : Favoris — nombre de recettes, mène vers ACC-02 (ou reste ici si zéro)
  - raccourci : Courses — nombre d'articles, ouvre COURSES-01
  - bloc de familles : une case par famille (icône, nom, nombre de recettes), chacune mène vers ACC-03
  - **rien en dessous** : pas de liste de recettes, pas de défilement possible

```
+----------------------------------+
| Bonjour                    (?) O |
| Marmotton                       |
+----------------------------------+
| [ Rechercher une recette... ]    |
+----------------------------------+
| [ Favoris    0 ] [ Courses   0 ] |
+----------------------------------+
| [ Plats principaux   6 recettes ]|
| [ Pains & Boulangerie 7 recettes]|
| [ Desserts & Pâtisserie 5      ] |
| [ Apéritifs             1      ] |
| [ Entrées & Sauces      6      ] |
+----------------------------------+
```

## ACC-02 — Accueil, avec favoris
- **Route** : `#/` (au moins un favori enregistré)
- **Arrivée depuis** : ajout d'un favori depuis une fiche
- **Mène vers** : FICHE-02 (toucher une recette favorite), ACC-03
- **Contenu** : identique à ACC-01, plus, sous le bloc des familles :
  - titre de zone : « Favoris »
  - une carte repliée par recette favorite (même forme qu'en ACC-03)
  - **seule différence avec ACC-01** : c'est ce qui permet de faire défiler l'écran vers le bas

```
+----------------------------------+
| Bonjour                    (?) O |
| Marmotton                        |
+----------------------------------+
| [ Rechercher une recette... ]    |
+----------------------------------+
| [ Favoris    2 ] [ Courses   0 ] |
+----------------------------------+
| [ Plats principaux   6 recettes ]|
| [ Pains & Boulangerie 7 recettes]|
| [ Desserts & Pâtisserie 5      ] |
| [ Apéritifs             1      ] |
| [ Entrées & Sauces      6      ] |
+----------------------------------+
| Favoris                          |
| +------------------------------+ |
| | DESSERTS            (etoile) | |
| | Tiramisu                     | |
| | Sans cuisson - 20 min        | |
| +------------------------------+ |
| +------------------------------+ |
| | PAINS               (etoile) | |
| | Pain de mie                  | |
| | ...                          | |
| +------------------------------+ |
+----------------------------------+
```

## ACC-03 — Accueil, famille sélectionnée
- **Route** : `#/` avec une famille active
- **Arrivée depuis** : toucher une case famille en ACC-01/02
- **Mène vers** : FICHE-02 (toucher une recette), ACC-01 (toucher « Toutes les familles »)
- **Contenu** : identique à ACC-01, plus :
  - puce : « Toutes les familles » (bouton de retour)
  - ligne : nombre de recettes trouvées
  - une carte repliée par recette de la famille, triée du temps le plus court au plus long

```
+----------------------------------+
| Bonjour                    (?) O |
| Marmotton                        |
+----------------------------------+
| [ Rechercher une recette... ]    |
+----------------------------------+
| [ Favoris    0 ] [ Courses   0 ] |
+----------------------------------+
| [ Plats principaux   6 recettes ]|
| [ Pains & Boulangerie 7 recettes]|
| [ Desserts & Pâtisserie 5      ] |
| [ Apéritifs             1      ] |
| [ Entrées & Sauces      6      ] |
+----------------------------------+
| (x) Toutes les familles           |
| 5 recettes trouvées               |
| +------------------------------+ |
| | DESSERTS            (etoile) | |
| | Cookies de Ludi               | |
| | ~30 min                       | |
| +------------------------------+ |
| +------------------------------+ |
| | DESSERTS            (etoile) | |
| | Tiramisu                      | |
| | ...                           | |
| +------------------------------+ |
+----------------------------------+
```

## ACC-04 — Accueil, recherche avec résultats
- **Route** : `#/` avec du texte dans le champ de recherche
- **Arrivée depuis** : ACC-01, en tapant du texte
- **Mène vers** : FICHE-02
- **Contenu** : identique à ACC-01, le champ de recherche contient le texte tapé, puis une ligne de résultat et les cartes repliées correspondantes (même forme qu'en ACC-03, sans le bloc familles qui reste visible au-dessus)

```
+----------------------------------+
| Bonjour                    (?) O |
| Marmotton                        |
+----------------------------------+
| [ tiramisu                   x ] |
+----------------------------------+
| [ Favoris    0 ] [ Courses   0 ] |
+----------------------------------+
| [ Plats principaux   6 recettes ]|
| [ Pains & Boulangerie 7 recettes]|
| [ Desserts & Pâtisserie 5      ] |
| [ Apéritifs             1      ] |
| [ Entrées & Sauces      6      ] |
+----------------------------------+
| 1 recette trouvée                 |
| +------------------------------+ |
| | DESSERTS            (etoile) | |
| | Tiramisu                      | |
| | ...                           | |
| +------------------------------+ |
+----------------------------------+
```

## ACC-05 — Accueil, recherche sans résultat (vide)
- **Route** : `#/` avec une recherche qui ne trouve rien
- **Arrivée depuis** : ACC-04, en modifiant le texte
- **Mène vers** : ACC-01 (effacer la recherche)
- **Contenu** : identique à ACC-04, la liste est remplacée par :
  - titre : « Rien à cette adresse. »
  - texte : « Essayez un autre mot, ou réinitialisez les filtres. »

```
+----------------------------------+
| Bonjour                    (?) O |
| Marmotton                        |
+----------------------------------+
| [ xyzxyz                     x ] |
+----------------------------------+
| [ Favoris    0 ] [ Courses   0 ] |
+----------------------------------+
| [ Plats principaux   6 recettes ]|
| [ Pains & Boulangerie 7 recettes]|
| [ Desserts & Pâtisserie 5      ] |
| [ Apéritifs             1      ] |
| [ Entrées & Sauces      6      ] |
+----------------------------------+
|                                   |
|      Rien à cette adresse.        |
|  Essayez un autre mot, ou         |
|  réinitialisez les filtres.       |
|                                   |
+----------------------------------+
```

## FICHE-01 — Carte de recette repliée
- **Route** : élément de liste, dans ACC-02 / ACC-03 / ACC-04
- **Arrivée depuis** : n'importe quel écran listant des recettes
- **Mène vers** : FICHE-02 (toucher la carte)
- **Contenu** :
  - étiquette : nom de la famille
  - bouton : favori (étoile, coin haut droit)
  - titre : nom de la recette
  - sous-titre : description courte
  - ligne : temps nécessaire
  - étiquettes : ingrédients clés / mots-clés

```
+------------------------------+
| DESSERTS            (etoile) |
| Tiramisu                     |
| Version pâtissier moderne    |
| (horloge) 20 min + repos     |
| [mascarpone] [café] [cacao]  |
+------------------------------+
```

## FICHE-02 — Fiche recette dépliée (clé)
- **Route** : élément de liste déplié, dans ACC-02 / ACC-03 / ACC-04, ou lien direct `#<id-recette>`
- **Arrivée depuis** : FICHE-01 (toucher la carte)
- **Mène vers** : CUISINE-01 (bouton Mode cuisine), PICKER-01 (bouton Ajouter), COURSES-01, FICHE-01 (toucher à nouveau pour refermer), EDIT-01 (bouton Modifier, en mode édition seulement)
- **Contenu, de haut en bas** :
  - bandeau coloré par famille :
    - bouton rond : retour (referme la fiche)
    - bouton rond : favori
    - icône de la famille
    - nom de la famille (petite étiquette)
    - titre : nom de la recette
    - sous-titre
    - temps nécessaire
  - carte : bouton « Mode cuisine »
  - carte : bouton « Ajouter à la liste »
  - carte : bouton « Partager »
  - carte : portions, avec un bouton moins, la valeur, un bouton plus
  - carte : titre « Ingrédients », une ligne par ingrédient (nom, quantité)
  - carte : titre « Préparation », une étape numérotée par ligne, avec parfois une puce de durée
  - carte : titre « Mes notes », un champ de texte libre
  - **seulement en mode édition** : bouton « Modifier » dans la carte des actions

```
+------------------------------+
|  (<)      DESSERTS      (*)  |
|           (icone)             |
|          Tiramisu             |
|   Version pâtissier moderne   |
|   20 min + 4 à 12h de repos   |
+------------------------------+
| [ Mode cuisine ] [ Ajouter ]  |
| [ Partager ]                  |
+------------------------------+
| PORTIONS        (-) x1 (+)    |
+------------------------------+
| INGREDIENTS                   |
| Mascarpone          750 g     |
| Jaunes d'oeufs      6         |
| ...                           |
+------------------------------+
| PREPARATION                   |
| (1) Blanchir les jaunes...    |
|     (4 minutes)                |
| (2) Ajouter le mascarpone...   |
| ...                            |
+------------------------------+
| MES NOTES                     |
| [ Variantes, ratés à éviter...]|
+------------------------------+
```
