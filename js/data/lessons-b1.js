/* Leçons B1 complémentaires (programme densifié). */
window.CA = window.CA || {};

CA.LESSONS.push(
  {
    id: "b1-for-since", level: "B1", skill: "grammar", minutes: 12,
    title: "Depuis : for, since et le present perfect continu",
    goal: "Dire depuis combien de temps vous faites quelque chose.",
    theory: [
      { h: "« Depuis » = present perfect", p: "Une situation qui a commencé dans le passé et <b>continue</b> se dit au present perfect, jamais au présent : <i>I <b>have lived</b> here for ten years.</i>" },
      { h: "For ou since ?", p: "<b>for</b> + durée : <i>for two hours, for a week, for ages</i>.<br><b>since</b> + point de départ : <i>since Monday, since 2020, since I was a child</i>." },
      { h: "Present perfect continu", p: "<b>have / has been + -ing</b> pour insister sur la durée d'une activité : <i>I've been waiting for 40 minutes! She's been working here since March.</i><br>Les verbes d'état restent au simple : <i>I've known him for years.</i>" }
    ],
    trap: "« J'habite ici depuis 5 ans » ≠ <i>I live here since 5 years</i>. La bonne phrase : <b>I've lived / I've been living here for 5 years.</b> Le français utilise le présent, l'anglais le present perfect.",
    examples: [
      ["I've been learning English for six months.", "J'apprends l'anglais depuis six mois."],
      ["We've known each other since school.", "Nous nous connaissons depuis l'école."],
      ["How long have you been waiting?", "Depuis combien de temps attends-tu ?"],
      ["She has worked here since 2021.", "Elle travaille ici depuis 2021."]
    ],
    exercises: [
      { t: "mcq", q: "I've lived in Abidjan ___ 2018.", o: ["since", "for", "during", "from"], e: "Point de départ → since." },
      { t: "mcq", q: "She's been studying ___ three hours.", o: ["for", "since", "during", "ago"], e: "Durée → for." },
      { t: "mcq", q: "« Je le connais depuis 10 ans » :", o: ["I've known him for 10 years.", "I know him since 10 years.", "I know him for 10 years.", "I've been knowing him for 10 years."], e: "know = verbe d'état → present perfect simple." },
      { t: "fill", q: "How long ___ you been waiting? (question)", a: ["have"], e: "How long have you been waiting?" },
      { t: "fill", q: "It ___ been raining since this morning.", a: ["has", "'s"], e: "it → has been." },
      { t: "order", fr: "Elle travaille ici depuis deux ans.", a: "She has worked here for two years", e: "present perfect + for + durée." },
      { t: "mcq", q: "Your eyes are red. ___ crying?", o: ["Have you been", "Did you", "Are you being", "Have you"], e: "Activité récente avec traces → present perfect continu." },
      { t: "listen", audio: "I've been working on this report since nine o'clock and I still haven't finished.", q: "Depuis quand travaille-t-il sur le rapport ?", o: ["Depuis 9 h", "Depuis 9 jours", "Pendant 9 heures", "Depuis hier"], e: "since nine o'clock." },
      { t: "dict", audio: "We have been friends for years.", a: ["we have been friends for years", "we've been friends for years"], e: "Depuis des années." },
      { t: "read", text: "Moussa has been a nurse for twelve years. He has worked at the city hospital since 2019. Recently, he has been training young nurses, and he has been sleeping very little because of night shifts.", q: "When did Moussa start working at the city hospital?", o: ["In 2019", "Twelve years ago", "Recently", "Last night"], e: "since 2019." },
      { t: "mcq", q: "I haven't seen her ___ ages.", o: ["for", "since", "from", "ago"], e: "for ages = depuis une éternité." },
      { t: "fill", q: "They've been married ___ June.", a: ["since"], e: "Point de départ → since." }
    ]
  },
  {
    id: "b1-past-perfect", level: "B1", skill: "grammar", minutes: 12,
    title: "Le plus-que-parfait (past perfect)",
    goal: "Raconter en indiquant ce qui s'était passé avant.",
    theory: [
      { h: "Formation", p: "<b>had + participe passé</b> à toutes les personnes : <i>I <b>had finished</b>. She <b>hadn't eaten</b>. <b>Had</b> you <b>seen</b> it before?</i>" },
      { h: "Un passé dans le passé", p: "Il marque l'action la plus ancienne : <i>When I arrived, the film <b>had</b> already <b>started</b>.</i> (le film a commencé avant mon arrivée).<br>Comparez : <i>When I arrived, the film started</i> (au moment de mon arrivée)." },
      { h: "Mots déclencheurs", p: "<b>already, just, before, after, by the time, never… before</b> : <i>By the time we got there, everyone <b>had left</b>.</i>" }
    ],
    trap: "Le plus-que-parfait français (« j'avais fini ») se traduit bien par <b>had finished</b>, mais l'anglais l'exige aussi quand le français se contente du passé composé pour un « avant » : <i>I realised I <b>had lost</b> my keys.</i>",
    examples: [
      ["When we arrived, the train had already left.", "Quand nous sommes arrivés, le train était déjà parti."],
      ["She had never seen the sea before.", "Elle n'avait jamais vu la mer auparavant."],
      ["I realised I had forgotten my passport.", "J'ai réalisé que j'avais oublié mon passeport."],
      ["By the time he called, I had gone to bed.", "Quand il a appelé, j'étais déjà couché."]
    ],
    exercises: [
      { t: "mcq", q: "When I got to the station, the train ___.", o: ["had already left", "already left", "has already left", "was already leaving"], e: "Action antérieure → had left." },
      { t: "fill", q: "She ___ never flown before that trip. (avait)", a: ["had"], e: "had + never + participe." },
      { t: "mcq", q: "I couldn't pay because I ___ my wallet.", o: ["had lost", "have lost", "lose", "was losing"], e: "La perte précède le moment raconté." },
      { t: "fill", q: "By the time we arrived, the party ___ finished.", a: ["had"], e: "by the time → past perfect." },
      { t: "order", fr: "Il avait déjà mangé quand je suis arrivé.", a: "He had already eaten when I arrived", e: "had + already + participe." },
      { t: "mcq", q: "Choisissez la phrase logique :", o: ["After she had finished her work, she went home.", "After she has finished her work, she went home.", "After she finishes her work, she went home.", "After she had finish her work, she went home."], e: "had + participe passé (finished)." },
      { t: "mcq", q: "___ you ever been to London before your trip last year?", o: ["Had", "Have", "Did", "Were"], e: "Avant un moment passé → Had you ever been...?" },
      { t: "listen", audio: "When I opened the fridge, I saw that someone had eaten my cake.", q: "Qu'avait-il découvert ?", o: ["Quelqu'un avait mangé son gâteau", "Le frigo était cassé", "Il avait oublié le gâteau", "Le gâteau était tombé"], e: "someone had eaten my cake." },
      { t: "dict", audio: "I had never met him before.", a: ["i had never met him before", "i'd never met him before"], e: "Je ne l'avais jamais rencontré." },
      { t: "read", text: "Fatou finally arrived at the airport at 10:15. Unfortunately, her flight had left at 10:00. She had checked the time on her ticket, but she hadn't noticed that the flight was in the morning, not the evening.", q: "Why did Fatou miss her flight?", o: ["She had misread morning and evening.", "Her ticket had been lost.", "The flight had been cancelled.", "She had gone to the wrong airport."], e: "she hadn't noticed that the flight was in the morning." },
      { t: "fill", q: "They were tired because they ___ walked all day.", a: ["had"], e: "Cause antérieure → had walked." },
      { t: "mcq", q: "Le past perfect de « write » :", o: ["had written", "had wrote", "has written", "had writed"], e: "write → wrote → written." }
    ]
  },
  {
    id: "b1-used-to", level: "B1", skill: "grammar", minutes: 10,
    title: "Used to, be used to, get used to",
    goal: "Parler de vos anciennes habitudes et de l'adaptation.",
    theory: [
      { h: "Used to + base", p: "Habitude ou état <b>passé</b> qui n'existe plus : <i>I <b>used to</b> smoke. There <b>used to</b> be a cinema here.</i><br>Négation / question : <i>I <b>didn't use to</b> like coffee. <b>Did</b> you <b>use to</b> play football?</i>" },
      { h: "Be used to + -ing", p: "= être habitué à : <i>I'm used to working at night.</i>" },
      { h: "Get used to + -ing", p: "= s'habituer à (processus) : <i>She's getting used to living in London.</i>" }
    ],
    trap: "« J'avais l'habitude de » = <b>used to + verbe</b>, mais « je suis habitué à » = <b>be used to + -ing</b> : <i>I'm used to <b>driving</b></i> (pas « I'm used to drive »).",
    examples: [
      ["I used to live in Douala.", "Avant, j'habitais à Douala."],
      ["He didn't use to wear glasses.", "Avant, il ne portait pas de lunettes."],
      ["I'm used to getting up early.", "J'ai l'habitude de me lever tôt."],
      ["You'll get used to the cold weather.", "Tu t'habitueras au froid."]
    ],
    exercises: [
      { t: "mcq", q: "When I was a child, I ___ play outside every day.", o: ["used to", "am used to", "use to", "was used to"], e: "Habitude passée → used to." },
      { t: "mcq", q: "I'm used to ___ in a noisy office.", o: ["working", "work", "worked", "to work"], e: "be used to + -ing." },
      { t: "fill", q: "Did you ___ to have long hair?", a: ["use"], e: "Après did : use to." },
      { t: "mcq", q: "« Elle s'habitue à son nouveau travail » :", o: ["She's getting used to her new job.", "She used to her new job.", "She's used to get her new job.", "She uses to her new job."], e: "get used to = s'habituer." },
      { t: "fill", q: "There ___ to be a market here, but now it's a car park.", a: ["used"], e: "Situation passée → used to be." },
      { t: "order", fr: "Je n'aimais pas les légumes avant.", a: "I didn't use to like vegetables", e: "didn't use to + base." },
      { t: "mcq", q: "Driving on the left is hard at first, but you'll ___ it.", o: ["get used to", "used to", "use to", "be use to"], e: "Processus → get used to." },
      { t: "listen", audio: "I used to take the bus, but now I cycle to work every day.", q: "Comment va-t-il au travail maintenant ?", o: ["À vélo", "En bus", "En voiture", "À pied"], e: "now I cycle to work." },
      { t: "dict", audio: "I am not used to this weather.", a: ["i am not used to this weather", "i'm not used to this weather"], e: "Je ne suis pas habitué à ce temps." },
      { t: "read", text: "Ten years ago, Grace used to work in a bank in Accra. She didn't use to have much free time. Now she runs a small bakery. At first, it was hard to get up at 4 am, but she has got used to it, and she is much happier.", q: "What was difficult for Grace at first?", o: ["Getting up at 4 am", "Working in a bank", "Living in Accra", "Having free time"], e: "it was hard to get up at 4 am." },
      { t: "fill", q: "He is used to ___ late. (work)", a: ["working"], e: "be used to + -ing." },
      { t: "mcq", q: "Choisissez la phrase correcte :", o: ["We used to go there every summer.", "We were used to go there every summer.", "We use to went there every summer.", "We used to going there every summer."], e: "used to + base verbale." }
    ]
  },
  {
    id: "b1-gerund-inf", level: "B1", skill: "grammar", minutes: 12,
    title: "Gérondif ou infinitif ?",
    goal: "Choisir entre -ing et to après les verbes et prépositions.",
    theory: [
      { h: "Après une préposition : -ing", p: "<i>I'm interested <b>in learning</b>. Thank you <b>for helping</b>. She left <b>without saying</b> goodbye. I look forward <b>to seeing</b> you.</i>" },
      { h: "Verbes + -ing / verbes + to", p: "<b>-ing</b> : avoid, finish, suggest, keep, consider, can't stand, practise.<br><b>to</b> : agree, afford, promise, refuse, manage, offer, seem, expect." },
      { h: "Changement de sens", p: "<b>stop smoking</b> (arrêter de fumer) / <b>stop to smoke</b> (s'arrêter pour fumer).<br><b>remember locking</b> (se souvenir d'avoir fermé) / <b>remember to lock</b> (penser à fermer).<br><b>try opening</b> (essayer pour voir) / <b>try to open</b> (s'efforcer)." }
    ],
    trap: "Dans <b>look forward to</b>, <b>be used to</b>, <b>object to</b>, « to » est une préposition : <i>I look forward to <b>hearing</b> from you</i> (pas « to hear »). C'est l'erreur n°1 dans les e-mails professionnels.",
    examples: [
      ["I look forward to hearing from you.", "Dans l'attente de votre réponse."],
      ["He managed to finish on time.", "Il a réussi à finir à temps."],
      ["Remember to lock the door.", "Pense à fermer la porte à clé."],
      ["She suggested taking a taxi.", "Elle a proposé de prendre un taxi."]
    ],
    exercises: [
      { t: "mcq", q: "I look forward to ___ you next week.", o: ["meeting", "meet", "to meet", "met"], e: "look forward to + -ing." },
      { t: "mcq", q: "They can't afford ___ a new house.", o: ["to buy", "buying", "buy", "bought"], e: "afford + to." },
      { t: "fill", q: "Have you finished ___ the report? (write)", a: ["writing"], e: "finish + -ing." },
      { t: "mcq", q: "« Il a arrêté de fumer l'an dernier » :", o: ["He stopped smoking last year.", "He stopped to smoke last year.", "He stopped smoke last year.", "He stopped of smoking last year."], e: "stop + -ing = cesser." },
      { t: "fill", q: "She refused ___ the contract. (sign)", a: ["to sign"], e: "refuse + to." },
      { t: "order", fr: "Merci d'être venu.", a: "Thank you for coming", e: "préposition + -ing." },
      { t: "mcq", q: "Don't forget ___ the lights when you leave.", o: ["to turn off", "turning off", "turn off", "turned off"], e: "forget to = oublier de (à faire)." },
      { t: "mcq", q: "I'm thinking about ___ my job.", o: ["changing", "to change", "change", "changed"], e: "about (préposition) + -ing." },
      { t: "listen", audio: "We stopped to buy some water, then we kept driving for three hours.", q: "Pourquoi se sont-ils arrêtés ?", o: ["Pour acheter de l'eau", "Pour dormir", "Parce qu'ils étaient perdus", "Pour arrêter de conduire"], e: "stop to + verbe = s'arrêter pour." },
      { t: "dict", audio: "He avoided answering the question.", a: ["he avoided answering the question"], e: "avoid + -ing." },
      { t: "read", text: "Dear Ms Owusu, Thank you for inviting me to the interview. I would be happy to come on Tuesday. I have attached my certificates, as you suggested. I look forward to meeting you. Best regards, Ibrahim Diallo", q: "What did Ms Owusu suggest?", o: ["Attaching his certificates", "Coming on Wednesday", "Calling her", "Inviting another candidate"], e: "I have attached my certificates, as you suggested." },
      { t: "fill", q: "He promised ___ me back. (call)", a: ["to call"], e: "promise + to." }
    ]
  },
  {
    id: "b1-linkers", level: "B1", skill: "vocab", minutes: 10,
    title: "Les connecteurs logiques",
    goal: "Relier vos idées : opposition, cause, conséquence, ajout.",
    theory: [
      { h: "Opposition", p: "<b>but</b> (mais) · <b>although / even though</b> + phrase (bien que) · <b>however</b> (cependant, en début de phrase) · <b>despite / in spite of</b> + nom ou -ing (malgré)." },
      { h: "Cause et conséquence", p: "<b>because</b> + phrase · <b>because of</b> + nom · <b>so</b> (donc) · <b>therefore</b> (par conséquent, plus formel) · <b>as a result</b>." },
      { h: "Ajout et but", p: "<b>also, in addition, moreover</b> (de plus) · <b>so that</b> + phrase · <b>in order to</b> + verbe (afin de)." }
    ],
    trap: "<b>Despite</b> ne se construit jamais avec « of » ni avec une phrase : <i>Despite <b>the rain</b></i> / <i>Despite <b>being</b> tired</i>, mais <i><b>Although</b> it was raining</i>.",
    examples: [
      ["Although it was late, we kept working.", "Bien qu'il soit tard, nous avons continué à travailler."],
      ["The flight was cancelled because of the storm.", "Le vol a été annulé à cause de la tempête."],
      ["Despite the price, the hotel was full.", "Malgré le prix, l'hôtel était complet."],
      ["I left early in order to catch the train.", "Je suis parti tôt afin de prendre le train."]
    ],
    exercises: [
      { t: "mcq", q: "___ the rain, we went for a walk.", o: ["Despite", "Although", "Because", "However"], e: "Malgré + nom → Despite." },
      { t: "mcq", q: "___ it was cold, she didn't wear a coat.", o: ["Although", "Despite", "In spite of", "Because of"], e: "+ phrase complète → Although." },
      { t: "fill", q: "The match was cancelled ___ of the snow. (à cause)", a: ["because"], e: "because of + nom." },
      { t: "mcq", q: "The product is good. ___, it's too expensive.", o: ["However", "Although", "Despite", "Because"], e: "Début de phrase, opposition → However." },
      { t: "fill", q: "I was tired, ___ I went to bed early. (donc)", a: ["so"], e: "Conséquence → so." },
      { t: "order", fr: "Je suis venu afin de vous aider.", a: "I came in order to help you", e: "in order to + verbe." },
      { t: "mcq", q: "Choisissez la phrase correcte :", o: ["In spite of being ill, he went to work.", "In spite he was ill, he went to work.", "Despite of being ill, he went to work.", "Although being ill, he went to work."], e: "In spite of + -ing." },
      { t: "listen", audio: "Even though the job was well paid, she decided to leave because of the long hours.", q: "Pourquoi est-elle partie ?", o: ["À cause des longues journées", "Le salaire était bas", "Elle a déménagé", "Elle a été licenciée"], e: "because of the long hours." },
      { t: "dict", audio: "However, the results were good.", a: ["however the results were good", "however, the results were good"], e: "However = cependant." },
      { t: "read", text: "Online learning has many advantages. Students can study at their own pace and save time on travel. However, it requires a lot of discipline. Moreover, some learners feel isolated because they rarely meet their classmates.", q: "According to the text, what is a disadvantage of online learning?", o: ["Some learners feel isolated.", "It is expensive.", "Students travel too much.", "The pace is too fast."], e: "some learners feel isolated." },
      { t: "mcq", q: "Speak slowly ___ everyone can understand.", o: ["so that", "because of", "despite", "however"], e: "But (afin que) + phrase → so that." },
      { t: "fill", q: "The roads were icy. As a ___, there were many accidents.", a: ["result"], e: "As a result = par conséquent." }
    ]
  },
  {
    id: "b1-functional", level: "B1", skill: "reading", minutes: 12,
    title: "Téléphone, e-mails et réunions",
    goal: "Gérer les échanges professionnels courants en anglais.",
    theory: [
      { h: "Au téléphone", p: "<i>Could I speak to Mr Ba, please? · Who's calling? · Hold on, please. · I'll put you through. · Can I take a message? · I'll call you back.</i>" },
      { h: "E-mails", p: "Ouverture : <i>Dear Ms Smith, / Hi Tom,</i> · Objet : <i>I'm writing to…</i> · Pièce jointe : <i>Please find attached…</i> · Clôture : <i>I look forward to hearing from you. Best regards,</i>" },
      { h: "Réunions", p: "<i>Let's get started. · Could you clarify that? · I agree / I see your point, but… · Let's move on to the next point. · To sum up…</i>" }
    ],
    trap: "Faux ami courant : « assister à une réunion » = <b>attend a meeting</b> (pas « assist »). Et « actuellement » = <b>currently</b> (pas « actually », qui veut dire « en fait »).",
    examples: [
      ["I'm afraid she's in a meeting. Can I take a message?", "Je crains qu'elle soit en réunion. Puis-je prendre un message ?"],
      ["Please find attached the invoice.", "Veuillez trouver ci-joint la facture."],
      ["Could you send me the file by Friday?", "Pourriez-vous m'envoyer le fichier d'ici vendredi ?"],
      ["Let's move on to the next point.", "Passons au point suivant."]
    ],
    exercises: [
      { t: "mcq", q: "Au téléphone, « Ne quittez pas » :", o: ["Hold on, please.", "Don't leave, please.", "Stay the line.", "Wait me."], e: "Hold on / Hold the line." },
      { t: "mcq", q: "« Je vous rappelle » :", o: ["I'll call you back.", "I recall you.", "I'll call you again back.", "I return your call later me."], e: "call back = rappeler." },
      { t: "fill", q: "Please find ___ my CV. (ci-joint)", a: ["attached"], e: "Please find attached..." },
      { t: "mcq", q: "« J'ai assisté à la réunion » :", o: ["I attended the meeting.", "I assisted the meeting.", "I assisted to the meeting.", "I attended to the meeting."], e: "attend = assister à (faux ami)." },
      { t: "mcq", q: "« Nous travaillons actuellement sur le projet » :", o: ["We are currently working on the project.", "We are actually working on the project.", "We actually work on the project.", "We are working actual on the project."], e: "actuellement = currently." },
      { t: "order", fr: "Puis-je laisser un message ?", a: "Can I leave a message", e: "leave a message = laisser un message." },
      { t: "listen", audio: "Hello, this is Kwame from Delta Logistics. Could you ask Ms Diop to call me back before five? Thanks.", q: "Que demande Kwame ?", o: ["Que Mme Diop le rappelle avant 17 h", "Un rendez-vous à 5 h", "L'adresse de Mme Diop", "D'annuler sa commande"], e: "call me back before five." },
      { t: "dict", audio: "I look forward to hearing from you.", a: ["i look forward to hearing from you"], e: "Formule de clôture." },
      { t: "read", text: "Subject: Meeting on Thursday\nHi team,\nThe meeting has been moved from Thursday 10 am to Friday 2 pm because the client can't come earlier. Please bring the sales figures for May. If you can't attend, let me know by Wednesday.\nThanks, Aisha", q: "Why was the meeting moved?", o: ["The client can't come earlier.", "Aisha is on holiday.", "The sales figures aren't ready.", "The room isn't available."], e: "because the client can't come earlier." },
      { t: "read", text: "Subject: Meeting on Thursday\nHi team,\nThe meeting has been moved from Thursday 10 am to Friday 2 pm because the client can't come earlier. Please bring the sales figures for May. If you can't attend, let me know by Wednesday.\nThanks, Aisha", q: "What should you do if you can't attend?", o: ["Tell Aisha by Wednesday.", "Send the figures on Friday.", "Call the client.", "Come on Thursday instead."], e: "let me know by Wednesday." },
      { t: "mcq", q: "En réunion, pour demander une précision :", o: ["Could you clarify that, please?", "Explain me that.", "What you mean?", "Say again clearer."], e: "Could you clarify that?" },
      { t: "fill", q: "Who's ___, please? (qui est à l'appareil)", a: ["calling", "speaking"], e: "Who's calling / speaking?" }
    ]
  }
);

Object.assign(CA.LESSON_ICONS, {
  "b1-for-since": "⏳", "b1-past-perfect": "📜", "b1-used-to": "🔁", "b1-gerund-inf": "🔀", "b1-linkers": "🔗", "b1-functional": "📞"
});
