# Changelog

## 1.4.4 — 2026-12-11 (PR en validation)

- Progression indicative recalibrée sur 12 semaines : A1, transition A1→A2, puis premiers acquis A2.
- Les 84 leçons conservent leurs identifiants et reçoivent objectif de communication, tâche de transfert, critères de réussite, repère préalable et condition de révision.
- Six phases pédagogiques à durées indicatives ; les 15 minutes ne bloquent pas la séance.
- Explications linguistiques corrigées pour a59 (pretérito indefinido) et a67 (porque).
- Diagnostic 8 A1 / 8 A2 aligné sur la matrice ; progression locale/cloud et schéma 3 inchangés.
- Sources, audit des 84 leçons, matrice et rapport de tests documentés ; nouvelle donnée incluse dans le cache PWA et l’artefact Pages.


## 1.4.3 — 2026-12-06

- V1.4.2 : sélection de quiz privilégiant les phrases espagnoles non vues récemment, sans bloquer les révisions nécessaires.
- V1.4.3 : fiches épurées : appuyer pour découvrir, « À revoir » ou « Je connais » après révélation ; FSRS et identifiants conservés.
- Tests Playwright anti-répétition et de non-régression des fiches ; cache PWA v80 ; aucune migration de progression.

## 1.4.1 — 2026-12-03

- Les corrections des quiz affichent maintenant la phrase espagnole et sa traduction en français, distinctement de la justification pédagogique.
- 84 traductions françaises relues et intégrées aux situations de transfert grammatical ; reprises fiables des couples espagnol–français du cursus et des exercices personnalisés.
- Les exercices écrits, dictées, écoute, compréhension, QCM et leçons utilisent un composant commun de correction bilingue lorsqu'une traduction vérifiable existe.
- Les corrections de mots sans accents conservent leur validation et le conseil ciblé. Aucune traduction de contexte générique présentée faussement comme traduction littérale.
- Nouveau cache PWA v79, tests de régression et compatibilité progression locale v3 conservée.


## 1.4.0 — 2026-12-03

- V1.3 (évaluation CECRL) reportée au profit de l'intelligence pédagogique V1.4 ; aucun certificat linguistique n'est revendiqué.
- Nouveau moteur local MarabouIntelligence : profils par notion, erreurs non corrigées, variété des contextes, consolidation, difficultés orthographiques non pénalisantes.
- Quiz adaptatifs et entraînements quotidiens : forte priorité à la nouvelle mise en situation d'une notion fragile ; retrait des questions déjà réussies le jour même.
- Séances quotidiennes : jusqu'à 4 minutes ciblées au début en cas de difficulté, dans la limite de l'objectif total de 15 minutes.
- Écran d'accueil et maîtrise : priorités issues des réponses réellement enregistrées, sans inventer des faiblesses faute de données.
- Corrections écrites : analyse locale de mots manquants, ajoutés, désordonnés ou différents, en complément des explications existantes.
- Professeur IA : contexte des difficultés envoyé uniquement dans les demandes déjà déclenchées par l'utilisateur, sans appel externe supplémentaire.
- Aucun nouveau stockage, abonnement, API ni changement du schéma v3. Cache PWA v78. Tests unitaires et mobiles/desktop.


## 1.2.1 — 2026-12-03

- Les réponses écrites avec les bons mots, mais sans accent aigu ou tréma, sont validées et reçoivent une correction mot par mot. Le ñ reste une lettre distincte du n.
- Mesure du temps d’apprentissage en premier plan : lecture et répétition silencieuses sont comptabilisées même sans clic, sur leçons, entraînements, fiches, immersion et oral.
- Sauvegarde progressive des durées et des séances interrompues, notamment les quiz d’expression écrite, avec restauration après rechargement.
- Exclusion du temps passé en arrière-plan, prévention des doublons entre durée de page et durée des activités.
- Schéma de progression v3 préservé, cache PWA v77, tests Chromium/WebKit.


## 1.2.0 — 2026-12-03

- 84 nouvelles mises en situation grammaticales sur les 84 leçons, différentes des exemples initiaux.
- Leçon en cinq activités distinctes : transfert grammatical, vocabulaire, compréhension, écoute et production écrite.
- Explications pédagogiques et erreurs typiques liées à chaque situation.
- Sélection adaptative : reprise des notions faibles, préférence pour les nouvelles situations et réduction des exercices répétés dans la même journée.
- Test automatisé de chaque cas, préservation du schéma de progression v3, validation mobile WebKit et PC Chromium.
- PWA : cache incrémenté pour charger les nouveaux scripts sans supprimer les sauvegardes.
- Aucune nouvelle API ni abonnement.

## 1.1.0 — 2026-12-03

- Diversification des contextes en quiz et prévention des doublons d'énoncés.
- Amélioration du parcours A1/A2, tests de régression sur les 84 leçons.

## 1.0.4 — 2026-12-02

- Présentation de chargement nocturne mobile et logo officiel, sans écran bloquant.

## 1.0.0 — 2026-11-29

Première version stable, après validation utilisateur PC et iPhone de la RC5.

- Parcours adaptatif, révisions FSRS, suivi des compétences et professeur IA.
- Synchronisation multi-appareils, sauvegarde et restauration ; authentification des appareils associés.
- Interface espagnole premium et navigation mobile Liquid Glass.
- RC5 : génération du moteur de fusion navigateur, suppression des rendus et styles redondants, optimisation du dictionnaire et du cache IA, indicateur de volume de progression.
- Publication : documentation et versionnement uniquement, schéma de progression inchangé.
