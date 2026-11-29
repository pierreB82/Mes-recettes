# Parcours — Mode cuisine

## CUISINE-01 — Étape pas à pas (clé)
- **Route** : plein écran, ouvert depuis FICHE-02 (bouton « Mode cuisine »)
- **Arrivée depuis** : FICHE-02
- **Mène vers** : CUISINE-02 (bouton Ingrédients), lui-même (Précédent/Suivant), FICHE-02 (fermer)
- **Contenu** :
  - barre : bouton « Ingrédients », indicateur d'étape, bouton fermer
  - carte centrale : numéro de section (optionnel), texte de l'étape, bouton minuteur si une durée est détectée
  - barre basse : bouton Précédent, points de progression, bouton Suivant

```
+------------------------------+
| Ingrédients     3/8        x |
+------------------------------+
|                                |
|   Panade                      |
|   Réunir dans une casserole   |
|   l'eau, le lait, le beurre,  |
|   le sel, le poivre...        |
|                                |
|   [ Demarrer le minuteur ]    |
|                                |
+------------------------------+
| [ Precedent ] .... [ Suivant ]|
+------------------------------+
```

## CUISINE-02 — Tiroir ingrédients ouvert
- **Route** : même écran que CUISINE-01, tiroir déplié
- **Arrivée depuis** : CUISINE-01 (bouton Ingrédients)
- **Mène vers** : CUISINE-01 (refermer)
- **Contenu** : ajoute, au-dessus de la carte d'étape :
  - titre : nom de la recette
  - introduction (optionnelle)
  - portions, avec un bouton moins, la valeur, un bouton plus
  - une ligne par ingrédient (nom, quantité recalculée)

```
+------------------------------+
| Ingrédients     3/8        x |
+------------------------------+
| Tiramisu                      |
| PORTIONS         (-) x1 (+)   |
| Mascarpone           750 g    |
| Jaunes d'oeufs       6        |
| ...                           |
+------------------------------+
|   Panade                      |
|   Réunir dans une casserole...|
+------------------------------+
| [ Precedent ] .... [ Suivant ]|
+------------------------------+
```
