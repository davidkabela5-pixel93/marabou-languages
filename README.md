# Marabou Languages — V1.4.4

Application web progressive (PWA) d'apprentissage de l'espagnol, pour ordinateur et iPhone.

## Fonctionnalités
- Chaque leçon présente un objectif de communication, six phases, une tâche de transfert et un critère de réussite.
- Les identifiants, historiques et données de progression antérieurs sont conservés.
- Parcours de 84 leçons sur 12 semaines, de A1 vers les premières compétences A2 ; séance de 15 minutes conseillée, sans limite imposée.
- Exercices adaptatifs, vocabulaire, audio, immersion, révisions espacées FSRS et suivi des compétences.
- V1.2 : 84 nouveaux cas de transfert grammatical, corrections contextualisées, progression pédagogique en cinq compétences et reprise des difficultés.
- V1.2.1 : reconnaissance des réponses sans accents avec correction mot par mot ; temps d’étude enregistré sur les pages actives, même sans bouton, y compris si un quiz écrit est interrompu. Le temps passé en arrière-plan ne compte pas.
- V1.4 : moteur pédagogique local exploitant les erreurs non corrigées, les réussites dans plusieurs contextes et les accents pour adapter quiz, séances quotidiennes et explications. Le professeur IA reçoit une synthèse ciblée uniquement lorsqu'il est sollicité.
- V1.3 (évaluation CECRL) reportée : elle ne bloque pas la V1.4 et sera reprise ultérieurement.
- V1.4.1 : traduction française explicite dans les corrections de quiz (avec phrase espagnole correspondante), en plus des explications existantes. 84 situations de transfert traduites manuellement ; aucune traduction automatique payante ni modification de la progression.
- Historique, progression locale, export et restauration.
- Synchronisation cloud entre appareils associés et professeur IA via Groq.
- Interface responsive et navigation mobile Liquid Glass.

## Installation
Ouvrir https://davidkabela5-pixel93.github.io/marabou-languages/ dans le navigateur. Sur iPhone, utiliser Safari puis Partager > Sur l'écran d'accueil. Pour une installation existante, fermer et rouvrir l'application après le déploiement. Ne pas effacer les données du site.

## Architecture
Frontend statique sur GitHub Pages ; service worker pour le fonctionnement hors ligne. Les Workers Cloudflare assurent la synchronisation et l'accès au professeur IA. Les paramètres et procédures serveur sont documentés dans [sync/README.md](sync/README.md) et [ai/README.md](ai/README.md). L'IA et la synchronisation nécessitent une connexion. Le coût cible est nul dans les limites des offres gratuites ; les quotas et conditions des fournisseurs peuvent évoluer.

## Données et sécurité
La progression utilise le schéma 3 et les clés locales existantes. Exporter régulièrement la progression depuis l'application. Associer les appareils via Paramètres ; ne jamais publier les jetons ou secrets. La restauration cloud remplace la progression locale après confirmation et sauvegarde préalable.

## Développement et tests
Node.js 22. Exécuter `npm install`, `npx playwright install chromium webkit`, puis `npm test`. La CI exécute également les tests unitaires et vérifie le moteur de fusion généré avec `node scripts/generate-progress-merge.mjs --check`. Après modification du moteur serveur, régénérer le fichier navigateur avec la même commande sans --check.

## Publication et retour arrière
La branche main déclenche les tests puis GitHub Pages. Vérifier les deux jobs avant de considérer une publication comme déployée. En cas de régression, restaurer le code du dernier commit stable via un nouveau commit, en conservant les clés de stockage et en incrémentant la version du cache PWA. Ne pas réinitialiser les données utilisateur. La V1.4.1 ne nécessite pas de redéploiement des Workers Cloudflare et ne modifie pas le schéma local v3.

Voir [CHANGELOG.md](CHANGELOG.md).
