/* Leçons B2 complémentaires (programme densifié). */
window.CA = window.CA || {};

CA.LESSONS.push(
  {
    id: "b2-third-conditional", level: "B2", skill: "grammar", minutes: 12,
    title: "Le conditionnel passé (3e conditionnel)",
    goal: "Imaginer un passé différent et exprimer des regrets.",
    theory: [
      { h: "Formation", p: "<b>If + past perfect, would have + participe passé</b> : <i>If I <b>had known</b>, I <b>would have come</b>.</i> (Si j'avais su, je serais venu.)" },
      { h: "Variantes", p: "<b>could have</b> (aurait pu) · <b>might have</b> (aurait peut-être) : <i>If we had left earlier, we <b>might have caught</b> the train.</i>" },
      { h: "Contractions à l'oral", p: "<i>If I'd known, I'd have come.</i> Le premier <b>'d = had</b>, le second <b>'d = would</b>. À l'oral, <i>would have</i> se prononce souvent « would've »." }
    ],
    trap: "Jamais de <b>would</b> dans la partie « if » : <i>If I <b>had</b> studied</i> (pas « If I would have studied »). C'est le calque du français « si j'aurais » — fautif dans les deux langues !",
    examples: [
      ["If I had known, I would have helped you.", "Si j'avais su, je t'aurais aidé."],
      ["We would have won if he hadn't got injured.", "Nous aurions gagné s'il ne s'était pas blessé."],
      ["If you'd asked me, I could have lent you some money.", "Si tu me l'avais demandé, j'aurais pu te prêter de l'argent."],
      ["She might have passed if she had revised more.", "Elle aurait peut-être réussi si elle avait plus révisé."]
    ],
    exercises: [
      { t: "mcq", q: "If I ___ the answer, I would have told you.", o: ["had known", "would have known", "knew", "have known"], e: "Partie if : past perfect." },
      { t: "mcq", q: "If she had taken a taxi, she ___ late.", o: ["wouldn't have been", "wouldn't be", "hadn't been", "won't be"], e: "would (not) have + participe." },
      { t: "fill", q: "If we ___ left earlier, we wouldn't have missed the plane.", a: ["had"], e: "If + had + participe." },
      { t: "fill", q: "I would ___ called you if I'd had your number.", a: ["have"], e: "would have called." },
      { t: "mcq", q: "Corrigez : « If I would have seen him, I would have said hello. »", o: ["If I had seen him, I would have said hello.", "If I saw him, I would have said hello.", "If I have seen him, I would say hello.", "If I would see him, I would have said hello."], e: "Pas de would après if." },
      { t: "order", fr: "Si tu avais révisé, tu aurais réussi.", a: "If you had revised you would have passed", e: "If + past perfect, would have + participe." },
      { t: "mcq", q: "« Il aurait pu mourir » :", o: ["He could have died.", "He could died.", "He can have died.", "He would can die."], e: "could have + participe." },
      { t: "listen", audio: "If the alarm had gone off, I wouldn't have been late for the interview.", q: "Pourquoi était-il en retard ?", o: ["Son réveil n'a pas sonné", "Il y avait des bouchons", "Il s'est trompé d'adresse", "Il est arrivé à l'heure"], e: "If the alarm had gone off = si le réveil avait sonné (il n'a pas sonné)." },
      { t: "dict", audio: "I would have come if you had asked.", a: ["i would have come if you had asked", "i'd have come if you'd asked"], e: "3e conditionnel." },
      { t: "read", text: "The company lost the contract last month. The manager believes that if the team had answered the client's emails faster, and if the price had been a little lower, they would have won it. Next time, they plan to reply within 24 hours.", q: "According to the manager, what could have saved the contract?", o: ["Faster replies and a lower price", "A bigger team", "A new manager", "More emails"], e: "if the team had answered faster and the price had been lower." },
      { t: "mcq", q: "If it hadn't rained, we ___ a picnic.", o: ["would have had", "would had", "had had", "will have"], e: "would have + had (participe de have)." },
      { t: "fill", q: "If they had trained harder, they ___ have won. (auraient peut-être)", a: ["might", "could"], e: "might / could have won." }
    ]
  },
  {
    id: "b2-deduction", level: "B2", skill: "grammar", minutes: 12,
    title: "Déduction : must, might, can't (have)",
    goal: "Exprimer la certitude et la probabilité, au présent comme au passé.",
    theory: [
      { h: "Au présent", p: "<b>must</b> = sûrement (déduction forte) : <i>She must be tired.</i><br><b>might / may / could</b> = peut-être : <i>He might be at home.</i><br><b>can't</b> = impossible : <i>That can't be true.</i>" },
      { h: "Au passé", p: "<b>must have + participe</b> : <i>They must have left</i> (ils ont dû partir).<br><b>might have</b> : <i>I might have dropped it</i> (je l'ai peut-être fait tomber).<br><b>can't / couldn't have</b> : <i>She can't have seen us</i> (elle n'a pas pu nous voir)." },
      { h: "Should have : le reproche", p: "<i>You <b>should have</b> told me!</i> (tu aurais dû) · <i>I <b>shouldn't have</b> eaten so much.</i>" }
    ],
    trap: "Le contraire de <b>must</b> (déduction) n'est pas « mustn't » mais <b>can't</b> : <i>He must be rich → He can't be rich.</i> « Mustn't » exprime une interdiction.",
    examples: [
      ["You must be exhausted after that trip.", "Tu dois être épuisé après ce voyage."],
      ["He can't be at work, it's Sunday.", "Il ne peut pas être au travail, on est dimanche."],
      ["I must have left my phone in the taxi.", "J'ai dû laisser mon téléphone dans le taxi."],
      ["You should have called me.", "Tu aurais dû m'appeler."]
    ],
    exercises: [
      { t: "mcq", q: "The lights are off. They ___ out.", o: ["must be", "can't be", "mustn't be", "should be"], e: "Déduction forte → must." },
      { t: "mcq", q: "That ___ be Paul. He's in Canada this week.", o: ["can't", "mustn't", "must", "should"], e: "Impossibilité → can't." },
      { t: "fill", q: "The ground is wet. It must ___ rained last night.", a: ["have"], e: "must have + participe." },
      { t: "mcq", q: "I can't find my keys. I ___ them at the office.", o: ["might have left", "must leave", "should leave", "can't have left"], e: "Hypothèse passée → might have left." },
      { t: "fill", q: "You ___ have told me earlier! (reproche : aurais dû)", a: ["should"], e: "should have = aurais dû." },
      { t: "order", fr: "Elle n'a pas pu oublier.", a: "She can't have forgotten", e: "can't have + participe." },
      { t: "mcq", q: "He passed without studying? He ___ very lucky.", o: ["must have been", "must be have", "can't have been", "should be"], e: "Déduction sur le passé → must have been." },
      { t: "listen", audio: "Sarah isn't answering her phone. She might be driving, or she could have forgotten it at home.", q: "Que suppose la personne ?", o: ["Sarah conduit peut-être ou a oublié son téléphone", "Sarah est fâchée", "Le téléphone est cassé", "Sarah est sûrement au travail"], e: "might be driving / could have forgotten." },
      { t: "dict", audio: "They must have missed the bus.", a: ["they must have missed the bus"], e: "Ils ont dû rater le bus." },
      { t: "read", text: "When the manager arrived on Monday, the office window was open and the computers were still on. Nothing had been stolen. 'Someone must have stayed late on Friday and forgotten to lock up,' she said. 'It can't have been the cleaner, because he finishes at 5.'", q: "Why does the manager think it wasn't the cleaner?", o: ["He finishes work at 5.", "He was on holiday.", "He has no key.", "He told her so."], e: "because he finishes at 5." },
      { t: "mcq", q: "I'm so sorry. I ___ said that.", o: ["shouldn't have", "mustn't have", "can't have", "might not"], e: "Regret → shouldn't have." },
      { t: "fill", q: "Ask Ali, he ___ know the answer. (peut-être)", a: ["might", "may", "could"], e: "might / may / could = peut-être." }
    ]
  },
  {
    id: "b2-future-advanced", level: "B2", skill: "grammar", minutes: 10,
    title: "Futur continu et futur antérieur",
    goal: "Situer précisément une action dans le futur.",
    theory: [
      { h: "Future continuous", p: "<b>will be + -ing</b> = action en cours à un moment futur : <i>This time tomorrow, I'<b>ll be flying</b> to Nairobi.</i>" },
      { h: "Future perfect", p: "<b>will have + participe</b> = action terminée avant un moment futur : <i>By 2030, I <b>will have finished</b> my studies.</i><br>Mot-clé : <b>by</b> (d'ici à, au plus tard)." },
      { h: "Après when / as soon as", p: "Pas de will après les conjonctions de temps : <i>I'll call you <b>when I arrive</b></i> (pas « when I will arrive »). Pour une action terminée : <i>as soon as I <b>have finished</b></i>." }
    ],
    trap: "« Je t'appellerai quand j'arriverai » : le français met deux futurs, l'anglais un seul → <b>I'll call you when I arrive.</b>",
    examples: [
      ["Don't call at eight, I'll be having dinner.", "N'appelle pas à huit heures, je serai en train de dîner."],
      ["By next June, we will have saved enough money.", "D'ici juin prochain, nous aurons économisé assez d'argent."],
      ["I'll let you know as soon as I hear anything.", "Je te préviens dès que j'ai des nouvelles."],
      ["Will you be using the car tomorrow?", "Est-ce que tu utiliseras la voiture demain ?"]
    ],
    exercises: [
      { t: "mcq", q: "This time next week, I ___ on a beach.", o: ["will be lying", "will have lain", "lie", "am lying"], e: "Action en cours à un moment futur → will be + -ing." },
      { t: "mcq", q: "By the end of the year, she ___ 50 countries.", o: ["will have visited", "will be visiting", "visits", "has visited"], e: "by + futur → will have + participe." },
      { t: "fill", q: "I'll call you when I ___ home. (arrive)", a: ["get", "arrive"], e: "when + présent." },
      { t: "mcq", q: "Corrigez : « I'll tell him when he will come. »", o: ["I'll tell him when he comes.", "I tell him when he will come.", "I'll tell him when he come.", "I'll tell him when he is coming."], e: "Pas de will après when." },
      { t: "fill", q: "By Friday, we will ___ finished the project.", a: ["have"], e: "will have finished." },
      { t: "order", fr: "Je serai en train de travailler à midi.", a: "I will be working at noon", e: "will be + -ing." },
      { t: "mcq", q: "___ you be using your laptop tonight? I need to borrow it.", o: ["Will", "Do", "Are", "Have"], e: "Question polie sur un projet → Will you be using...?" },
      { t: "listen", audio: "By the time you get this message, I'll have left for the airport.", q: "Où sera la personne ?", o: ["Partie pour l'aéroport", "Chez elle", "En train d'écrire", "À l'aéroport depuis hier"], e: "I'll have left = je serai partie." },
      { t: "dict", audio: "I will have finished by six.", a: ["i will have finished by six", "i'll have finished by six", "i will have finished by 6"], e: "Futur antérieur." },
      { t: "read", text: "The new bridge project starts in March. By December, the engineers will have built the foundations. During the summer, they will be working at night to avoid traffic. The bridge should open as soon as the safety tests have been completed.", q: "When will the engineers be working at night?", o: ["During the summer", "In March", "By December", "After the bridge opens"], e: "During the summer, they will be working at night." },
      { t: "mcq", q: "As soon as I ___ this email, I'll join you.", o: ["have sent", "will send", "will have sent", "sent"], e: "Action terminée après as soon as → present perfect." },
      { t: "fill", q: "Don't phone at 9, we'll ___ watching the match.", a: ["be"], e: "we'll be watching." }
    ]
  },
  {
    id: "b2-causative", level: "B2", skill: "grammar", minutes: 10,
    title: "Faire faire : have / get something done",
    goal: "Dire que vous faites faire quelque chose par quelqu'un.",
    theory: [
      { h: "Have something done", p: "<b>have + objet + participe passé</b> : <i>I <b>had my hair cut</b>.</i> (Je me suis fait couper les cheveux — par un coiffeur.) <i>We're having the kitchen painted.</i>" },
      { h: "Get something done", p: "Même sens, plus familier : <i>I need to <b>get my car repaired</b>.</i>" },
      { h: "Faire faire à quelqu'un", p: "<b>have someone do</b> / <b>get someone to do</b> / <b>make someone do</b> (forcer) : <i>I'll have my assistant call you. She got her brother to help. He made me wait.</i>" }
    ],
    trap: "« Je me suis fait voler mon sac » = <b>I had my bag stolen</b>. Et « il m'a fait attendre » = <b>he made me wait</b> (pas « made me to wait »).",
    examples: [
      ["I'm having my car serviced tomorrow.", "Je fais réviser ma voiture demain."],
      ["She had her phone stolen on the bus.", "On lui a volé son téléphone dans le bus."],
      ["We need to get the roof repaired.", "Il faut qu'on fasse réparer le toit."],
      ["The teacher made us rewrite the essay.", "Le professeur nous a fait réécrire la dissertation."]
    ],
    exercises: [
      { t: "mcq", q: "I ___ my hair cut yesterday.", o: ["had", "made", "did", "let"], e: "have something done → had my hair cut." },
      { t: "mcq", q: "We're having our house ___.", o: ["painted", "paint", "painting", "to paint"], e: "have + objet + participe passé." },
      { t: "fill", q: "You should get your eyes ___. (test)", a: ["tested", "checked"], e: "get + objet + participe." },
      { t: "mcq", q: "« Il m'a fait attendre une heure » :", o: ["He made me wait for an hour.", "He made me to wait for an hour.", "He had me waited for an hour.", "He did me wait for an hour."], e: "make + personne + base verbale." },
      { t: "fill", q: "She got her friend ___ her move. (help)", a: ["to help"], e: "get someone to do." },
      { t: "order", fr: "Je me suis fait voler mon portefeuille.", a: "I had my wallet stolen", e: "have + objet + participe : expérience subie." },
      { t: "mcq", q: "Where do you usually ___ your suits cleaned?", o: ["have", "make", "do", "let"], e: "have something cleaned." },
      { t: "listen", audio: "My laptop is broken, so I'm getting it repaired. I'll have it back on Monday.", q: "Que fait-il de son ordinateur ?", o: ["Il le fait réparer", "Il le répare lui-même", "Il en achète un nouveau", "Il le jette"], e: "I'm getting it repaired." },
      { t: "dict", audio: "I need to have my passport renewed.", a: ["i need to have my passport renewed"], e: "Faire renouveler son passeport." },
      { t: "read", text: "Before moving into their new flat, the Mensahs had the walls painted and the old carpets removed. They wanted to install the kitchen themselves, but in the end they got a professional to do it because it was too complicated.", q: "What did the Mensahs NOT do themselves?", o: ["Install the kitchen", "Choose the flat", "Move in", "Buy furniture"], e: "they got a professional to do it." },
      { t: "mcq", q: "I'll have my secretary ___ you the documents.", o: ["send", "sent", "to send", "sending"], e: "have someone do (base verbale)." },
      { t: "fill", q: "They had their car ___ last night. (steal)", a: ["stolen"], e: "steal → stolen." }
    ]
  },
  {
    id: "b2-collocations", level: "B2", skill: "vocab", minutes: 10,
    title: "Make, do, take : les collocations",
    goal: "Employer les bonnes associations de mots, comme un natif.",
    theory: [
      { h: "Make", p: "Créer, produire : <b>make a decision, a mistake, a plan, money, progress, an effort, a phone call, a complaint, an appointment, friends</b>." },
      { h: "Do", p: "Activités, tâches : <b>do homework, the shopping, the dishes, business, research, a course, your best, someone a favour, exercise</b>." },
      { h: "Take et have", p: "<b>take a photo, a break, an exam, a decision (US), part in, place, care of, advantage of</b>.<br><b>have a meeting, a look, a rest, a chat, an argument</b>." }
    ],
    trap: "Le français dit « faire » partout. L'anglais distingue : <i>faire une erreur = <b>make</b> a mistake</i> mais <i>faire ses devoirs = <b>do</b> homework</i> ; <i>faire une pause = <b>take / have</b> a break</i>; <i>passer un examen = <b>take</b> an exam</i>.",
    examples: [
      ["I made a mistake in the report.", "J'ai fait une erreur dans le rapport."],
      ["Could you do me a favour?", "Tu pourrais me rendre un service ?"],
      ["Let's take a short break.", "Faisons une petite pause."],
      ["The meeting will take place on Monday.", "La réunion aura lieu lundi."]
    ],
    exercises: [
      { t: "mcq", q: "I need to ___ a decision quickly.", o: ["make", "do", "take part", "have"], e: "make a decision." },
      { t: "mcq", q: "Have you ___ your homework?", o: ["done", "made", "taken", "had"], e: "do homework." },
      { t: "fill", q: "Could you ___ me a favour?", a: ["do"], e: "do someone a favour." },
      { t: "mcq", q: "« Passer un examen » :", o: ["take an exam", "pass an exam", "make an exam", "do pass an exam"], e: "take an exam ; pass = réussir." },
      { t: "fill", q: "You're ___ great progress! (faire des progrès)", a: ["making"], e: "make progress." },
      { t: "mcq", q: "The conference will ___ place in Kigali.", o: ["take", "make", "have", "do"], e: "take place = avoir lieu." },
      { t: "order", fr: "Je vais faire les courses.", a: "I am going to do the shopping", e: "do the shopping." },
      { t: "listen", audio: "We've been working for three hours. Let's take a break and have a coffee.", q: "Que proposent-ils ?", o: ["Faire une pause café", "Finir le travail", "Prendre un taxi", "Avoir une réunion"], e: "take a break and have a coffee." },
      { t: "dict", audio: "Don't make the same mistake again.", a: ["don't make the same mistake again", "do not make the same mistake again"], e: "make a mistake." },
      { t: "read", text: "To succeed in your first job, do your best but don't be afraid to make mistakes. Take notes in meetings, make friends with colleagues from other departments, and take advantage of every training course the company offers.", q: "What does the text advise about mistakes?", o: ["Don't be afraid to make them.", "Avoid them at all costs.", "Report them to your boss.", "Write them in your notes."], e: "don't be afraid to make mistakes." },
      { t: "mcq", q: "« S'occuper de » :", o: ["take care of", "make care of", "do care of", "have care of"], e: "take care of." },
      { t: "fill", q: "I'd like to ___ an appointment with the dentist.", a: ["make", "book"], e: "make / book an appointment." }
    ]
  },
  {
    id: "b2-argue", level: "B2", skill: "reading", minutes: 12,
    title: "Argumenter et nuancer son opinion",
    goal: "Défendre un point de vue à l'oral et à l'écrit (examens, réunions).",
    theory: [
      { h: "Donner son avis", p: "<i>In my view… · As far as I'm concerned… · I'm convinced that… · It seems to me that…</i>" },
      { h: "Concéder et contre-argumenter", p: "<i>Admittedly, … · It's true that…, but… · On the one hand… on the other hand… · Even so, … · That said, …</i>" },
      { h: "Structurer et conclure", p: "<i>Firstly / Secondly / Finally · What's more… · For instance… · All things considered… · To conclude…</i>" }
    ],
    trap: "<b>On the contrary</b> ≠ « au contraire » au sens de « par contre ». Pour comparer deux faits, utilisez <b>on the other hand</b> ou <b>whereas</b>. <i>On the contrary</i> sert uniquement à contredire une affirmation.",
    examples: [
      ["As far as I'm concerned, remote work is more productive.", "En ce qui me concerne, le télétravail est plus productif."],
      ["Admittedly, it's expensive, but it's worth it.", "Certes, c'est cher, mais ça en vaut la peine."],
      ["On the one hand it saves time; on the other hand it costs more.", "D'un côté ça fait gagner du temps ; de l'autre, ça coûte plus cher."],
      ["All things considered, I support the project.", "Tout bien considéré, je soutiens le projet."]
    ],
    exercises: [
      { t: "mcq", q: "Pour introduire votre opinion :", o: ["In my view,", "In my see,", "According to me opinion,", "For my part view,"], e: "In my view = à mon avis." },
      { t: "mcq", q: "Pour concéder un point :", o: ["Admittedly,", "Actually,", "Eventually,", "Consequently,"], e: "Admittedly = certes." },
      { t: "fill", q: "On the one hand it's cheap; on the ___ hand it's slow.", a: ["other"], e: "on the other hand." },
      { t: "mcq", q: "« Tout bien considéré » :", o: ["All things considered", "All considered things", "Everything considering", "In all consider"], e: "All things considered." },
      { t: "mcq", q: "Faux ami : « eventually » signifie…", o: ["finalement", "éventuellement", "évidemment", "en effet"], e: "eventually = finalement ; éventuellement = possibly." },
      { t: "order", fr: "Je suis convaincu que c'est la bonne solution.", a: "I am convinced that it is the right solution", e: "I'm convinced that..." },
      { t: "listen", audio: "It's true that the new system is expensive. Even so, I think it will save us money in the long run.", q: "Quelle est l'opinion du locuteur ?", o: ["Le système est cher mais rentable à long terme", "Le système est trop cher", "Le système est gratuit", "Il faut attendre"], e: "Even so... it will save us money in the long run." },
      { t: "dict", audio: "That said, there are some risks.", a: ["that said there are some risks", "that said, there are some risks"], e: "That said = cela dit." },
      { t: "read", text: "Should cities ban cars from their centres? Supporters argue that pedestrian zones reduce pollution and make streets safer. Shop owners, on the other hand, fear losing customers who drive. Admittedly, some businesses suffered at first in cities like Oslo. That said, most saw their sales recover within two years as more people walked and cycled.", q: "What happened to most businesses in the long term?", o: ["Their sales recovered.", "They closed down.", "They moved outside the city.", "They lost all their customers."], e: "most saw their sales recover within two years." },
      { t: "read", text: "Should cities ban cars from their centres? Supporters argue that pedestrian zones reduce pollution and make streets safer. Shop owners, on the other hand, fear losing customers who drive. Admittedly, some businesses suffered at first in cities like Oslo. That said, most saw their sales recover within two years as more people walked and cycled.", q: "What is the shop owners' main concern?", o: ["Losing customers who drive", "Pollution", "Safety in the streets", "The price of bicycles"], e: "fear losing customers who drive." },
      { t: "mcq", q: "Pour ajouter un argument :", o: ["What's more,", "Whereas,", "Even though,", "Despite,"], e: "What's more = de plus." },
      { t: "fill", q: "As far as I'm ___, it's a good idea. (en ce qui me concerne)", a: ["concerned"], e: "As far as I'm concerned." }
    ]
  }
);

Object.assign(CA.LESSON_ICONS, {
  "b2-third-conditional": "🔮", "b2-deduction": "🕵️", "b2-future-advanced": "🚀", "b2-causative": "🛠️", "b2-collocations": "🧲", "b2-argue": "⚖️"
});
