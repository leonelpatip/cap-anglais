/* Leçons A1 complémentaires (programme densifié).
   Types : mcq, fill, order, listen, dict, read (texte court + QCM, la bonne réponse est o[0]). */
window.CA = window.CA || {};

CA.LESSONS.push(
  {
    id: "a1-possessives", level: "A1", skill: "grammar", minutes: 10,
    title: "Pronoms et possessifs",
    goal: "Dire « mon, ton, son… » et « le mien » sans confusion.",
    theory: [
      { h: "Sujets et compléments", p: "<b>I → me · you → you · he → him · she → her · it → it · we → us · they → them</b>.<br><i>I love <b>her</b>. Call <b>me</b>. Help <b>us</b>!</i>" },
      { h: "Adjectifs possessifs", p: "<b>my · your · his · her · its · our · their</b> : ils s'accordent avec le <b>possesseur</b>, jamais avec l'objet.<br><i>Paul and <b>his</b> sister</i> (son = à lui) · <i>Marie and <b>her</b> brother</i> (son = à elle)." },
      { h: "Pronoms possessifs et 's", p: "<b>mine · yours · his · hers · ours · theirs</b> remplacent le nom : <i>This bag is <b>mine</b>.</i><br>Pour une personne : <b>'s</b> → <i>Tom<b>'s</b> car</i> = la voiture de Tom." }
    ],
    trap: "En français, « sa voiture » ne dit pas si c'est à un homme ou à une femme. En anglais, si : <b>his car</b> (à lui), <b>her car</b> (à elle). Et pas d'article avant le possessif : « the my book » n'existe pas.",
    examples: [
      ["This is my brother and his wife.", "Voici mon frère et sa femme."],
      ["Is this pen yours or mine?", "Ce stylo est à toi ou à moi ?"],
      ["Julia's parents live in Rome.", "Les parents de Julia vivent à Rome."],
      ["Can you help us, please?", "Pouvez-vous nous aider, s'il vous plaît ?"]
    ],
    exercises: [
      { t: "mcq", q: "Marie lives with ___ brother.", o: ["her", "his", "its", "their"], e: "Le possesseur est Marie (une femme) → her." },
      { t: "mcq", q: "Paul loves ___ mother.", o: ["his", "her", "its", "him"], e: "Possesseur masculin → his." },
      { t: "fill", q: "This book isn't yours. It's ___. (à moi)", a: ["mine"], e: "Pronom possessif : mine." },
      { t: "mcq", q: "I can't see ___. Where are they?", o: ["them", "they", "their", "theirs"], e: "Complément pluriel → them." },
      { t: "fill", q: "The children are playing with ___ dog. (leur)", a: ["their"], e: "leur = their." },
      { t: "order", fr: "La voiture de Tom est rouge.", a: "Tom's car is red", e: "Possession avec une personne : Tom's car." },
      { t: "mcq", q: "Choisissez la phrase correcte :", o: ["She loves him.", "She loves he.", "Her loves him.", "She loves his."], e: "Sujet she, complément him." },
      { t: "listen", audio: "My sister and her husband live in Dublin.", q: "Qui vit à Dublin ?", o: ["Ma sœur et son mari", "Mon frère et sa femme", "Mes parents", "Ma sœur seule"], e: "her husband = son mari (à elle)." },
      { t: "fill", q: "Is this your phone? — No, it isn't ___. (à moi)", a: ["mine"], e: "it isn't mine." },
      { t: "dict", audio: "Call me tomorrow.", a: ["call me tomorrow"], e: "Call me = appelle-moi." },
      { t: "read", text: "Hello! I'm Anna. This is my family. My husband is Tom. His job is in a bank. Our children are Leo and Mia. Their dog is called Rex.", q: "Who works in a bank?", o: ["Tom", "Anna", "Leo", "Mia"], e: "His job is in a bank → Tom." },
      { t: "mcq", q: "« Ce sont nos clés » :", o: ["They are our keys.", "They are ours keys.", "They are us keys.", "They are the our keys."], e: "Devant un nom : our (pas ours)." }
    ]
  },
  {
    id: "a1-have", level: "A1", skill: "grammar", minutes: 8,
    title: "Have / has got : la possession",
    goal: "Parler de ce que vous avez : famille, objets, caractéristiques.",
    theory: [
      { h: "Have et has", p: "<i>I / you / we / they <b>have</b></i> · <i>he / she / it <b>has</b></i>.<br><i>I have a car. She has two sisters.</i>" },
      { h: "Négation et question", p: "Avec <b>do / does</b> : <i>I <b>don't have</b> a car. <b>Does</b> she <b>have</b> a dog?</i><br>En anglais britannique, on entend aussi <b>have got</b> : <i>I've got a car. Has she got a dog?</i>" },
      { h: "Expressions avec have", p: "<b>have breakfast / lunch / dinner</b> (prendre un repas), <b>have a shower</b>, <b>have a good time</b>, <b>have a headache</b>." }
    ],
    trap: "« J'ai 20 ans », « j'ai faim », « j'ai peur » se disent avec <b>be</b> : <i>I'm 20, I'm hungry, I'm afraid</i>. Et après does : <b>Does she have</b>…? (jamais « does she has »).",
    examples: [
      ["I have two brothers and a sister.", "J'ai deux frères et une sœur."],
      ["She doesn't have a car.", "Elle n'a pas de voiture."],
      ["Have you got a pen?", "Tu as un stylo ?"],
      ["We have breakfast at seven.", "Nous prenons le petit-déjeuner à sept heures."]
    ],
    exercises: [
      { t: "mcq", q: "My brother ___ a new bike.", o: ["has", "have", "is", "haves"], e: "He → has." },
      { t: "fill", q: "___ you have any children? (question)", a: ["do"], e: "Question avec have : Do you have...?" },
      { t: "mcq", q: "Corrigez : « Does she has a cat? »", o: ["Does she have a cat?", "Do she has a cat?", "Has she have a cat?", "Is she have a cat?"], e: "Après does : have." },
      { t: "fill", q: "They ___ a big house. (have, négatif)", a: ["don't have", "do not have", "haven't got", "have not got"], e: "They don't have / haven't got." },
      { t: "mcq", q: "« Je prends une douche » :", o: ["I have a shower.", "I take shower.", "I make a shower.", "I do a shower."], e: "have a shower." },
      { t: "order", fr: "Elle a les yeux bleus.", a: "She has blue eyes", e: "Caractéristique physique : have / has." },
      { t: "mcq", q: "« J'ai 30 ans » :", o: ["I'm 30.", "I have 30.", "I have 30 years.", "I've got 30 years."], e: "L'âge = be." },
      { t: "listen", audio: "I've got a headache. I need to go home.", q: "Quel est le problème ?", o: ["Mal à la tête", "Mal au ventre", "Il est fatigué", "Il a faim"], e: "headache = mal de tête." },
      { t: "dict", audio: "We have lunch at one o'clock.", a: ["we have lunch at one o'clock", "we have lunch at 1 o'clock"], e: "have lunch = déjeuner." },
      { t: "fill", q: "Has he got a job? — Yes, he ___.", a: ["has"], e: "Réponse courte : Yes, he has." },
      { t: "read", text: "Kofi is 12. He has a big family: he has two sisters and one brother. They don't have a car, but they have three bikes. Every Sunday, they have lunch with their grandmother.", q: "What does the family NOT have?", o: ["A car", "Bikes", "A grandmother", "Sisters"], e: "They don't have a car." },
      { t: "mcq", q: "« Amuse-toi bien ! » :", o: ["Have a good time!", "Make a good time!", "Do a good time!", "Take a good time!"], e: "Have a good time!" }
    ]
  },
  {
    id: "a1-can", level: "A1", skill: "grammar", minutes: 8,
    title: "Can : capacités et demandes",
    goal: "Dire ce que vous savez faire et demander poliment.",
    theory: [
      { h: "Une seule forme", p: "<b>can</b> est identique à toutes les personnes et se suit de la <b>base verbale</b> sans to : <i>I can swim. She can drive.</i>" },
      { h: "Négation et question", p: "<b>can't</b> (cannot) : <i>He can't cook.</i><br>Question par inversion : <i><b>Can</b> you help me?</i> — <i>Yes, I can. / No, I can't.</i>" },
      { h: "Demandes polies", p: "<i><b>Can I</b> have a coffee, please?</i> · <i><b>Could you</b> repeat, please?</i> (could = plus poli)." }
    ],
    trap: "Pas de « to » après can, et pas de -s : <b>She can speak</b> (pas « she cans to speak »). « Je sais nager » = <b>I can swim</b> (pas « I know swim »).",
    examples: [
      ["I can speak three languages.", "Je parle trois langues."],
      ["She can't come tonight.", "Elle ne peut pas venir ce soir."],
      ["Can I pay by card?", "Je peux payer par carte ?"],
      ["Could you speak more slowly, please?", "Pourriez-vous parler plus lentement, s'il vous plaît ?"]
    ],
    exercises: [
      { t: "mcq", q: "She ___ play the piano very well.", o: ["can", "cans", "can to", "is can"], e: "can + base verbale, sans -s." },
      { t: "mcq", q: "« Je sais nager » :", o: ["I can swim.", "I know swim.", "I can to swim.", "I know to swim."], e: "Capacité = can." },
      { t: "fill", q: "I'm sorry, I ___ come to your party. (ne peux pas)", a: ["can't", "cannot", "can not"], e: "can't = cannot." },
      { t: "order", fr: "Est-ce que je peux ouvrir la fenêtre ?", a: "Can I open the window", e: "Demande : Can I + verbe ?" },
      { t: "mcq", q: "Can you drive? — No, I ___.", o: ["can't", "don't", "am not", "not can"], e: "Réponse courte : No, I can't." },
      { t: "mcq", q: "La demande la plus polie :", o: ["Could you help me, please?", "Help me.", "You help me?", "Can help me?"], e: "Could you...? est très poli." },
      { t: "listen", audio: "Sorry, I can't hear you. Can you speak louder?", q: "Que demande la personne ?", o: ["De parler plus fort", "De parler moins vite", "De répéter le nom", "D'écrire le message"], e: "louder = plus fort." },
      { t: "fill", q: "___ I pay by card? (demande)", a: ["can", "could"], e: "Can I / Could I pay by card?" },
      { t: "dict", audio: "Can you help me, please?", a: ["can you help me please", "can you help me, please"], e: "Demande d'aide." },
      { t: "mcq", q: "Choisissez la phrase correcte :", o: ["My son can read.", "My son cans read.", "My son can reads.", "My son can to read."], e: "can + base verbale." },
      { t: "read", text: "Job offer: Hotel receptionist. You can speak English and French. You can work at weekends. You can't smoke in the hotel. Call 0161 400 2020.", q: "What is NOT allowed in the hotel?", o: ["Smoking", "Working at weekends", "Speaking French", "Calling the hotel"], e: "You can't smoke in the hotel." },
      { t: "order", fr: "Pourriez-vous répéter, s'il vous plaît ?", a: "Could you repeat please", e: "Could you + verbe, please ?" }
    ]
  },
  {
    id: "a1-wh", level: "A1", skill: "grammar", minutes: 10,
    title: "Poser des questions (Wh-)",
    goal: "Demander qui, quoi, où, quand, pourquoi et combien.",
    theory: [
      { h: "Les mots interrogatifs", p: "<b>What</b> (quoi) · <b>Who</b> (qui) · <b>Where</b> (où) · <b>When</b> (quand) · <b>Why</b> (pourquoi) · <b>How</b> (comment) · <b>Which</b> (lequel) · <b>Whose</b> (à qui)." },
      { h: "L'ordre de la question", p: "<b>Mot interrogatif + auxiliaire + sujet + verbe</b> : <i>Where <b>do</b> you live? What <b>does</b> she do? Why <b>are</b> you late?</i>" },
      { h: "How + adjectif", p: "<i><b>How old</b> are you? <b>How much</b> is it? <b>How many</b> brothers have you got? <b>How often</b> do you go? <b>How long</b> is the film?</i>" }
    ],
    trap: "On n'oublie pas l'auxiliaire : <b>Where do you work?</b> (pas « Where you work? »). Et <b>How much</b> pour l'indénombrable / les prix, <b>How many</b> pour ce qui se compte.",
    examples: [
      ["Where do you live?", "Où habites-tu ?"],
      ["What does your sister do?", "Que fait ta sœur (comme métier) ?"],
      ["How many children have they got?", "Combien d'enfants ont-ils ?"],
      ["Why are you so tired?", "Pourquoi es-tu si fatigué ?"]
    ],
    exercises: [
      { t: "mcq", q: "___ do you live? — In Dakar.", o: ["Where", "When", "Who", "What"], e: "Réponse = un lieu → Where." },
      { t: "mcq", q: "___ is your birthday? — In May.", o: ["When", "Where", "Who", "How"], e: "Réponse = un moment → When." },
      { t: "fill", q: "How ___ is this bag? — 20 euros.", a: ["much"], e: "Prix → How much." },
      { t: "fill", q: "How ___ sisters have you got? — Two.", a: ["many"], e: "Dénombrable → How many." },
      { t: "mcq", q: "Choisissez la question correcte :", o: ["What does he do?", "What he does?", "What do he does?", "What does he does?"], e: "Wh- + does + sujet + base verbale." },
      { t: "order", fr: "Pourquoi apprends-tu l'anglais ?", a: "Why are you learning English", e: "Why + are + you + -ing." },
      { t: "mcq", q: "___ is that man? — He's my teacher.", o: ["Who", "What", "Whose", "Which"], e: "Une personne → Who." },
      { t: "fill", q: "How ___ are you? — I'm 25.", a: ["old"], e: "L'âge : How old." },
      { t: "listen", audio: "How often do you go to the gym? — Twice a week.", q: "À quelle fréquence va-t-il à la salle ?", o: ["Deux fois par semaine", "Tous les jours", "Une fois par mois", "Jamais"], e: "Twice a week = deux fois par semaine." },
      { t: "dict", audio: "What time is it?", a: ["what time is it"], e: "Quelle heure est-il ?" },
      { t: "mcq", q: "___ car is this? — It's Peter's.", o: ["Whose", "Who", "Who's", "Which"], e: "À qui → Whose." },
      { t: "read", text: "Lost cat! Name: Mimi. Colour: black and white. Age: 3. Lost on Monday near Green Street. Please call Sam on 07 55 21 30.", q: "When did Sam lose the cat?", o: ["On Monday", "On Green Street", "Three days ago", "At night"], e: "Lost on Monday." }
    ]
  },
  {
    id: "a1-prepositions", level: "A1", skill: "grammar", minutes: 10,
    title: "In, on, at : lieu et temps",
    goal: "Situer dans l'espace et dans le temps avec la bonne préposition.",
    theory: [
      { h: "Le temps", p: "<b>at</b> + heure / moment précis : <i>at 6 o'clock, at night, at the weekend</i>.<br><b>on</b> + jour / date : <i>on Monday, on 3 May, on my birthday</i>.<br><b>in</b> + mois / saison / année / partie de la journée : <i>in June, in 2025, in the morning</i>." },
      { h: "Le lieu", p: "<b>in</b> = à l'intérieur : <i>in the box, in Paris, in the kitchen</i>.<br><b>on</b> = sur une surface : <i>on the table, on the wall, on the 2nd floor</i>.<br><b>at</b> = à un point / une adresse : <i>at the bus stop, at home, at work, at school</i>." },
      { h: "Autres positions", p: "<b>under</b> (sous) · <b>next to</b> (à côté de) · <b>between</b> (entre) · <b>behind</b> (derrière) · <b>in front of</b> (devant) · <b>opposite</b> (en face de)." }
    ],
    trap: "« Le lundi » = <b>on Monday</b> (pas « the Monday »), « le matin » = <b>in the morning</b> mais « la nuit » = <b>at night</b>. « À Londres » = <b>in London</b> (ville = in).",
    examples: [
      ["The meeting is at ten on Tuesday.", "La réunion est à dix heures mardi."],
      ["I was born in 1995.", "Je suis né en 1995."],
      ["Your keys are on the table, next to the phone.", "Tes clés sont sur la table, à côté du téléphone."],
      ["She's at work in the afternoon.", "Elle est au travail l'après-midi."]
    ],
    exercises: [
      { t: "mcq", q: "The film starts ___ 8 pm.", o: ["at", "on", "in", "to"], e: "Heure précise → at." },
      { t: "mcq", q: "I go to church ___ Sundays.", o: ["on", "in", "at", "the"], e: "Jour → on." },
      { t: "fill", q: "My birthday is ___ July.", a: ["in"], e: "Mois → in." },
      { t: "mcq", q: "« Je suis à la maison » :", o: ["I'm at home.", "I'm in home.", "I'm on home.", "I'm at the home."], e: "at home (sans article)." },
      { t: "fill", q: "The picture is ___ the wall.", a: ["on"], e: "Surface → on." },
      { t: "mcq", q: "I can't sleep ___ night.", o: ["at", "in", "on", "the"], e: "at night (exception)." },
      { t: "order", fr: "Le chat est sous la table.", a: "The cat is under the table", e: "under = sous." },
      { t: "listen", audio: "The bank is opposite the station, next to the post office.", q: "Où est la banque ?", o: ["En face de la gare", "Derrière la gare", "Dans la gare", "Loin de la poste"], e: "opposite = en face de." },
      { t: "fill", q: "We live ___ Lagos. (ville)", a: ["in"], e: "Ville → in." },
      { t: "dict", audio: "See you on Friday.", a: ["see you on friday"], e: "À vendredi !" },
      { t: "read", text: "Welcome to our school! The classrooms are on the first floor. The library is next to the stairs. Lunch is at 12:30 in the canteen. There is no school on Saturdays.", q: "Where is the library?", o: ["Next to the stairs", "In the canteen", "On the second floor", "Opposite the school"], e: "The library is next to the stairs." },
      { t: "mcq", q: "« Entre la banque et le café » :", o: ["between the bank and the café", "among the bank and the café", "in the bank and the café", "next the bank and the café"], e: "between = entre (deux éléments)." }
    ]
  },
  {
    id: "a1-everyday", level: "A1", skill: "vocab", minutes: 10,
    title: "Heure, prix et situations du quotidien",
    goal: "Dire l'heure, comprendre un prix, commander et vous orienter.",
    theory: [
      { h: "Dire l'heure", p: "<i>It's seven o'clock</i> (7:00) · <i>half past seven</i> (7:30) · <i>quarter past seven</i> (7:15) · <i>quarter to eight</i> (7:45) · <i>ten past seven</i> (7:10). On peut aussi dire simplement <i>seven thirty</i>." },
      { h: "Prix et nombres", p: "<i>£4.50</i> = <b>four pounds fifty</b> · <i>$12</i> = <b>twelve dollars</b>. Attention aux sons proches : <b>thirteen</b> (13) / <b>thirty</b> (30), <b>fifteen</b> / <b>fifty</b>." },
      { h: "Phrases utiles", p: "<i>I'd like a coffee, please.</i> · <i>How much is it?</i> · <i>Excuse me, where is the station?</i> · <i>Go straight on, then turn left.</i>" }
    ],
    trap: "Pour 13 / 30, l'accent fait la différence : thir<b>TEEN</b> (accent à la fin) contre <b>THIR</b>ty (accent au début). Écoutez bien la fin du mot.",
    examples: [
      ["It's quarter past nine.", "Il est neuf heures et quart."],
      ["That's fourteen pounds, please.", "Ça fait quatorze livres, s'il vous plaît."],
      ["I'd like a table for two, please.", "Je voudrais une table pour deux, s'il vous plaît."],
      ["Turn right and the station is on your left.", "Tournez à droite et la gare est sur votre gauche."]
    ],
    exercises: [
      { t: "mcq", q: "7:30 se dit :", o: ["half past seven", "half to seven", "seven and half", "thirty to seven"], e: "half past = et demie." },
      { t: "mcq", q: "8:45 se dit :", o: ["quarter to nine", "quarter past eight", "quarter to eight", "nine less quarter"], e: "Un quart avant neuf → quarter to nine." },
      { t: "listen", audio: "That's thirteen euros, please.", q: "Combien faut-il payer ?", o: ["13 €", "30 €", "3 €", "33 €"], e: "thirTEEN = 13." },
      { t: "listen", audio: "The train leaves at fifty past six.", q: "À quelle heure part le train ?", o: ["6 h 50", "6 h 15", "5 h 50", "6 h 05"], e: "fifty past six = 6 h 50." },
      { t: "mcq", q: "Au café, vous dites :", o: ["I'd like a tea, please.", "I want tea.", "Give tea.", "I like a tea, please."], e: "I'd like = je voudrais (poli)." },
      { t: "fill", q: "Go straight ___, then turn left. (tout droit)", a: ["on", "ahead"], e: "Go straight on / ahead." },
      { t: "order", fr: "Excusez-moi, où est la gare ?", a: "Excuse me where is the station", e: "Excuse me, where is...?" },
      { t: "dict", audio: "How much is it?", a: ["how much is it"], e: "C'est combien ?" },
      { t: "mcq", q: "« L'addition, s'il vous plaît » :", o: ["Can I have the bill, please?", "Can I have the addition, please?", "Give me the note.", "The account, please."], e: "the bill (UK) / the check (US)." },
      { t: "read", text: "City Bus 22. Monday to Friday: every 15 minutes from 6:00 to 23:00. Saturday and Sunday: every 30 minutes from 8:00 to 22:00. Single ticket: £2.20.", q: "How often does the bus run on Sunday?", o: ["Every 30 minutes", "Every 15 minutes", "Every hour", "It doesn't run on Sunday"], e: "Saturday and Sunday: every 30 minutes." },
      { t: "listen", audio: "Turn left at the bank and the museum is on your right.", q: "Où est le musée ?", o: ["Sur la droite, après la banque", "Sur la gauche", "Dans la banque", "Tout droit"], e: "on your right = sur votre droite." },
      { t: "fill", q: "It's 10:15. It's quarter ___ ten.", a: ["past"], e: "quarter past ten." }
    ]
  }
);

Object.assign(CA.LESSON_ICONS, {
  "a1-possessives": "👪", "a1-have": "🎒", "a1-can": "💪", "a1-wh": "❓", "a1-prepositions": "📍", "a1-everyday": "🕒"
});
