# Parcours — Édition et aide

## PARAM-01 — Paramètres d'édition
- **Route** : plein écran, ouvert depuis le bouton roue crantée (ACC-01/02/03)
- **Arrivée depuis** : n'importe quel écran d'accueil
- **Mène vers** : lui-même (activer/désactiver), ACC-01 (fermer)
- **Contenu** :
  - barre : titre « Édition des recettes », bouton fermer
  - texte explicatif
  - liste numérotée : les 4 étapes pour créer un jeton GitHub
  - lien : créer un jeton GitHub
  - champ : coller le jeton
  - ligne de statut : actif / inactif sur cet appareil
  - bouton : Activer sur cet appareil (et Désactiver, si déjà actif)

```
+------------------------------+
| Édition des recettes        x |
+------------------------------+
| Pour modifier... il faut un   |
| jeton d'accès GitHub...       |
| 1. Ouvrir la page...          |
| 2. Choisir le dépôt...        |
| 3. Régler Contents...         |
| 4. Générer, copier, coller... |
| Créer un jeton GitHub ->       |
| [ Jeton d'accès .......... ]  |
| Mode édition inactif.          |
| [ Activer sur cet appareil ]  |
+------------------------------+
```

## EDIT-01 — Modifier une recette
- **Route** : plein écran, ouvert depuis FICHE-02 (bouton « Modifier », visible seulement en mode édition)
- **Arrivée depuis** : FICHE-02
- **Mène vers** : FICHE-02 (après publication, ou en fermant)
- **Contenu** :
  - barre : titre « Modifier la recette », bouton fermer
  - champs : titre, famille (liste déroulante), sous-titre, temps, mots-clés
  - champ : introduction
  - une section par bloc (titre de section, ingrédients, étapes, notes), avec un bouton pour en ajouter une
  - ligne de statut (erreurs, publication en cours)
  - boutons : Publier, Supprimer la recette

```
+------------------------------+
| Modifier la recette         x |
+------------------------------+
| Titre        [ Tiramisu     ]|
| Famille      [ Desserts  v  ]|
| Sous-titre   [ ...          ]|
| Temps        [ 20 min...    ]|
| Mots-cles    [ mascarpone...]|
| Introduction [              ]|
| --- Section 1 ---             |
|   Ingrédients [ ...         ]|
|   Étapes      [ ...         ]|
|   Notes       [ ...         ]|
| [ + Ajouter une section ]     |
+------------------------------+
| [ Publier ] [ Supprimer ]     |
+------------------------------+
```

## AIDE-01 — Installer sur son téléphone
- **Route** : plein écran, ouvert depuis le bouton « ? » (ACC-01/02/03)
- **Arrivée depuis** : n'importe quel écran d'accueil
- **Mène vers** : ACC-01 (fermer)
- **Contenu** :
  - barre : titre « Installer Marmotton sur son téléphone », bouton fermer
  - texte d'introduction
  - section « iPhone et iPad » : liste numérotée de 4 étapes
  - section « Android » : liste numérotée de 4 étapes
  - texte de conclusion

```
+------------------------------+
| Installer sur son telephone  x|
+------------------------------+
| Une fois installé, ça        |
| s'ouvre en plein écran...    |
| IPHONE ET IPAD                |
| 1. Ouvrir dans Safari...      |
| 2. Toucher Partager...        |
| 3. Sur l'écran d'accueil...   |
| 4. Toucher Ajouter...         |
| ANDROID                       |
| 1. Ouvrir dans Chrome...      |
| ...                            |
| Une icône Marmotton apparaît..|
+------------------------------+
```
