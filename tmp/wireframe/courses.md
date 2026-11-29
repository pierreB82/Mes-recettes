# Parcours — Liste de courses

## COURSES-01 — Liste de courses, avec articles
- **Route** : plein écran, ouvert depuis le raccourci « Courses » (ACC-01/02/03) ou depuis FICHE-02
- **Arrivée depuis** : n'importe quel écran
- **Mène vers** : lui-même (cocher/décocher, vider), FICHE-02 (fermer et revenir)
- **Contenu** :
  - barre : titre « Liste de courses », bouton fermer
  - champ : ajouter un article, bouton Ajouter
  - liste : une ligne par article (case à cocher, nom, quantité, recette d'origine, bouton supprimer)
  - actions : Envoyer, Vider les cochés, Tout vider

```
+------------------------------+
| Liste de courses            x |
+------------------------------+
| [ Ajouter un article...] [+] |
+------------------------------+
| [ ] Mascarpone     750 g   x |
|     depuis Tiramisu           |
| [x] Farine         150 g   x |
|     depuis Chouquettes        |
| ...                            |
+------------------------------+
| [ Envoyer ] [ Vider les coches]|
| [ Tout vider ]                 |
+------------------------------+
```

## COURSES-02 — Liste de courses, vide
- **Route** : même écran que COURSES-01, aucun article
- **Arrivée depuis** : COURSES-01 (après avoir tout vidé), ou directement si la liste n'a jamais été remplie
- **Mène vers** : COURSES-01 (en ajoutant un article)
- **Contenu** : identique à COURSES-01, la liste est remplacée par le texte « Liste vide. »

```
+------------------------------+
| Liste de courses            x |
+------------------------------+
| [ Ajouter un article...] [+] |
+------------------------------+
|                                |
|         Liste vide.           |
|                                |
+------------------------------+
```

## PICKER-01 — Choix des ingrédients à ajouter
- **Route** : plein écran, ouvert depuis FICHE-02 (bouton « Ajouter à la liste »)
- **Arrivée depuis** : FICHE-02
- **Mène vers** : COURSES-01 (après ajout, les articles cochés rejoignent la liste), FICHE-02 (fermer sans ajouter)
- **Contenu** :
  - barre : nom de la recette, bouton fermer
  - texte : « Choisis les ingrédients à ajouter à ta liste de courses. »
  - bouton : Tout sélectionner
  - liste : une section par groupe d'ingrédients, une case à cocher par ingrédient (nom, quantité)
  - bouton bas : Ajouter à la liste (avec le nombre sélectionné)

```
+------------------------------+
| Tiramisu                     x |
+------------------------------+
| Choisis les ingrédients...    |
| [ Tout sélectionner ]         |
| [ ] Mascarpone        750 g  |
| [ ] Jaunes d'oeufs    6      |
| [ ] Sucre             150 g  |
| ...                            |
+------------------------------+
| [ Ajouter à la liste (3) ]    |
+------------------------------+
```
