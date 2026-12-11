# Roadmap — Marabou Languages

Mise à jour : 11 décembre 2026.

| Version | Objectif | État |
| --- | --- | --- |
| V1.0–V1.2.1 | Fondations, synchronisation, diversification pédagogique, accents et temps réel | Publié |
| **V1.4–V1.4.1** | Intelligence pédagogique et corrections bilingues | Publié |
| **V1.4.2–V1.4.3** | Variété des quiz et fiches à révélation tactile | Publié ; déploiement Pages vérifié le 11 décembre 2026 |
| **V1.4.4** | Parcours A1–A2, six phases et tâches de transfert pour 84 leçons | Publié sur GitHub Pages et vérifié ; workflow main #111 réussi le 11 décembre 2026 |
| **V1.4.5** | Analyse de l’efficacité FSRS | À venir |
| **V1.3** | Progression CECRL et évaluations de module | **Décalée à une phase ultérieure, non bloquante pour V1.4** |
| V1.5 | Analyses détaillées de rétention et bilan hebdomadaire | À venir |
| V1.6 | Immersion et motivation non punitive | À venir |
| V1.7 | Expression orale et prononciation (priorité abaissée) | Reportée |
| V2.0 | Professeur IA nouvelle génération et coordination des moteurs | À venir |

## Refonte pédagogique V1.4.4
1. Recalibrer le parcours sur 12 semaines sans modifier les identifiants ni la progression persistée.
2. Donner à chaque leçon une tâche de communication et une situation de transfert.
3. Afficher six phases souples de séance, critères de réussite et consignes de révision.
4. Effectuer une relecture indépendante des traductions et distracteurs avant d’ajouter des exercices substantiels.

## Priorités V1.4
1. Exploiter les réponses réellement enregistrées, sans inventer des compétences.
2. Favoriser un nouveau contexte pour une notion erronée plutôt que de rejouer la même phrase.
3. Conserver la priorité aux cartes FSRS dues ; réserver de la pratique ciblée dans la limite de 15 minutes.
4. Retour pédagogique utile sur les erreurs écrites, et tolérance non punitive aux accents manquants.
5. Conserver progression locale et cloud (schéma 3), fonctionnement gratuit et compatibilité mobile.

Le moteur V1.4 est local et déterministe. Le professeur IA existant peut bénéficier de données plus ciblées lors des interactions demandées explicitement. Les modèles CECRL validés et la reconnaissance vocale ne sont pas inclus dans cette version.

## Règles de publication
Branche de test → CI (tests unitaires + Chromium + WebKit mobile) → PR → fusion sur main uniquement après succès → CI main et publication GitHub Pages vérifiées.
