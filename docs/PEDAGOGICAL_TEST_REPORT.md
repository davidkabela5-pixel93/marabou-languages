# Rapport de tests pédagogiques et techniques

## Validation PR #16

Workflow GitHub Actions [Marabou CI, run #109](https://github.com/davidkabela5-pixel93/marabou-languages/actions/runs/48881793594) sur le commit a2d3f89b86c5858a99dbd0e187cded08d66768b3 : **success**.

- Vérification du générateur de fusion de progression : success.
- Cohérence de version : success.
- Syntaxe JavaScript des fichiers contrôlés, dont la donnée curriculum : success.
- Tests Node : 47 réussis, 0 échec.
- npm audit --audit-level=high : success.
- Playwright : 116 réussis, 14 ignorés par la suite existante, 0 échec ; projets Chromium et WebKit mobile.
- Contrôles nouveaux : 84 IDs stables, objectifs/transferts présents, prérequis ordonnés, bands, six phases et somme de 15 minutes, diagnostic A1/A2 sans chevauchement, corrections linguistiques a59/a67, présence des phases et maintien du schéma 3 après rechargement.

## Déploiement GitHub Pages

- Workflow PR final [run #110](https://github.com/davidkabela5-pixel93/marabou-languages/actions/runs/48882577329) : success ; 47 tests Node réussis, 116 tests Playwright réussis, 14 ignorés, 0 échec ; npm audit et tests de synchronisation réussis.
- Workflow main [run #111](https://github.com/davidkabela5-pixel93/marabou-languages/actions/runs/48883166477) : success ; tests et déploiement réussis.
- Pages a publié le commit de fusion 7ba8cc8d60927af03b4b8794a37786dd6ab47631 à l’URL [Marabou Languages](https://davidkabela5-pixel93.github.io/marabou-languages/).
- Contrôle visuel après publication : la leçon d’ouverture affiche le band A1, l’objectif de communication et les six phases avec durées indicatives.

## Compatibilité et risques vérifiés

La modification ajoute un fichier de données statique chargé avant app.js, présent dans le cache du service worker et copié dans l’artefact Pages. Aucun changement de structure d’état, de clé de stockage, d’identifiant de leçon ou d’algorithme FSRS. Les historiques existants restent gérés par le code de progression/synchronisation inchangé.

Les tests ne mesurent pas l’efficacité réelle de l’apprentissage. La production orale reste auto-déclarée et les niveaux CECRL sont indicatifs.
