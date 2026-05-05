# Notes d'Architecture - Décision B1 vs B2 (Gestion des Créneaux)

**Problème initial :** 
- Le diagramme UML prévoit une entité `Disponibilite` (sans statut).
- La tâche Jira B1 (PRAT-03) demande un modèle `Slot` avec un champ `statut` (libre/réservé/bloqué).
- Assia (B2) a codé `Disponibilite` en suivant l'UML, écrasant le travail B1 lors d'un merge.

**Décision technique validée :**
Pour réconcilier le diagramme UML et les besoins métiers de la tâche B1 sans casser le code de B2 :
1. **Nom du modèle :** Nous gardons le nom `Disponibilite` (pour respecter le diagramme et le code d'Assia).
2. **Évolution du modèle :** Nous ajoutons le champ `statut` (enum: libre, réservé, bloqué) au modèle `Disponibilite` pour permettre les fonctionnalités de la tâche B1.
3. **Contrôleurs B1 :** Les fonctions `POST` (créer), `PUT` (bloquer) et `DELETE` (supprimer) de la tâche B1 doivent être réintégrées dans `slotController.js` mais en utilisant le modèle `Disponibilite`.
4. **Seed :** Le fichier `seedFull.js` doit être mis à jour pour inclure le `statut: 'libre'` par défaut lors de la création des disponibilités.

*Note : Laissez ce fichier dans le projet pour que le prochain assistant IA ou vous-même puissiez reprendre exactement là où vous vous étiez arrêtés.*
