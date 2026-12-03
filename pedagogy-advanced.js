/* V1.2 offline-first, editor-reviewed transfer exercises: one distinct situation per lesson.
 * Entries: scenario, new Spanish sentence, correct response, two plausible distractors,
 * why it is correct, contrast with a frequent misconception.
 * No external API or new user storage keys. */
(()=>{
"use strict";
const rows=[
 [
  "À l'accueil, tu t'adresses poliment à une cliente",
  "Buenos días, ¿cómo ___ usted?",
  "está",
  "estás",
  "estoy",
  "Usted se conjugue comme él ou ella, à la troisième personne.",
  "Avec tú, on dit : ¿cómo estás?"
 ],
 [
  "Tu présentes l'origine d'un collègue",
  "Mi compañero es ___ Valencia.",
  "de",
  "en",
  "a",
  "Ser de précise l'origine d'une personne.",
  "Vivir en indique plutôt le lieu de résidence."
 ],
 [
  "Tu expliques où tu es en ce moment",
  "Soy italiano, pero hoy ___ en Francia.",
  "estoy",
  "soy",
  "tengo",
  "Estar indique un lieu temporaire, ser identifie la nationalité.",
  "On dit soy italiano, mais estoy en Francia."
 ],
 [
  "Tu indiques l'âge de ta sœur",
  "Mi hermana ___ veinticinco años.",
  "tiene",
  "es",
  "está",
  "L'âge se dit avec tener et non avec ser.",
  "La construction est tener + nombre + años."
 ],
 [
  "Tu situes ton bureau par rapport à l'aéroport",
  "Mi oficina está cerca ___ aeropuerto.",
  "del",
  "al",
  "en el",
  "Cerca de demande de ; de + el devient del.",
  "Al résulte de a + el et n'indique pas ici la proximité."
 ],
 [
  "Tu remercies quelqu'un pour son attente",
  "Gracias ___ esperar un momento.",
  "por",
  "para",
  "de",
  "Gracias por précise la raison du remerciement.",
  "Para exprime souvent un objectif, pas cette raison."
 ],
 [
  "Tu fixes un rendez-vous à une heure",
  "Nos vemos ___ la una.",
  "a",
  "en",
  "de",
  "Une heure précise se construit avec a la una.",
  "À deux heures, on dirait a las dos."
 ],
 [
  "Tu cherches une carte pour ton voyage",
  "Necesito ___ mapa para el viaje.",
  "un",
  "una",
  "unos",
  "Mapa est masculin en espagnol, malgré sa terminaison en -a.",
  "On dit un mapa et una ciudad."
 ],
 [
  "Tu décris une pièce de bureau",
  "La oficina es muy ___.",
  "luminosa",
  "luminoso",
  "luminosos",
  "L'adjectif s'accorde avec oficina, féminin singulier.",
  "Une pièce masculine : un despacho luminoso."
 ],
 [
  "Tu réserves plusieurs tables",
  "Hay ___ mesas libres.",
  "unas",
  "unos",
  "una",
  "Mesas est féminin pluriel ; unas marque une quantité indéfinie.",
  "Unas mesas, mais unos libros."
 ],
 [
  "Tu parles de petites fenêtres",
  "Las ventanas son ___.",
  "pequeñas",
  "pequeños",
  "pequeña",
  "Ventanas est féminin pluriel : pequeñas.",
  "La ventana es pequeña au singulier."
 ],
 [
  "Tu évoques plusieurs frères et sœurs",
  "___ hermanos estudian español.",
  "Mis",
  "Mi",
  "Mía",
  "Le possessif mi devient mis devant un nom pluriel.",
  "Mi hermano, mais mis hermanos."
 ],
 [
  "Tu demandes où sont tes amis",
  "¿Dónde ___ tus amigos hoy?",
  "están",
  "está",
  "estás",
  "Amigos est pluriel ; estar se conjugue están.",
  "¿Dónde está tu amigo? au singulier."
 ],
 [
  "Tu commandes un verre d'eau",
  "Quisiera un vaso ___ agua.",
  "de",
  "a",
  "en",
  "Une quantité ou un contenant se lie au contenu avec de.",
  "Un kilo de arroz utilise la même construction."
 ],
 [
  "Tu t'adresses à un collègue au présent",
  "Tú ___ mucho los lunes.",
  "trabajas",
  "trabajo",
  "trabajan",
  "À la deuxième personne du singulier, trabajar donne trabajas.",
  "Yo trabajo et ellos trabajan."
 ],
 [
  "Tu décris le repas familial dominical",
  "Mi familia ___ en casa los domingos.",
  "come",
  "comen",
  "comemos",
  "Familia est un nom singulier : le verbe est come.",
  "Mis familiares comen est pluriel."
 ],
 [
  "Tu indiques où habite ton voisin",
  "Mi vecino ___ en Bilbao.",
  "vive",
  "vives",
  "vivo",
  "Vivir suit le modèle régulier en -ir ; él vive.",
  "Yo vivo, tú vives."
 ],
 [
  "Tu opposes deux informations",
  "No hablo alemán, ___ entiendo algunas palabras.",
  "pero",
  "porque",
  "por eso",
  "Pero marque une opposition entre deux faits.",
  "Porque donnerait une cause, por eso une conséquence."
 ],
 [
  "Tu réponds à une question sur tes habitudes",
  "¿Sueles leer? Sí, ___ leer antes de dormir.",
  "suelo",
  "suele",
  "sueles",
  "À la première personne, soler prend la forme suelo.",
  "Tú sueles, él suele."
 ],
 [
  "Tu précises l'heure du concert",
  "El concierto empieza ___ las siete.",
  "a",
  "en",
  "por",
  "Les horaires utilisent a las suivi de l'heure.",
  "Pour une heure : a la una."
 ],
 [
  "Tu décris ta routine matinale",
  "Nosotros ___ levantamos temprano.",
  "nos",
  "se",
  "me",
  "Les verbes pronominaux accordent le pronom au sujet.",
  "Yo me levanto ; nosotros nos levantamos."
 ],
 [
  "Tu expliques l'ordre de tes actions",
  "Me lavo las manos antes ___ comer.",
  "de",
  "a",
  "en",
  "Antes de précède un infinitif ou un nom.",
  "Después de fonctionne selon le même modèle."
 ],
 [
  "Tu évoques un plaisir personnel",
  "Me ___ aprender idiomas.",
  "gusta",
  "gustan",
  "gusto",
  "Un infinitif sujet entraîne gusta, au singulier.",
  "Me gustan los idiomas est au pluriel."
 ],
 [
  "Tu parles des sports préférés d'Ana",
  "A Ana le ___ los deportes.",
  "gustan",
  "gusta",
  "gustas",
  "Los deportes est pluriel : gustar se conjugue gustan.",
  "Le gusta el deporte au singulier."
 ],
 [
  "Tu veux réserver un restaurant",
  "Yo ___ reservar mesa para dos.",
  "quiero",
  "quiere",
  "quieres",
  "À la première personne, querer devient quiero.",
  "Tú quieres, ella quiere."
 ],
 [
  "Tu demandes poliment un menu",
  "¿Me ___ el menú, por favor? (usted)",
  "trae",
  "traes",
  "traigo",
  "Usted prend la troisième personne : trae.",
  "Tú traes, yo traigo."
 ],
 [
  "Tu demandes le prix de plusieurs billets",
  "¿Cuánto ___ estas entradas?",
  "cuestan",
  "cuesta",
  "cuesto",
  "Le sujet estas entradas est pluriel : cuestan.",
  "Cuánto cuesta esta entrada au singulier."
 ],
 [
  "Tu expliques une possibilité collective",
  "Nosotros ___ pagar con tarjeta.",
  "podemos",
  "puedes",
  "pueden",
  "Poder avec nosotros donne podemos, sans changement de radical.",
  "Yo puedo ; nosotros podemos."
 ],
 [
  "Tu situes des documents sur une table",
  "Los documentos ___ en la mesa.",
  "están",
  "son",
  "está",
  "Estar localise un objet et s'accorde au pluriel.",
  "El documento está en la mesa au singulier."
 ],
 [
  "Tu informes un visiteur sur le quartier",
  "___ dos farmacias cerca de aquí.",
  "Hay",
  "Son",
  "Están",
  "Hay sert à signaler une existence et reste invariable.",
  "Pour localiser des pharmacies déjà connues : están."
 ],
 [
  "Tu donnes une direction à suivre",
  "Camina ___ hasta el puente.",
  "recto",
  "derecha",
  "izquierda",
  "Seguir ou caminar recto indique tout droit.",
  "Gira a la derecha indique un virage."
 ],
 [
  "Tu indiques ta destination",
  "Mañana voy ___ centro en autobús.",
  "al",
  "a la",
  "en el",
  "La destination requiert a ; a + el donne al.",
  "En autobús précise le moyen de transport."
 ],
 [
  "Tu exprimes ton objectif sportif",
  "Entreno ___ estar más sano.",
  "para",
  "por",
  "sin",
  "Para + infinitif explique une finalité.",
  "Por peut exprimer la cause, mais pas ici le but."
 ],
 [
  "Tu expliques ton déplacement à pied",
  "Hoy vamos ___ pie.",
  "a",
  "en",
  "por",
  "A pie est une expression fixe.",
  "En coche et en tren utilisent en."
 ],
 [
  "Tu demandes où est la pharmacie",
  "¿Dónde ___ la farmacia más cercana?",
  "está",
  "es",
  "están",
  "Pour situer la pharmacie, on utilise está au singulier.",
  "Ser ne situe pas physiquement un lieu ici."
 ],
 [
  "Tu décris la météo en été",
  "En verano ___ calor aquí.",
  "hace",
  "hacen",
  "hago",
  "Hacer est impersonnel dans hace calor.",
  "Hace frío et hace buen tiempo suivent ce modèle."
 ],
 [
  "Tu décris une veste féminine",
  "La chaqueta es demasiado ___.",
  "cara",
  "caro",
  "caras",
  "Cara s'accorde avec chaqueta, féminin singulier.",
  "Demasiado devant l'adjectif ne change pas."
 ],
 [
  "Tu exprimes ta préférence",
  "Yo ___ el té al café.",
  "prefiero",
  "prefieres",
  "prefiere",
  "Preferir devient prefiero à la première personne.",
  "Tú prefieres, él prefiere."
 ],
 [
  "Tu demandes une chambre avec politesse",
  "¿___ una habitación libre? (usted)",
  "Tiene",
  "Tienes",
  "Tengo",
  "Usted prend tiene, à la troisième personne.",
  "Avec tú, on dirait tienes."
 ],
 [
  "Tu expliques une possibilité",
  "Ella ___ entrar ahora.",
  "puede",
  "puedo",
  "pueden",
  "Poder devient puede à la troisième personne.",
  "Nosotros podemos ne change pas de radical."
 ],
 [
  "Tu évoques une obligation d'étude",
  "Hoy ___ que estudiar para el examen.",
  "tengo",
  "soy",
  "estoy",
  "Tener que + infinitif exprime une obligation.",
  "Estoy estudiando décrit une action en cours."
 ],
 [
  "Tu annonces ton projet de l'après-midi",
  "Esta tarde ___ a llamar al hotel.",
  "voy",
  "soy",
  "he",
  "Ir a + infinitif exprime un projet proche.",
  "He llamado est une action déjà accomplie."
 ],
 [
  "Tu parles du sport de ton cousin",
  "Mi primo ___ al baloncesto.",
  "juega",
  "juego",
  "juegas",
  "Jugar se conjugue juega avec él.",
  "On dit jugar al baloncesto."
 ],
 [
  "Tu expliques une habitude très rare",
  "___ nunca como fuera entre semana.",
  "Casi",
  "Mucho",
  "Siempre",
  "Casi nunca signifie presque jamais.",
  "Casi siempre signifie presque toujours."
 ],
 [
  "Tu annonces ton choix de soirée",
  "Yo ___ ver una película esta noche.",
  "prefiero",
  "prefieres",
  "prefiere",
  "Preferir + infinitif permet de faire un choix.",
  "Yo prefiero est la première personne."
 ],
 [
  "Tu proposes une sortie à quelqu'un",
  "¿Te ___ salir el domingo?",
  "apetece",
  "apetecen",
  "apetezco",
  "Avec un infinitif, apetecer se conjugue apetece.",
  "Las películas te apetecen est pluriel."
 ],
 [
  "Tu compares deux billets",
  "Este billete es más caro ___ el otro.",
  "que",
  "como",
  "de",
  "Le comparatif de supériorité est más ... que.",
  "Tan ... como exprime une égalité."
 ],
 [
  "Tu décris la foule à la gare",
  "Hay ___ gente en la estación.",
  "mucha",
  "muchos",
  "muchas",
  "Gente est féminin singulier : mucha gente.",
  "Muchas personas est pluriel."
 ],
 [
  "Tu exprimes un état passager",
  "Hoy ___ preocupado por el examen.",
  "estoy",
  "soy",
  "tengo",
  "Estar + adjectif décrit ici un état ressenti.",
  "Ser décrit plutôt une caractéristique."
 ],
 [
  "Tu parles de douleurs physiques",
  "A mi hermano le ___ los pies.",
  "duelen",
  "duele",
  "duelo",
  "Doler s'accorde avec los pies, pluriel.",
  "Le duele el pie au singulier."
 ],
 [
  "Tu annonces un rendez-vous médical",
  "Tengo una cita ___ la dentista.",
  "con",
  "a",
  "para",
  "Tener una cita con identifie la personne rencontrée.",
  "Cita para el lunes indique une date prévue."
 ],
 [
  "Tu décris l'ouverture d'une boutique",
  "La tienda está ___.",
  "abierta",
  "abierto",
  "abiertos",
  "Abierta s'accorde avec tienda, féminin singulier.",
  "El comercio está abierto au masculin."
 ],
 [
  "Tu donnes un conseil",
  "Tú ___ beber más agua.",
  "debes",
  "debe",
  "debo",
  "Deber + infinitif exprime un conseil ou un devoir.",
  "Tú debes, él debe."
 ],
 [
  "Tu décris l'état de tes amies",
  "Mis amigas ___ cansadas.",
  "están",
  "somos",
  "estamos",
  "Ellas se conjugue están avec estar.",
  "Nosotras estamos serait première personne du pluriel."
 ],
 [
  "Tu expliques ta raison de venir",
  "Vengo ___ hablar contigo.",
  "para",
  "por",
  "sin",
  "Para + infinitif indique un objectif.",
  "Por peut indiquer une cause, pas cet objectif."
 ],
 [
  "Tu donnes un conseil en cas de fièvre",
  "Llama ___ médico si tienes fiebre.",
  "al",
  "a la",
  "en el",
  "Llamar a + el médico devient llamar al médico.",
  "A la médica serait féminin."
 ],
 [
  "Tu racontes ton petit-déjeuner de ce matin",
  "Esta mañana he ___ temprano.",
  "desayunado",
  "desayuno",
  "desayunar",
  "Haber + participe en -ado forme le passé composé.",
  "He desayunado, et non he desayunar."
 ],
 [
  "Tu parles du travail accompli ce mois-ci",
  "Mi hermana ha ___ mucho este mes.",
  "trabajado",
  "trabaja",
  "trabajar",
  "Ha est suivi d'un participe passé en -ado.",
  "Trabaja décrit le présent, sans auxiliaire."
 ],
 [
  "Tu racontes ta conversation d'hier",
  "Ayer ___ con Luis.",
  "hablé",
  "hablo",
  "hablaré",
  "L'indefinido hablé situe une action terminée.",
  "Hablo est présent ; hablaré est futur."
 ],
 [
  "Tu évoques un repas du vendredi précédent",
  "El viernes pasado ___ en casa.",
  "comí",
  "como",
  "comeré",
  "Le passé simple de comer à la première personne est comí.",
  "Como décrit le présent habituel."
 ],
 [
  "Tu expliques une résidence ancienne",
  "En 2020 ___ en Granada.",
  "viví",
  "vivo",
  "viviré",
  "Viví à la première personne décrit une période achevée.",
  "Vivo est le présent, viviré le futur."
 ],
 [
  "Tu racontes un déplacement d'hier",
  "Ayer ___ al mercado.",
  "fui",
  "voy",
  "iré",
  "Fui est le passé simple de ir à la première personne.",
  "Voy est le présent, iré le futur."
 ],
 [
  "Tu expliques un enchaînement",
  "Después ___ trabajar, salí a correr.",
  "de",
  "a",
  "en",
  "Después de + infinitif décrit une action antérieure.",
  "Antes de fonctionne aussi."
 ],
 [
  "Tu racontes ton enfance",
  "De pequeño ___ en el campo.",
  "vivía",
  "viví",
  "vivo",
  "Vivía évoque une situation habituelle dans le passé.",
  "Viví évoque davantage une période achevée."
 ],
 [
  "Tu racontes le temps pendant une marche",
  "Mientras caminábamos, ___ frío.",
  "hacía",
  "hace",
  "hará",
  "Hacía calor ou frío plante le décor passé.",
  "Caminábamos exprime une action en cours dans le passé."
 ],
 [
  "Tu présentes le début d'une séquence",
  "___ estudiamos y después descansamos.",
  "Primero",
  "Finalmente",
  "Nunca",
  "Primero annonce la première étape.",
  "Después ou luego introduisent la suite."
 ],
 [
  "Tu justifies un changement de programme",
  "No fui al parque ___ llovía.",
  "porque",
  "pero",
  "aunque",
  "Porque donne la cause d'une action.",
  "Pero marquerait une opposition."
 ],
 [
  "Tu opposes une envie et un obstacle",
  "Quise salir, ___ estaba enfermo.",
  "pero",
  "porque",
  "por eso",
  "Pero introduit un obstacle opposé à l'envie.",
  "Porque exprimerait directement une cause."
 ],
 [
  "Tu reprends le mot libro avec un pronom",
  "El libro es interesante. ___ leo cada noche.",
  "Lo",
  "La",
  "Le",
  "Lo remplace un objet direct masculin singulier.",
  "La remplace un objet féminin."
 ],
 [
  "Tu désignes le destinataire d'un rapport",
  "A mi jefe ___ envío el informe.",
  "le",
  "lo",
  "la",
  "Le remplace un complément indirect, le destinataire.",
  "Lo remplace un objet direct masculin."
 ],
 [
  "Tu demandes une réservation",
  "Quiero hacer ___ reserva.",
  "una",
  "un",
  "unos",
  "Reserva est féminin singulier : una reserva.",
  "Un vuelo serait masculin."
 ],
 [
  "Tu décris plusieurs vols retardés",
  "Los vuelos están ___.",
  "retrasados",
  "retrasado",
  "retrasadas",
  "Retrasados s'accorde avec vuelos, masculin pluriel.",
  "Un vuelo está retrasado au singulier."
 ],
 [
  "Tu dis que tu retrouves ton téléphone",
  "Yo ___ mi móvil bajo la mesa.",
  "encuentro",
  "encuentras",
  "encuentra",
  "Encontrar change o en ue avec yo : encuentro.",
  "Nosotros encontramos sans changement de radical."
 ],
 [
  "Tu formules une demande de façon polie",
  "¿___ indicarme la salida, por favor? (conditionnel)",
  "Podría",
  "Puedes",
  "Puedo",
  "Podría adoucit une demande polie.",
  "Puedo demande sa propre capacité, pas un service."
 ],
 [
  "Tu décris l'absence de réseau",
  "No ___ conexión aquí.",
  "hay",
  "está",
  "tiene",
  "No hay exprime une absence.",
  "Está permet de situer une chose connue."
 ],
 [
  "Tu précises que le musée est devant la gare",
  "El museo está ___ de la estación. (devant)",
  "delante",
  "detrás",
  "lejos",
  "Delante de signifie devant.",
  "Detrás de signifie derrière."
 ],
 [
  "Tu formules une condition réalisable",
  "Si mañana ___ tiempo, voy a caminar.",
  "tengo",
  "tendré",
  "tenga",
  "Une condition réelle avec si se construit au présent.",
  "On ne met pas le futur après si dans cette phrase."
 ],
 [
  "Tu exprimes ton opinion",
  "Yo ___ que tenemos razón.",
  "creo",
  "crees",
  "cree",
  "Creo est la première personne du présent de creer.",
  "No creo que peut appeler le subjonctif."
 ],
 [
  "Tu annonces vouloir voyager avec ton interlocuteur",
  "Quiero ir ___ (avec toi).",
  "contigo",
  "conmigo",
  "con él",
  "Contigo signifie avec toi.",
  "Conmigo signifie avec moi."
 ],
 [
  "Tu annonces un voyage prévu l'été prochain",
  "El próximo julio ___ a Barcelona.",
  "viajaré",
  "viajé",
  "viajaba",
  "Viajaré est le futur simple à la première personne.",
  "Viajé est un passé terminé."
 ],
 [
  "Tu exprimes poliment le souhait d'étudier",
  "Me ___ estudiar en Sevilla. (j'aimerais)",
  "gustaría",
  "gustó",
  "gusta",
  "Me gustaría + infinitif exprime un souhait poli.",
  "Me gusta exprime un goût actuel."
 ],
 [
  "Tu expliques la conséquence possible du beau temps",
  "Si mañana hace sol, ___ al parque.",
  "iré",
  "iba",
  "fui",
  "Le futur iré peut exprimer la conséquence d'une condition réelle.",
  "La proposition avec si reste au présent."
 ],
 [
  "Tu expliques pourquoi tu travailles",
  "Trabajo ___ ganar experiencia.",
  "para",
  "por",
  "sin",
  "Para + infinitif exprime la finalité du travail.",
  "Por exprime souvent une cause."
 ],
 [
  "Tu expliques ton niveau actuel d'espagnol",
  "Ahora ___ hablar un poco de español.",
  "puedo",
  "puedes",
  "puede",
  "Puedo est la première personne de poder.",
  "Tú puedes et él puede."
 ]
];
const normalize=s=>String(s||"").normalize("NFC").toLocaleLowerCase("es").trim();
function question(l){
 if(!l||!Number.isInteger(l.day)||l.day<1||l.day>rows.length)return null;
 const [scenario,cloze,correct,...rest]=rows[l.day-1];
 const [wrongA,wrongB,why,contrast]=rest;
 const completed=cloze.replace("___",correct);
 return {question:"Mise en situation : "+scenario+". Complète : "+cloze,
 options:[correct,wrongA,wrongB],answer:0,rule:l.rule,explanation:why,
 contrast,sourcePhrase:completed,example:completed,translation:scenario,
 lessonId:l.id,topic:l.title,dailyKind:"grammar",transfer:true,
 key:l.id+"|transfer-v1",concept:l.title};
}
function feedback(q,selected,ok){
 if(!q||!q.transfer)return "";
 const parts=[q.explanation||q.rule||"",q.contrast||""].filter(Boolean);
 if(!ok&&normalize(selected)!==normalize(q.options[q.answer]))parts.push("Compare le mot choisi (« "+selected+" ») à la réponse attendue dans cette situation.");
 return parts.join(" ");
}
function guide(l){
 const q=question(l);
 return q?{scenario:rows[l.day-1][0],sentence:q.sourcePhrase,why:q.explanation,contrast:q.contrast}:null;
}
globalThis.MarabouAdvanced=Object.freeze({question,guide,feedback,count:rows.length});
})();