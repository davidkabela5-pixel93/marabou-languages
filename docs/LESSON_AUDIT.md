# Audit pédagogique des 84 leçons

Audit statique du contenu et de sa progression, effectué le 11 décembre 2026 à partir de beginnerRows, beginnerRule, du générateur de questions et de l’interface openLesson de app.js. Les 84 exemples et règles ont été inspectés, ainsi que l’ordre des thèmes. Ce contrôle n’équivaut pas à une relecture indépendante par un enseignant natif ni à une mesure d’apprentissage.

## Constats transverses

- Identifiants stables : a1–a84 ; la progression reste dans schemaVersion 3.
- Les contenus couvrent salutations, identité, descriptions, présent, routine, préférences, restaurant, ville, achats, santé, récit au passé, voyage, opinions et projets.
- Le niveau initial était mal réparti : le code marquait seulement les 14 premiers jours « A1 consolidé », les jours 15–35 « A1→A2 », puis tous les autres « A2 ». Cela faisait apparaître certains objectifs élémentaires comme A2. Le repère a été rééquilibré en semaines 1–4 A1, semaines 5–8 transition, semaines 9–12 A2 en construction.
- Les quiz varient entre règle, vocabulaire, compréhension audio par synthèse vocale, sens en contexte et traduction. Les distracteurs sont mutualisés entre leçons ; une similarité locale de réponses reste possible.
- Les exemples ont une traduction française. L’interface avait quatre blocs de séance ; ils sont maintenant présentés en six phases indicatives, sans couper la séance à 15 minutes.
- Deux défauts certains ont été corrigés : a67 associait l’exemple avec porque à une opposition introduite par pero ; a59 employait « passé simple » qui prête à confusion avec la terminologie française.
- Aucun identifiant, clé de stockage, titre enregistré, historique FSRS, profil ou schéma n’est renommé ou réinitialisé.

## Revue leçon par leçon

