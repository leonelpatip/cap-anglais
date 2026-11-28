/* Leçons A2 complémentaires (programme densifié). */
window.CA = window.CA || {};

CA.LESSONS.push(
  {
    id: "a2-past-questions", level: "A2", skill: "grammar", minutes: 10,
    title: "Prétérit : négation, questions et irréguliers",
    goal: "Poser des questions sur le passé et utiliser les verbes irréguliers clés.",
    theory: [
      { h: "Did pour la négation et la question", p: "<i>I <b>didn't go</b> out. <b>Did</b> you <b>see</b> the match? Where <b>did</b> she <b>go</b>?</i><br>Après did / didn't, le verbe revient à la <b>base</b>." },
      { h: "Les irréguliers à connaître", p: "<b>go → went · see → saw · buy → bought · take → took · make → made · come → came · eat → ate · drink → drank · write → wrote · get → got · leave → left · meet → met · think → thought · speak → spoke</b>." },
      { h: "Was / were", p: "Pour be : <i>I / he / she / it <b>was</b> · we / you / they <b>were</b></i>. Question : <i><b>Were</b> you at home?</i> — sans did." }
    ],
    trap: "Le passé n'est marqué qu'une fois : <b>Did you see…?</b> (pas « Did you saw…? »), <b>She didn't buy</b> (pas « didn't bought »). Et pas de did avec be : <b>Was it good?</b>",
    examples: [
      ["Did you watch the match last night?", "Tu as regardé le match hier soir ?"],
      ["We didn't go out because it was cold.", "Nous ne sommes pas sortis parce qu'il faisait froid."],
      ["Where did you buy that jacket?", "Où as-tu acheté cette veste ?"],
      ["I met her in 2019.", "Je l'ai rencontrée en 2019."]
    ],
    exercises: [
      { t: "mcq", q: "___ you call your mother yesterday?", o: ["Did", "Do", "Were", "Was"], e: "Question au prétérit → Did." },
      { t: "mcq", q: "Corrigez : « She didn't went to work. »", o: ["She didn't go to work.", "She don't went to work.", "She didn't goes to work.", "She not went to work."], e: "didn't + base verbale." },
      { t: "fill", q: "I ___ a great film last weekend. (see)", a: ["saw"], e: "see → saw." },
      { t: "fill", q: "They ___ a new car in May. (buy)", a: ["bought"], e: "buy → bought." },
      { t: "mcq", q: "___ the hotel nice? — Yes, it was lovely.", o: ["Was", "Did", "Were", "Is"], e: "be au passé : Was it...?" },
      { t: "order", fr: "Qu'as-tu mangé au déjeuner ?", a: "What did you eat for lunch", e: "Wh- + did + sujet + base." },
      { t: "fill", q: "We ___ at home last night. (be)", a: ["were"], e: "we → were." },
      { t: "mcq", q: "Le prétérit de « think » :", o: ["thought", "thinked", "thank", "taught"], e: "think → thought (taught = teach)." },
      { t: "listen", audio: "I didn't take the bus. I walked to work because it was sunny.", q: "Comment est-il allé au travail ?", o: ["À pied", "En bus", "En voiture", "À vélo"], e: "I walked = j'ai marché." },
      { t: "dict", audio: "Where did you go on holiday?", a: ["where did you go on holiday"], e: "Où es-tu parti en vacances ?" },
      { t: "read", text: "Last Saturday, Amina went to the market with her brother. They bought fruit and vegetables, but they didn't find any fish. In the afternoon, they made a big salad and ate it in the garden.", q: "What didn't they find?", o: ["Fish", "Fruit", "Vegetables", "A garden"], e: "they didn't find any fish." },
      { t: "fill", q: "She ___ me a long letter. (write)", a: ["wrote"], e: "write → wrote." }
    ]
  },
  {
    id: "a2-quantities", level: "A2", skill: "grammar", minutes: 10,
    title: "Some, any, much, many, a lot of",
    goal: "Parler de quantités : courses, cuisine, quotidien.",
    theory: [
      { h: "Some et any", p: "<b>some</b> dans les phrases affirmatives et les offres : <i>I've got some bread. Would you like some tea?</i><br><b>any</b> dans les négations et les questions : <i>There isn't any milk. Have you got any questions?</i>" },
      { h: "Much et many", p: "<b>many</b> + pluriel dénombrable : <i>many friends</i>. <b>much</b> + indénombrable : <i>much time, much money</i>.<br>Surtout dans les négations et questions : <i>I haven't got much time.</i>" },
      { h: "A lot of, a few, a little", p: "<b>a lot of</b> fonctionne avec tout : <i>a lot of people / a lot of water</i>.<br><b>a few</b> (quelques) + dénombrable · <b>a little</b> (un peu) + indénombrable." }
    ],
    trap: "Beaucoup de mots dénombrables en français sont <b>indénombrables</b> en anglais : <i>information, advice, news, furniture, luggage, bread</i>. On dit <b>some advice</b>, jamais « an advice » ni « advices ».",
    examples: [
      ["There isn't any sugar left.", "Il ne reste plus de sucre."],
      ["How many people came to the party?", "Combien de personnes sont venues à la fête ?"],
      ["I only have a little money.", "Je n'ai qu'un peu d'argent."],
      ["Can I give you some advice?", "Je peux te donner un conseil ?"]
    ],
    exercises: [
      { t: "mcq", q: "Are there ___ eggs in the fridge?", o: ["any", "some", "much", "a little"], e: "Question → any." },
      { t: "mcq", q: "I haven't got ___ time today.", o: ["much", "many", "a few", "some"], e: "time est indénombrable → much." },
      { t: "fill", q: "How ___ brothers and sisters have you got?", a: ["many"], e: "Dénombrable → many." },
      { t: "mcq", q: "Would you like ___ coffee?", o: ["some", "any", "many", "a few"], e: "Offre → some." },
      { t: "mcq", q: "Choisissez la phrase correcte :", o: ["She gave me some useful advice.", "She gave me an useful advice.", "She gave me some useful advices.", "She gave me many advices."], e: "advice est indénombrable." },
      { t: "fill", q: "There are only ___ apples left. (quelques)", a: ["a few"], e: "Dénombrable : a few." },
      { t: "order", fr: "Il y a beaucoup de monde ici.", a: "There are a lot of people here", e: "a lot of + pluriel." },
      { t: "mcq", q: "Add ___ salt, not too much.", o: ["a little", "a few", "many", "any"], e: "Indénombrable, petite quantité → a little." },
      { t: "listen", audio: "We don't need any bread, but we need some milk and a few oranges.", q: "De quoi n'ont-ils PAS besoin ?", o: ["De pain", "De lait", "D'oranges", "De rien"], e: "We don't need any bread." },
      { t: "dict", audio: "How much does it cost?", a: ["how much does it cost"], e: "Combien ça coûte ?" },
      { t: "read", text: "Shopping list for the weekend: some rice, a few tomatoes, a little cheese, six eggs. We have a lot of pasta, so we don't need any. Don't forget the bread!", q: "Why don't they need pasta?", o: ["They already have a lot.", "They don't like it.", "The shop has none.", "It's too expensive."], e: "We have a lot of pasta." },
      { t: "fill", q: "Is there ___ news about the job? (question)", a: ["any"], e: "news est indénombrable ; question → any." }
    ]
  },
  {
    id: "a2-obligation", level: "A2", skill: "grammar", minutes: 10,
    title: "Must, have to, should",
    goal: "Exprimer l'obligation, l'interdiction et le conseil.",
    theory: [
      { h: "Have to et must", p: "<b>have to</b> = obligation extérieure (règle, travail) : <i>I have to wear a uniform.</i><br><b>must</b> = obligation forte, souvent personnelle ou écrite : <i>I must call my mum. Passengers must show their tickets.</i>" },
      { h: "Mustn't ≠ don't have to", p: "<b>mustn't</b> = interdiction : <i>You mustn't smoke here.</i><br><b>don't have to</b> = pas nécessaire : <i>You don't have to come</i> (tu n'es pas obligé)." },
      { h: "Should : le conseil", p: "<i>You <b>should</b> see a doctor. You <b>shouldn't</b> work so late.</i> Au passé, l'obligation se dit <b>had to</b> : <i>I had to wait.</i>" }
    ],
    trap: "« Tu ne dois pas » est ambigu en français. En anglais : interdit → <b>mustn't</b> ; pas obligé → <b>don't have to</b>. Confondre les deux change complètement le sens.",
    examples: [
      ["I have to get up at six for work.", "Je dois me lever à six heures pour le travail."],
      ["You mustn't touch that, it's hot.", "Il ne faut pas toucher ça, c'est chaud."],
      ["You don't have to pay, it's free.", "Tu n'as pas besoin de payer, c'est gratuit."],
      ["You should drink more water.", "Tu devrais boire plus d'eau."]
    ],
    exercises: [
      { t: "mcq", q: "It's free. You ___ pay.", o: ["don't have to", "mustn't", "must", "should"], e: "Pas nécessaire → don't have to." },
      { t: "mcq", q: "You ___ use your phone during the exam. It's forbidden.", o: ["mustn't", "don't have to", "should", "have to"], e: "Interdiction → mustn't." },
      { t: "fill", q: "You look tired. You ___ go to bed. (conseil)", a: ["should"], e: "Conseil → should." },
      { t: "fill", q: "Yesterday I ___ work until 9 pm. (have to, passé)", a: ["had to"], e: "Obligation passée → had to." },
      { t: "mcq", q: "She ___ wear a uniform at work.", o: ["has to", "have to", "must to", "has"], e: "She → has to." },
      { t: "order", fr: "Tu devrais apprendre ce verbe.", a: "You should learn this verb", e: "should + base verbale." },
      { t: "mcq", q: "Does he ___ work on Saturdays?", o: ["have to", "has to", "must", "had to"], e: "Après does : have to." },
      { t: "listen", audio: "You don't have to bring food, but you must bring your ID card.", q: "Qu'est-ce qui est obligatoire ?", o: ["La carte d'identité", "La nourriture", "Les deux", "Rien"], e: "you must bring your ID card." },
      { t: "dict", audio: "You should see a doctor.", a: ["you should see a doctor"], e: "Tu devrais voir un médecin." },
      { t: "read", text: "Swimming pool rules: You must have a shower before swimming. You mustn't run near the pool. Children under 8 have to swim with an adult. You don't have to wear a swimming cap.", q: "Which statement is true?", o: ["A swimming cap is not necessary.", "Running is allowed.", "Children can swim alone.", "A shower is optional."], e: "You don't have to wear a swimming cap." },
      { t: "mcq", q: "« Je n'ai pas eu besoin d'attendre » :", o: ["I didn't have to wait.", "I mustn't wait.", "I didn't must wait.", "I hadn't to wait."], e: "didn't have to = pas eu besoin." },
      { t: "fill", q: "You ___ shout. I can hear you! (pas nécessaire)", a: ["don't have to", "do not have to", "needn't"], e: "Pas nécessaire → don't have to." }
    ]
  },
  {
    id: "a2-past-continuous", level: "A2", skill: "grammar", minutes: 10,
    title: "Le prétérit continu (was / were + -ing)",
    goal: "Raconter une histoire : décor en cours et événement soudain.",
    theory: [
      { h: "Formation", p: "<b>was / were + verbe-ing</b> : <i>I <b>was reading</b>. They <b>were watching</b> TV.</i>" },
      { h: "Action en cours + interruption", p: "Le continu pose le décor, le prétérit simple marque l'événement : <i>I <b>was cooking</b> when the phone <b>rang</b>.</i><br><b>while</b> + continu : <i><b>While</b> she was driving, it started to rain.</i>" },
      { h: "Équivalent français", p: "Le prétérit continu correspond souvent à l'<b>imparfait</b> d'une action en cours (« j'étais en train de… »)." }
    ],
    trap: "Tout imparfait français ne devient pas un continu : une <b>habitude</b> passée se dit avec le prétérit simple ou used to (<i>When I was a child, I <b>played</b> football</i>), pas « I was playing every Sunday ».",
    examples: [
      ["I was having dinner when you called.", "Je dînais quand tu as appelé."],
      ["What were you doing at 8 o'clock?", "Que faisais-tu à 8 heures ?"],
      ["While we were walking, it started to snow.", "Pendant que nous marchions, il a commencé à neiger."],
      ["She wasn't listening to the teacher.", "Elle n'écoutait pas le professeur."]
    ],
    exercises: [
      { t: "mcq", q: "I ___ a shower when the doorbell rang.", o: ["was having", "had", "am having", "were having"], e: "Action en cours interrompue → was having." },
      { t: "mcq", q: "While they ___ football, it started to rain.", o: ["were playing", "played", "was playing", "are playing"], e: "they → were + -ing." },
      { t: "fill", q: "What ___ you doing at 10 pm last night?", a: ["were"], e: "you → were." },
      { t: "fill", q: "She ___ sleeping, so I didn't call her. (elle dormait)", a: ["was"], e: "She was sleeping." },
      { t: "mcq", q: "When I arrived, they ___ dinner.", o: ["were having", "have", "had have", "was having"], e: "Décor en cours → were having." },
      { t: "order", fr: "Il regardait la télé quand je suis arrivé.", a: "He was watching TV when I arrived", e: "continu + when + prétérit." },
      { t: "mcq", q: "Quand j'étais enfant, j'allais à l'école à pied (habitude) :", o: ["When I was a child, I walked to school.", "When I was a child, I was walking to school.", "When I was being a child, I walked to school.", "When I am a child, I walk to school."], e: "Habitude passée → prétérit simple." },
      { t: "listen", audio: "I was driving to work when I saw the accident.", q: "Que faisait-il ?", o: ["Il conduisait", "Il marchait", "Il travaillait", "Il dormait"], e: "I was driving = je conduisais." },
      { t: "dict", audio: "It was raining all day.", a: ["it was raining all day"], e: "Il a plu toute la journée." },
      { t: "read", text: "It was a quiet evening. Grandma was reading in her chair and the children were drawing at the table. Suddenly, all the lights went off. Everyone screamed, and then they laughed.", q: "What happened suddenly?", o: ["The lights went off.", "Grandma fell asleep.", "The children started drawing.", "Someone knocked at the door."], e: "Suddenly, all the lights went off." },
      { t: "fill", q: "I hurt my hand while I ___ cooking.", a: ["was"], e: "while + continu : while I was cooking." },
      { t: "mcq", q: "Choisissez la phrase correcte :", o: ["They weren't listening.", "They wasn't listening.", "They didn't listening.", "They weren't listen."], e: "they → weren't + -ing." }
    ]
  },
  {
    id: "a2-adverbs", level: "A2", skill: "grammar", minutes: 8,
    title: "Adverbes et adjectifs",
    goal: "Décrire comment on fait les choses : vite, bien, prudemment.",
    theory: [
      { h: "Former l'adverbe", p: "Adjectif + <b>-ly</b> : <i>slow → slowly, careful → carefully, quiet → quietly</i>.<br>-y devient -ily : <i>easy → easily, happy → happily</i>." },
      { h: "Les irréguliers", p: "<b>good → well · fast → fast · hard → hard · late → late · early → early</b>.<br>Attention : <i>hardly</i> = à peine, <i>lately</i> = récemment." },
      { h: "Adjectif ou adverbe ?", p: "L'adjectif décrit une chose : <i>a <b>careful</b> driver</i>. L'adverbe décrit l'action : <i>he drives <b>carefully</b></i>.<br>Après <b>be, look, feel, sound, taste</b> → adjectif : <i>You look <b>tired</b>. It smells <b>good</b>.</i>" }
    ],
    trap: "« Il parle bien anglais » = <b>He speaks English well</b> : l'adverbe ne se place pas entre le verbe et son complément (pas « speaks well English »).",
    examples: [
      ["She speaks English very well.", "Elle parle très bien anglais."],
      ["Please drive carefully.", "Conduis prudemment, s'il te plaît."],
      ["He works hard every day.", "Il travaille dur tous les jours."],
      ["This soup tastes delicious.", "Cette soupe est délicieuse."]
    ],
    exercises: [
      { t: "mcq", q: "He plays the guitar very ___.", o: ["well", "good", "goodly", "nice"], e: "good → well (adverbe)." },
      { t: "fill", q: "Please speak ___. The baby is sleeping. (quiet)", a: ["quietly"], e: "quiet → quietly." },
      { t: "mcq", q: "She is a ___ driver.", o: ["careful", "carefully", "care", "carefuly"], e: "Décrit le nom driver → adjectif." },
      { t: "mcq", q: "You look ___ today!", o: ["happy", "happily", "happiness", "happyly"], e: "Après look → adjectif." },
      { t: "fill", q: "I passed the test ___. (easy)", a: ["easily"], e: "easy → easily." },
      { t: "order", fr: "Elle parle très bien anglais.", a: "She speaks English very well", e: "verbe + complément + adverbe." },
      { t: "mcq", q: "He works ___. He never stops.", o: ["hard", "hardly", "hardy", "harder"], e: "hard est déjà un adverbe ; hardly = à peine." },
      { t: "listen", audio: "Can you speak more slowly? I don't understand.", q: "Que demande la personne ?", o: ["De parler plus lentement", "De parler plus fort", "D'écrire", "De répéter en français"], e: "more slowly = plus lentement." },
      { t: "dict", audio: "She runs very fast.", a: ["she runs very fast"], e: "fast reste fast." },
      { t: "read", text: "Our new colleague, Daniel, is very quiet. He works quickly and carefully, and he is always polite. He arrives early, but on Fridays he leaves late because he has a lot of meetings.", q: "How does Daniel work?", o: ["Quickly and carefully", "Slowly and badly", "Loudly", "Only on Fridays"], e: "He works quickly and carefully." },
      { t: "mcq", q: "I can ___ hear you. Speak up! (à peine)", o: ["hardly", "hard", "harder", "hardy"], e: "hardly = à peine." },
      { t: "fill", q: "This cake smells ___! (bon)", a: ["good", "great", "nice", "delicious"], e: "smell + adjectif : good." }
    ]
  },
  {
    id: "a2-verb-patterns", level: "A2", skill: "grammar", minutes: 10,
    title: "Like doing, want to do, would like",
    goal: "Exprimer goûts, envies et projets avec la bonne construction.",
    theory: [
      { h: "Goûts : verbe + -ing", p: "<b>like / love / enjoy / hate / don't mind + -ing</b> : <i>I enjoy cooking. She hates waiting.</i>" },
      { h: "Envies et projets : verbe + to", p: "<b>want / need / decide / hope / plan / learn + to + verbe</b> : <i>I want to travel. We decided to stay.</i>" },
      { h: "Would like", p: "<b>would like + to</b> = je voudrais (poli) : <i>I'd like to book a room.</i><br>Comparez : <i>I like swimming</i> (en général) / <i>I'd like to swim</i> (maintenant)." }
    ],
    trap: "<b>enjoy</b> se construit toujours avec -ing : <i>I enjoy dancing</i> (jamais « enjoy to dance »). Et <b>want</b> ne prend jamais « that » : <i>I want you to come</i> (pas « I want that you come »).",
    examples: [
      ["I really enjoy learning English.", "J'aime vraiment apprendre l'anglais."],
      ["We want to visit Ghana next year.", "Nous voulons visiter le Ghana l'année prochaine."],
      ["Would you like to come with us?", "Tu veux venir avec nous ?"],
      ["She doesn't mind working at weekends.", "Ça ne la dérange pas de travailler le week-end."]
    ],
    exercises: [
      { t: "mcq", q: "I enjoy ___ in the sea.", o: ["swimming", "to swim", "swim", "swam"], e: "enjoy + -ing." },
      { t: "mcq", q: "They decided ___ a new car.", o: ["to buy", "buying", "buy", "bought"], e: "decide + to." },
      { t: "fill", q: "I'd like ___ a table for four. (book)", a: ["to book"], e: "would like + to." },
      { t: "mcq", q: "« Je veux que tu viennes » :", o: ["I want you to come.", "I want that you come.", "I want you come.", "I want you coming."], e: "want + personne + to." },
      { t: "fill", q: "She hates ___ up early. (get)", a: ["getting"], e: "hate + -ing." },
      { t: "order", fr: "J'espère te revoir bientôt.", a: "I hope to see you again soon", e: "hope + to." },
      { t: "mcq", q: "Do you mind ___ the window?", o: ["opening", "to open", "open", "opened"], e: "mind + -ing." },
      { t: "listen", audio: "I'd like to order a pizza, but I don't want to wait an hour.", q: "Que veut-il éviter ?", o: ["Attendre une heure", "Commander une pizza", "Payer", "Sortir"], e: "I don't want to wait an hour." },
      { t: "dict", audio: "I love reading in bed.", a: ["i love reading in bed"], e: "love + -ing." },
      { t: "read", text: "Hi Leila, I'm planning to have a small party on Saturday. I'd like to invite your brother too. Do you enjoy dancing? We are going to have music in the garden. Hope to see you there! Karim", q: "What does Karim want to do?", o: ["Invite Leila's brother", "Go dancing in a club", "Cancel the party", "Visit Leila's garden"], e: "I'd like to invite your brother too." },
      { t: "mcq", q: "My son is learning ___ the guitar.", o: ["to play", "playing", "play", "played"], e: "learn + to." },
      { t: "fill", q: "We need ___ more milk. (buy)", a: ["to buy"], e: "need + to." }
    ]
  }
);

Object.assign(CA.LESSON_ICONS, {
  "a2-past-questions": "⏪", "a2-quantities": "🧺", "a2-obligation": "⚠️", "a2-past-continuous": "🎬", "a2-adverbs": "🏃", "a2-verb-patterns": "❤️"
});
