# Rapport de tests pédagogiques et techniques

État préparé pour la PR V1.4.4. Les résultats d’exécution sont consignés après le workflow GitHub Actions ; ce rapport ne déclare pas de CI verte tant que le run n’est pas terminé.

## Contrôles automatisés ajoutés

- 84 IDs stables, objectifs et tâches de transfert non vides.
- Prérequis ordonnés et bands de niveau cohérents.
- Six phases de séance, total de 15 minutes indicatives.
- Diagnostic équilibré à 8 questions A1 + 8 A2 sans chevauchement.
- Régression linguistique pour a59 et a67.
- Test navigateur de la présence des six phases, de l’absence de coupure temporelle et du maintien du schéma de progression après rechargement.
- Le test de placement existant vérifie l’évaluation complète et le stockage du résultat.

## Compatibilité et risques vérifiés

La modification ajoute un fichier de données statique chargé avant app.js, présent dans le cache du service worker et copié dans l’artefact Pages. Aucun changement de structure d’état, de clé de stockage, d’identifiant de leçon ou d’algorithme FSRS. La CI existante exécute aussi les tests unitaires, Playwright Desktop/WebKit et npm audit.

## Résultats GitHub Actions

À compléter avec le statut observé du workflow PR et, si fusion autorisée, du déploiement Pages sur main. Le workflow PR ne déploie pas Pages ; seul le workflow déclenché sur main constitue la preuve de publication.