| ID | Semaine | Niveau interne estimé | Sujet | Règle auditée | Résultat du contrôle |
| --- | ---: | --- | --- | --- | --- |
| a1 | 1 | A1 | Saluer selon le contexte | Buenas tardes s’emploie l’après-midi et en début de soirée. Usted prend la troisième personne : ¿Cómo está usted? | Structure, exemple, traduction, explication et trois options présents. |
| a2 | 1 | A1 | Se présenter avec précision | Ser de indique l’origine : soy de + ville ou pays. | Structure, exemple, traduction, explication et trois options présents. |
| a3 | 1 | A1 | Identité et état | Ser indique l’identité ou la nationalité ; estar situe une personne ou décrit son état. | Structure, exemple, traduction, explication et trois options présents. |
| a4 | 1 | A1 | Âge et besoins | Tener exprime notamment l’âge et certains besoins : tener hambre, tener sed. | Structure, exemple, traduction, explication et trois options présents. |
| a5 | 1 | A1 | Habitudes et lieu | Cerca de signifie près de ; de + el se contracte en del. | Structure, exemple, traduction, explication et trois options présents. |
| a6 | 1 | A1 | Remercier et répondre | Gracias por introduit la raison du remerciement ; gracias para n’a pas ce sens. | Structure, exemple, traduction, explication et trois options présents. |
| a7 | 1 | A1 | Organiser une rencontre | Pour une heure précise, on utilise a las + heure, ou a la una. | Structure, exemple, traduction, explication et trois options présents. |
| a8 | 2 | A1 | Articles en contexte | Un accompagne un nom masculin singulier ; una accompagne un nom féminin singulier. | Structure, exemple, traduction, explication et trois options présents. |
| a9 | 2 | A1 | Genre et description | L’adjectif s’accorde avec le nom : habitación est féminin singulier. | Structure, exemple, traduction, explication et trois options présents. |
| a10 | 2 | A1 | Pluriel et quantité | Unos et unas indiquent une quantité indéfinie au pluriel et s’accordent en genre. | Structure, exemple, traduction, explication et trois options présents. |
| a11 | 2 | A1 | Accords en contexte | Les adjectifs s’accordent en genre et en nombre : calle est féminin. | Structure, exemple, traduction, explication et trois options présents. |
| a12 | 2 | A1 | Famille et possession | Mi devient mis devant un nom pluriel, indépendamment du genre. | Structure, exemple, traduction, explication et trois options présents. |
| a13 | 2 | A1 | Possession et questions | Estar s’accorde avec le sujet : las llaves exige la troisième personne du pluriel. | Structure, exemple, traduction, explication et trois options présents. |
| a14 | 2 | A1 | Quantités et achats | Une quantité mesurée se construit avec de : medio kilo de tomates. | Structure, exemple, traduction, explication et trois options présents. |
| a15 | 3 | A1 | Présent en -ar | Au présent, trabajar suit le modèle régulier en -ar : trabajo, trabajas, trabaja. | Structure, exemple, traduction, explication et trois options présents. |
| a16 | 3 | A1 | Présent en -er | Au présent, comer suit le modèle en -er : como, comes, come, comemos. | Structure, exemple, traduction, explication et trois options présents. |
| a17 | 3 | A1 | Présent en -ir | Desde hace + durée indique une situation qui continue au présent ; vivir à la troisième personne donne vive. | Structure, exemple, traduction, explication et trois options présents. |
| a18 | 3 | A1 | Négation | No précède le verbe ; pero oppose deux idées. | Structure, exemple, traduction, explication et trois options présents. |
| a19 | 3 | A1 | Questions | Soler + infinitif exprime une habitude ; le radical change au présent : suelo, sueles, suele. | Structure, exemple, traduction, explication et trois options présents. |
| a20 | 3 | A1 | Heure | Pour indiquer l’heure d’un événement, utilise a las ; media signifie une demi-heure. | Structure, exemple, traduction, explication et trois options présents. |
| a21 | 3 | A1 | Routine | Les verbes pronominaux utilisent me, te, se, nos, os, se ; levanto correspond à yo. | Structure, exemple, traduction, explication et trois options présents. |
| a22 | 4 | A1 | Petit-déjeuner | Antes de + infinitif indique une action antérieure. | Structure, exemple, traduction, explication et trois options présents. |
| a23 | 4 | A1 | Goûts | Avec gustar, un infinitif commande la troisième personne du singulier. | Structure, exemple, traduction, explication et trois options présents. |
| a24 | 4 | A1 | Goûts au pluriel | Avec gustar, un sujet pluriel commande gustan : me gustan las frutas. | Structure, exemple, traduction, explication et trois options présents. |
| a25 | 4 | A1 | Commander | Querer + infinitif exprime une volonté ; quiero est irrégulier au présent. | Structure, exemple, traduction, explication et trois options présents. |
| a26 | 4 | A1 | Politesse | Pour une demande polie à usted, emploie la troisième personne du singulier de traer. | Structure, exemple, traduction, explication et trois options présents. |
| a27 | 4 | A1 | Prix | Costar change o en ue au présent ; le verbe s’accorde avec ce dont on demande le prix. | Structure, exemple, traduction, explication et trois options présents. |
| a28 | 4 | A1 | Restaurant | Poder + infinitif exprime la possibilité ; nosotros podemos ne change pas de radical. | Structure, exemple, traduction, explication et trois options présents. |
| a29 | 5 | A1 → A2 | Localisation | Estar situe un lieu ou un objet ; al lado de signifie à côté de. | Structure, exemple, traduction, explication et trois options présents. |
| a30 | 5 | A1 → A2 | Existence | Hay indique l’existence et reste invariable au présent. | Structure, exemple, traduction, explication et trois options présents. |
| a31 | 5 | A1 → A2 | Directions | Recto signifie tout droit ; gira a la derecha signifie tourne à droite. | Structure, exemple, traduction, explication et trois options présents. |
| a32 | 5 | A1 → A2 | Transport | Ir a indique la destination ; a + el devient al. En indique ici le moyen de transport. | Structure, exemple, traduction, explication et trois options présents. |
| a33 | 5 | A1 → A2 | Destination | Para + infinitif exprime le but d’une action. | Structure, exemple, traduction, explication et trois options présents. |
| a34 | 5 | A1 → A2 | Distance | A pie signifie à pied ; en coche signifie en voiture. | Structure, exemple, traduction, explication et trois options présents. |
| a35 | 5 | A1 → A2 | Demander son chemin | Pour situer la gare, emploie estar à la troisième personne du singulier. | Structure, exemple, traduction, explication et trois options présents. |
| a36 | 6 | A1 → A2 | Météo | Hacer s’emploie impersonnellement pour certaines expressions météo : hace frío, hace calor. | Structure, exemple, traduction, explication et trois options présents. |
| a37 | 6 | A1 → A2 | Vêtements | Demasiado devant un adjectif est invariable ; l’adjectif s’accorde avec camisa. | Structure, exemple, traduction, explication et trois options présents. |
| a38 | 6 | A1 → A2 | Couleurs | Preferir change e en ie à certaines personnes du présent : prefiero, prefieres, prefiere. | Structure, exemple, traduction, explication et trois options présents. |
| a39 | 6 | A1 → A2 | Achats | Avec usted, tener prend la troisième personne du singulier : tiene. | Structure, exemple, traduction, explication et trois options présents. |
| a40 | 6 | A1 → A2 | Pouvoir | Poder change o en ue à certaines personnes du présent : puedo, puedes, puede. | Structure, exemple, traduction, explication et trois options présents. |
| a41 | 6 | A1 → A2 | Devoir | Tener que + infinitif exprime une obligation. | Structure, exemple, traduction, explication et trois options présents. |
| a42 | 6 | A1 → A2 | Projet proche | Ir a + infinitif exprime un projet proche. | Structure, exemple, traduction, explication et trois options présents. |
| a43 | 7 | A1 → A2 | Loisirs | Jugar change u en ue à certaines personnes du présent ; jugar al fútbol signifie jouer au football. | Structure, exemple, traduction, explication et trois options présents. |
| a44 | 7 | A1 → A2 | Fréquence | Casi nunca signifie presque jamais ; casi siempre signifie presque toujours. | Structure, exemple, traduction, explication et trois options présents. |
| a45 | 7 | A1 → A2 | Préférences | Preferir + infinitif permet d’exprimer une préférence. | Structure, exemple, traduction, explication et trois options présents. |
| a46 | 7 | A1 → A2 | Invitation | Apetecer fonctionne comme gustar : un infinitif commande apetece. | Structure, exemple, traduction, explication et trois options présents. |
| a47 | 7 | A1 → A2 | Comparaison | Más + adjectif + que exprime une comparaison de supériorité. | Structure, exemple, traduction, explication et trois options présents. |
| a48 | 7 | A1 → A2 | Quantité | Gente est un nom féminin singulier, même lorsqu’il désigne plusieurs personnes. | Structure, exemple, traduction, explication et trois options présents. |
| a49 | 7 | A1 → A2 | État | Estar + adjectif exprime ici un état temporaire. | Structure, exemple, traduction, explication et trois options présents. |
| a50 | 8 | A1 → A2 | Santé | Doler s’accorde avec la partie du corps : me duele la cabeza, me duelen las piernas. | Structure, exemple, traduction, explication et trois options présents. |
| a51 | 8 | A1 → A2 | Rendez-vous | Tener una cita con + personne signifie avoir rendez-vous avec cette personne. | Structure, exemple, traduction, explication et trois options présents. |
| a52 | 8 | A1 → A2 | Pharmacie | Estar + abierto ou abierta décrit l’état d’ouverture ; farmacia est féminin. | Structure, exemple, traduction, explication et trois options présents. |
| a53 | 8 | A1 → A2 | Conseil simple | Deber + infinitif exprime un conseil ou une obligation. | Structure, exemple, traduction, explication et trois options présents. |
| a54 | 8 | A1 → A2 | Sentiments | Estar au présent avec nosotros donne estamos ; l’adjectif s’accorde avec le sujet. | Structure, exemple, traduction, explication et trois options présents. |
| a55 | 8 | A1 → A2 | Besoin | Para + infinitif indique le but ; pedir una cita signifie prendre rendez-vous. | Structure, exemple, traduction, explication et trois options présents. |
| a56 | 8 | A1 → A2 | Urgence | Llamar a + personne signifie appeler cette personne ; a + el devient al. | Structure, exemple, traduction, explication et trois options présents. |
| a57 | 9 | A2 (en construction) | Passé récent | Le passé composé se forme avec haber au présent et le participe passé ; comer donne comido. | Structure, exemple, traduction, explication et trois options présents. |
| a58 | 9 | A2 (en construction) | Expérience | Les verbes réguliers en -ar forment leur participe en -ado : visitar, visitado. | Structure, exemple, traduction, explication et trois options présents. |
| a59 | 9 | A2 (en construction) | Passé terminé | Le prétérit espagnol (pretérito indefinido) présente une action passée achevée ; trabajar à la première personne donne trabajé. | Terminologie du prétérit clarifiée pour francophones (corrigé). |
| a60 | 9 | A2 (en construction) | Passé en -er | Les verbes réguliers en -er prennent -í à la première personne du passé simple. | Structure, exemple, traduction, explication et trois options présents. |
| a61 | 9 | A2 (en construction) | Passé en -ir | Les verbes réguliers en -ir prennent -í à la première personne du passé simple. | Structure, exemple, traduction, explication et trois options présents. |
| a62 | 9 | A2 (en construction) | Aller au passé | Ir et ser partagent les mêmes formes au passé simple : fui, fuiste, fue. | Structure, exemple, traduction, explication et trois options présents. |
| a63 | 9 | A2 (en construction) | Récit simple | Después de + infinitif indique une action qui précède celle du verbe principal. | Structure, exemple, traduction, explication et trois options présents. |
| a64 | 10 | A2 (en construction) | Habitudes passées | L’imparfait décrit une habitude passée ; vivir à la première personne donne vivía. | Structure, exemple, traduction, explication et trois options présents. |
| a65 | 10 | A2 (en construction) | Description passée | Hacía calor décrit le contexte météo passé ; llegamos indique l’événement. | Structure, exemple, traduction, explication et trois options présents. |
| a66 | 10 | A2 (en construction) | Enchaîner | Primero, luego et al final permettent d’organiser un récit dans l’ordre. | Structure, exemple, traduction, explication et trois options présents. |
| a67 | 10 | A2 (en construction) | Cause | Porque introduit la cause : No salimos porque estaba lloviendo signifie « Nous ne sommes pas sortis parce qu’il pleuvait ». Pero marque une opposition et n’est pas utilisé dans cet exemple. | Cause expliquée avec porque ; opposition pero explicitement distinguée (corrigé). |
| a68 | 10 | A2 (en construction) | Opposition | Pero introduit un contraste entre deux informations. | Structure, exemple, traduction, explication et trois options présents. |
| a69 | 10 | A2 (en construction) | Objet direct | Lo remplace un objet direct masculin singulier ; la remplace un féminin singulier. | Structure, exemple, traduction, explication et trois options présents. |
| a70 | 10 | A2 (en construction) | Objet indirect | Le remplace un destinataire singulier ; a Ana précise ici le destinataire. | Structure, exemple, traduction, explication et trois options présents. |
| a71 | 11 | A2 (en construction) | Hôtel | Una reserva signifie une réservation ; a mi nombre signifie à mon nom. | Structure, exemple, traduction, explication et trois options présents. |
| a72 | 11 | A2 (en construction) | Aéroport | Estar retrasado signifie être en retard ; retrasado s’accorde avec vuelo. | Structure, exemple, traduction, explication et trois options présents. |
| a73 | 11 | A2 (en construction) | Bagages | Encontrar change o en ue à certaines personnes du présent : encuentro, encuentras, encuentra. | Structure, exemple, traduction, explication et trois options présents. |
| a74 | 11 | A2 (en construction) | Demande polie | Podría + infinitif permet de formuler une demande polie au conditionnel. | Structure, exemple, traduction, explication et trois options présents. |
| a75 | 11 | A2 (en construction) | Problème | Hay indique l’existence ; no hay indique l’absence. | Structure, exemple, traduction, explication et trois options présents. |
| a76 | 11 | A2 (en construction) | Rendez-vous futur | Delante de signifie devant ; detrás de signifie derrière. | Structure, exemple, traduction, explication et trois options présents. |
| a77 | 11 | A2 (en construction) | Projet de voyage | Ir a + infinitif exprime un projet ; si + présent introduit une condition. | Structure, exemple, traduction, explication et trois options présents. |
| a78 | 12 | A2 (en construction) | Opinion | Creer que + indicatif exprime une opinion affirmative ; creo correspond à yo. | Structure, exemple, traduction, explication et trois options présents. |
| a79 | 12 | A2 (en construction) | Accord | Contigo signifie avec toi ; conmigo signifie avec moi. | Structure, exemple, traduction, explication et trois options présents. |
| a80 | 12 | A2 (en construction) | Futur simple | Le futur simple des verbes réguliers ajoute les terminaisons à l’infinitif : -é, -ás, -á, -emos, -éis, -án. | Structure, exemple, traduction, explication et trois options présents. |
| a81 | 12 | A2 (en construction) | Souhait | Me gustaría + infinitif exprime un souhait poli. | Structure, exemple, traduction, explication et trois options présents. |
| a82 | 12 | A2 (en construction) | Condition réelle | Une condition réelle se construit avec si + présent ; la conséquence peut être au présent ou au futur. | Structure, exemple, traduction, explication et trois options présents. |
| a83 | 12 | A2 (en construction) | But | Para + infinitif indique le but ; poder + infinitif exprime la capacité. | Structure, exemple, traduction, explication et trois options présents. |
| a84 | 12 | A2 (en construction) | Bilan A2 | Poder + infinitif exprime une capacité ; puedo est la première personne du présent. | Structure, exemple, traduction, explication et trois options présents. |

## Limites et suites

Les niveaux A1/A2 sont un séquençage de travail interne, pas une certification CECRL. Les tâches de transfert ont des cibles observables, mais la production orale reste auto-déclarée ; aucune reconnaissance vocale avancée n’a été ajoutée. Les traductions ont été comparées à leur exemple associé mais n’ont pas bénéficié d’une validation externe indépendante. Priorité suivante : relecture humaine ciblée des traductions et distracteurs, diagnostic sur PC/iPhone, puis renforcer progressivement la compréhension et la production avec de nouveaux items sans supprimer l’existant.
