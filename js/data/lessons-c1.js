/* Leçons C1 complémentaires (programme densifié). */
window.CA = window.CA || {};

CA.LESSONS.push(
  {
    id: "c1-cleft", level: "C1", skill: "grammar", minutes: 12,
    title: "Mettre en relief : phrases clivées",
    goal: "Insister sur une information comme le ferait un natif.",
    theory: [
      { h: "It is / was … that / who", p: "<i><b>It was</b> Sarah <b>who</b> found the solution.</i> (C'est Sarah qui…) · <i><b>It's</b> the price <b>that</b> worries me.</i>" },
      { h: "What … is / was", p: "<i><b>What</b> I need <b>is</b> a holiday.</i> (Ce dont j'ai besoin, c'est…) · <i><b>What</b> surprised me <b>was</b> his reaction.</i><br>Avec une action : <i>What he did <b>was (to) call</b> the police.</i>" },
      { h: "All, the thing, the reason", p: "<i><b>All</b> I want is some peace.</i> (Tout ce que je veux…) · <i><b>The reason why</b> I left <b>is that</b>… · <b>The thing is</b>, …</i>" }
    ],
    trap: "« Ce que je veux dire, c'est que… » = <b>What I mean is that…</b> (pas « That what I mean »). Et le verbe s'accorde avec <i>what</i> au singulier : <i>What we need <b>is</b> more people.</i>",
    examples: [
      ["What I really need is a good night's sleep.", "Ce dont j'ai vraiment besoin, c'est d'une bonne nuit de sommeil."],
      ["It was my grandmother who taught me to cook.", "C'est ma grand-mère qui m'a appris à cuisiner."],
      ["All you have to do is sign here.", "Tout ce que vous avez à faire, c'est signer ici."],
      ["The reason why I called is that I need your advice.", "La raison pour laquelle j'ai appelé, c'est que j'ai besoin de ton avis."]
    ],
    exercises: [
      { t: "mcq", q: "___ I like about this city is the food.", o: ["What", "That", "Which", "It"], e: "What + phrase + is..." },
      { t: "mcq", q: "It was Kofi ___ broke the window.", o: ["who", "what", "which he", "whom he"], e: "It was + personne + who." },
      { t: "fill", q: "___ I want is a little respect. (tout ce que)", a: ["all"], e: "All I want is..." },
      { t: "mcq", q: "What we need ___ more volunteers.", o: ["is", "are", "be", "were being"], e: "La structure what... prend is." },
      { t: "fill", q: "It's not the money ___ matters, it's the experience.", a: ["that", "which"], e: "It's ... that matters." },
      { t: "order", fr: "Ce qui m'a surpris, c'est sa réaction.", a: "What surprised me was his reaction", e: "What + verbe + was + ..." },
      { t: "mcq", q: "Mettez « I lost my keys » en relief (sur l'action) :", o: ["What happened was that I lost my keys.", "It was that what I lost my keys.", "That I lost was my keys.", "What happened it was I lost my keys."], e: "What happened was that..." },
      { t: "listen", audio: "It wasn't the long hours that made me quit. It was the lack of recognition.", q: "Pourquoi a-t-il démissionné ?", o: ["Le manque de reconnaissance", "Les longues heures", "Le salaire", "Le trajet"], e: "It was the lack of recognition." },
      { t: "dict", audio: "What matters most is your health.", a: ["what matters most is your health"], e: "Ce qui compte le plus..." },
      { t: "read", text: "Many people assume that successful founders were brilliant students. What studies actually show is that persistence matters far more than grades. It is the ability to recover from failure, not raw intelligence, that best predicts long-term success.", q: "What best predicts long-term success, according to the text?", o: ["The ability to recover from failure", "Excellent grades", "Raw intelligence", "Being a founder"], e: "It is the ability to recover from failure... that best predicts long-term success." },
      { t: "mcq", q: "« C'est pour ça que je suis venu » :", o: ["That's why I came.", "It's for that I came.", "That's for what I came.", "It's why that I came."], e: "That's why = c'est pour ça que." },
      { t: "fill", q: "The ___ is, we don't have enough time. (le problème, c'est que)", a: ["thing", "problem"], e: "The thing is / The problem is..." }
    ]
  },
  {
    id: "c1-participles", level: "C1", skill: "grammar", minutes: 12,
    title: "Propositions participiales",
    goal: "Condenser vos phrases avec élégance (style écrit soutenu).",
    theory: [
      { h: "Participe présent (-ing)", p: "Action simultanée ou cause : <i><b>Feeling</b> tired, she went to bed early.</i> (Comme elle se sentait fatiguée…) · <i><b>Walking</b> home, I met an old friend.</i>" },
      { h: "Participe passé", p: "Sens passif : <i><b>Built</b> in 1890, the bridge is still in use.</i> · <i><b>Asked</b> about the delay, the CEO refused to comment.</i>" },
      { h: "Having + participe", p: "Action antérieure : <i><b>Having finished</b> the report, he left the office.</i> (Après avoir fini…)" }
    ],
    trap: "Le sujet de la participiale doit être le même que celui de la principale. « <i>Walking down the street, the rain started</i> » est fautif (la pluie ne marche pas !). Correct : <i>Walking down the street, <b>I</b> felt the rain start.</i>",
    examples: [
      ["Having lived abroad, she understands different cultures.", "Ayant vécu à l'étranger, elle comprend les autres cultures."],
      ["Written in simple English, the guide is easy to follow.", "Rédigé dans un anglais simple, le guide est facile à suivre."],
      ["Not knowing what to say, he remained silent.", "Ne sachant pas quoi dire, il est resté silencieux."],
      ["Customers wishing to return items must keep their receipt.", "Les clients souhaitant retourner un article doivent garder leur ticket."]
    ],
    exercises: [
      { t: "mcq", q: "___ the email, she realised her mistake.", o: ["Rereading", "Reread", "Having reread to", "To rereading"], e: "Action simultanée → -ing." },
      { t: "mcq", q: "___ in 1920, the hotel has a lot of history.", o: ["Built", "Building", "Having building", "Build"], e: "Sens passif → participe passé." },
      { t: "fill", q: "___ finished his work, he went home. (Ayant)", a: ["having"], e: "Having + participe = action antérieure." },
      { t: "mcq", q: "Choisissez la phrase correcte :", o: ["Arriving late, I missed the introduction.", "Arriving late, the introduction was missed.", "Arrived late, I missed the introduction.", "Having arrive late, I missed the introduction."], e: "Même sujet (I) dans les deux parties." },
      { t: "fill", q: "___ knowing the way, we used a map. (Ne...pas)", a: ["not"], e: "Not knowing..." },
      { t: "order", fr: "Ne sachant pas quoi faire, elle a appelé sa mère.", a: "Not knowing what to do she called her mother", e: "Not + -ing en tête de phrase." },
      { t: "mcq", q: "Passengers ___ to Lagos should go to gate 12.", o: ["travelling", "travelled", "who travelling", "having travel"], e: "-ing = who are travelling." },
      { t: "listen", audio: "Having worked in sales for ten years, Ngozi was the obvious choice for the position.", q: "Pourquoi Ngozi a-t-elle été choisie ?", o: ["Pour ses dix ans d'expérience en vente", "Elle est la plus jeune", "Elle parle dix langues", "Elle était seule candidate"], e: "Having worked in sales for ten years." },
      { t: "dict", audio: "Asked about the delay, he refused to comment.", a: ["asked about the delay he refused to comment", "asked about the delay, he refused to comment"], e: "Participe passé à sens passif." },
      { t: "read", text: "Founded in 1998 by two engineers, the company started in a garage. Having secured funding in 2005, it expanded into twelve countries. Facing strong competition today, it is investing heavily in artificial intelligence.", q: "What happened after the company secured funding?", o: ["It expanded into twelve countries.", "It moved into a garage.", "It was founded.", "It stopped investing."], e: "Having secured funding in 2005, it expanded into twelve countries." },
      { t: "mcq", q: "« Une fois traduit, le texte sera publié » :", o: ["Once translated, the text will be published.", "Once translating, the text will be published.", "Once having translate, the text will be published.", "Once translate, the text will be published."], e: "Sens passif → participe passé." },
      { t: "fill", q: "___ by the noise, the baby started crying. (frighten)", a: ["frightened"], e: "Sens passif → frightened." }
    ]
  },
  {
    id: "c1-impersonal", level: "C1", skill: "grammar", minutes: 10,
    title: "Passif impersonnel : it is said that…",
    goal: "Rapporter des opinions et des rumeurs avec distance (presse, rapports).",
    theory: [
      { h: "It is + participe + that", p: "<i><b>It is believed that</b> the painting is fake.</i> (On pense que…) · <i><b>It has been reported that</b>…</i> · <i><b>It is expected that</b>…</i>" },
      { h: "Sujet + be + participe + to", p: "Version plus élégante : <i>The painting <b>is believed to be</b> fake.</i><br>Pour le passé : <b>to have + participe</b> → <i>He <b>is said to have left</b> the country.</i>" },
      { h: "Be supposed to", p: "= être censé : <i>You're <b>supposed to</b> wear a helmet.</i> · <i>The film is <b>supposed to</b> be excellent</i> (paraît-il)." }
    ],
    trap: "Le « on dit que » français se traduit rarement par « one says that ». Préférez <b>It is said that…</b> ou <b>X is said to…</b>, beaucoup plus naturels en anglais écrit.",
    examples: [
      ["It is said that the castle is haunted.", "On dit que le château est hanté."],
      ["The minister is expected to resign.", "On s'attend à ce que le ministre démissionne."],
      ["He is thought to have escaped through the window.", "On pense qu'il s'est échappé par la fenêtre."],
      ["We were supposed to meet at six.", "Nous étions censés nous retrouver à six heures."]
    ],
    exercises: [
      { t: "mcq", q: "It ___ that the company will close.", o: ["is rumoured", "rumours", "is rumouring", "has rumour"], e: "It is + participe + that." },
      { t: "mcq", q: "The suspect is believed ___ the country last week.", o: ["to have left", "to leave", "leaving", "that he left"], e: "Fait passé → to have + participe." },
      { t: "fill", q: "She is said ___ be the best surgeon in the country.", a: ["to"], e: "is said to be." },
      { t: "mcq", q: "« On s'attend à ce que les prix augmentent » :", o: ["Prices are expected to rise.", "Prices are expected rising.", "One expects that prices rise.", "Prices expect to rise."], e: "be expected to + base." },
      { t: "fill", q: "You're ___ to switch off your phone in the cinema. (censé)", a: ["supposed"], e: "be supposed to = être censé." },
      { t: "order", fr: "On pense qu'il est très riche.", a: "He is thought to be very rich", e: "Sujet + is thought to be." },
      { t: "mcq", q: "Transformez : « People say he lives in Paris. »", o: ["He is said to live in Paris.", "He is said living in Paris.", "It says he lives in Paris.", "He says to live in Paris."], e: "He is said to live..." },
      { t: "listen", audio: "The new airport is expected to open next spring, although it is reported that the costs have doubled.", q: "Que dit-on des coûts ?", o: ["Ils auraient doublé", "Ils ont baissé", "Ils sont inconnus", "Ils sont stables"], e: "it is reported that the costs have doubled." },
      { t: "dict", audio: "It is widely believed that exercise improves memory.", a: ["it is widely believed that exercise improves memory"], e: "Passif impersonnel." },
      { t: "read", text: "The ancient city is thought to have been built around 1200 BC. It is believed that it was abandoned after a series of earthquakes. Archaeologists are expected to publish new findings next year, which are said to change our understanding of the region.", q: "Why is the city believed to have been abandoned?", o: ["Because of earthquakes", "Because of a war", "Because of disease", "It was never abandoned."], e: "abandoned after a series of earthquakes." },
      { t: "mcq", q: "The train was ___ to arrive at 9, but it was late.", o: ["supposed", "suppose", "supposing", "supposedly"], e: "was supposed to = était censé." },
      { t: "fill", q: "It ___ been reported that two people were injured.", a: ["has"], e: "It has been reported that..." }
    ]
  },
  {
    id: "c1-hedging", level: "C1", skill: "vocab", minutes: 10,
    title: "Nuancer : prudence et précision",
    goal: "Exprimer des nuances fines (atténuation, probabilité, degré).",
    theory: [
      { h: "Atténuer une affirmation", p: "<i>It <b>would seem</b> that… · This <b>tends to</b> happen… · <b>Arguably</b>, … · To <b>some extent</b>… · It <b>appears</b> that…</i>" },
      { h: "Degrés de probabilité", p: "<i>bound to</i> (certain) &gt; <i>highly likely</i> &gt; <i>likely</i> &gt; <i>may well</i> &gt; <i>unlikely</i> &gt; <i>there's no chance</i>.<br><i>She's <b>bound to</b> win. It's <b>unlikely to</b> rain.</i>" },
      { h: "Adverbes de degré", p: "<b>fairly</b> (assez, positif) · <b>rather</b> (plutôt, souvent négatif) · <b>quite</b> · <b>slightly</b> (légèrement) · <b>considerably</b> · <b>somewhat</b>." }
    ],
    trap: "<b>Likely</b> se construit avec <b>to</b> : <i>He is likely to come</i> (il viendra probablement). On ne dit pas « he will likely to come ». Et <i>probably</i> se place avant le verbe principal : <i>He will <b>probably</b> come.</i>",
    examples: [
      ["The results would seem to confirm our theory.", "Les résultats sembleraient confirmer notre théorie."],
      ["Prices are likely to rise slightly next year.", "Les prix vont probablement augmenter légèrement l'an prochain."],
      ["She's bound to find a job with her experience.", "Avec son expérience, elle trouvera forcément un emploi."],
      ["To some extent, I agree with you.", "Dans une certaine mesure, je suis d'accord avec toi."]
    ],
    exercises: [
      { t: "mcq", q: "With his talent, he's ___ to succeed.", o: ["bound", "likely being", "sure being", "certainly"], e: "be bound to = être sûr de." },
      { t: "mcq", q: "It's ___ to rain tomorrow, so leave your umbrella.", o: ["unlikely", "unlike", "unlikelihood", "not likely being"], e: "unlikely to = peu probable." },
      { t: "fill", q: "Prices are ___ to increase next year. (probablement)", a: ["likely"], e: "be likely to." },
      { t: "mcq", q: "« Dans une certaine mesure » :", o: ["to some extent", "in some measure of", "at a certain measure", "for some extents"], e: "to some extent." },
      { t: "mcq", q: "Le plus prudent pour présenter une conclusion :", o: ["The data would seem to suggest that…", "The data proves totally that…", "Obviously, the data says…", "Everybody knows that…"], e: "would seem to suggest = atténuation." },
      { t: "order", fr: "Les jeunes ont tendance à utiliser leur téléphone davantage.", a: "Young people tend to use their phones more", e: "tend to + verbe." },
      { t: "mcq", q: "Sales increased ___: only 1 %.", o: ["slightly", "considerably", "dramatically", "hugely"], e: "1 % = slightly (légèrement)." },
      { t: "listen", audio: "It may well be the best solution, but arguably it's also the most expensive.", q: "Quelle est la position du locuteur ?", o: ["Nuancée : bonne solution mais chère", "Totalement contre", "Totalement pour", "Sans opinion"], e: "may well / arguably = nuance." },
      { t: "dict", audio: "This tends to happen in winter.", a: ["this tends to happen in winter"], e: "tend to = avoir tendance à." },
      { t: "read", text: "Recent research would appear to indicate that working four days a week does not necessarily reduce productivity. In fact, in several trials, output remained broadly stable, while staff reported considerably lower stress. However, the results may well differ in sectors such as healthcare.", q: "How confident are the researchers about other sectors like healthcare?", o: ["Results there may be different.", "They are certain results will be the same.", "Healthcare was the main focus.", "Productivity will definitely drop."], e: "the results may well differ in sectors such as healthcare." },
      { t: "mcq", q: "Corrigez : « He will likely to come. »", o: ["He is likely to come.", "He likely to come.", "He will be likely come.", "He is likely coming to."], e: "be likely to + base." },
      { t: "fill", q: "The film was ___ boring, to be honest. (plutôt, négatif)", a: ["rather", "quite", "a bit", "somewhat"], e: "rather = plutôt (souvent négatif)." }
    ]
  },
  {
    id: "c1-idioms", level: "C1", skill: "vocab", minutes: 10,
    title: "Expressions idiomatiques essentielles",
    goal: "Comprendre et utiliser les idiomes les plus fréquents.",
    theory: [
      { h: "Au travail", p: "<i>to be on the same page</i> (être d'accord) · <i>to think outside the box</i> (sortir des sentiers battus) · <i>to cut corners</i> (bâcler) · <i>to get the ball rolling</i> (lancer les choses) · <i>a long shot</i> (peu probable)." },
      { h: "Au quotidien", p: "<i>a piece of cake</i> (un jeu d'enfant) · <i>to break the ice</i> (briser la glace) · <i>under the weather</i> (patraque) · <i>to hit the nail on the head</i> (mettre le doigt dessus) · <i>once in a blue moon</i> (tous les 36 du mois)." },
      { h: "Décisions et difficultés", p: "<i>to sit on the fence</i> (ne pas prendre parti) · <i>to bite off more than you can chew</i> (avoir les yeux plus gros que le ventre) · <i>the last straw</i> (la goutte d'eau) · <i>to call it a day</i> (s'arrêter là)." }
    ],
    trap: "Les idiomes ne se traduisent jamais mot à mot : « il pleut des cordes » = <b>it's raining cats and dogs</b> (ou plus naturellement <i>it's pouring</i>), pas « it rains ropes ».",
    examples: [
      ["The exam was a piece of cake.", "L'examen était un jeu d'enfant."],
      ["Let's call it a day, we're all tired.", "Arrêtons-nous là, nous sommes tous fatigués."],
      ["I'm feeling a bit under the weather.", "Je me sens un peu patraque."],
      ["You've hit the nail on the head.", "Tu as mis le doigt dessus."]
    ],
    exercises: [
      { t: "mcq", q: "« C'est un jeu d'enfant » :", o: ["It's a piece of cake.", "It's a child game.", "It's a piece of bread.", "It's a kid's cake."], e: "a piece of cake." },
      { t: "mcq", q: "« I'm under the weather » signifie :", o: ["Je suis un peu malade.", "Il fait mauvais.", "Je suis dehors.", "Je suis en retard."], e: "under the weather = patraque." },
      { t: "fill", q: "It's late. Let's call it a ___. (arrêtons-nous là)", a: ["day"], e: "call it a day." },
      { t: "mcq", q: "Pour lancer une réunion :", o: ["Let's get the ball rolling.", "Let's roll the ball.", "Let's kick the bucket.", "Let's break a leg."], e: "get the ball rolling." },
      { t: "mcq", q: "« He always sits on the fence » :", o: ["Il ne prend jamais parti.", "Il est toujours assis dehors.", "Il est très prudent au volant.", "Il travaille dans le jardin."], e: "sit on the fence = rester neutre." },
      { t: "order", fr: "Il a eu les yeux plus gros que le ventre.", a: "He bit off more than he could chew", e: "bite off more than you can chew." },
      { t: "mcq", q: "« La goutte d'eau qui fait déborder le vase » :", o: ["the last straw", "the last drop of water", "the final glass", "the full vase"], e: "the last straw." },
      { t: "listen", audio: "Winning the contract is a long shot, but let's think outside the box and try.", q: "Que pense le locuteur de leurs chances ?", o: ["Elles sont faibles", "C'est gagné d'avance", "Le contrat est déjà signé", "Il refuse d'essayer"], e: "a long shot = peu probable." },
      { t: "dict", audio: "We need to be on the same page.", a: ["we need to be on the same page"], e: "be on the same page = être sur la même longueur d'onde." },
      { t: "read", text: "The new manager decided to break the ice with a team lunch. Things went well until the budget meeting, when he admitted the company had cut corners on safety. For many employees, it was the last straw: three of them resigned the following week.", q: "Why did three employees resign?", o: ["They learned that safety had been neglected.", "The team lunch went badly.", "The budget was too generous.", "The manager left the company."], e: "cut corners on safety... it was the last straw." },
      { t: "mcq", q: "« Tous les 36 du mois » :", o: ["once in a blue moon", "every 36 days", "when pigs eat", "on a red moon"], e: "once in a blue moon." },
      { t: "fill", q: "You've hit the ___ on the head! (mis le doigt dessus)", a: ["nail"], e: "hit the nail on the head." }
    ]
  },
  {
    id: "c1-register", level: "C1", skill: "reading", minutes: 12,
    title: "Registre : formel ou familier ?",
    goal: "Adapter votre anglais au contexte (e-mail officiel, ami, entretien).",
    theory: [
      { h: "Verbes formels", p: "Le formel préfère les verbes d'origine latine aux phrasal verbs : <i>find out → <b>discover</b> · ask for → <b>request</b> · get → <b>obtain / receive</b> · help → <b>assist</b> · start → <b>commence</b> · need → <b>require</b></i>." },
      { h: "Formules d'e-mail", p: "Formel : <i>I am writing to enquire about… · I would be grateful if you could… · Please do not hesitate to contact me.</i><br>Familier : <i>Just a quick note to… · Could you…? · Let me know!</i>" },
      { h: "Marques du registre", p: "Formel : pas de contractions, phrases complètes, passif fréquent. Familier : contractions, <i>gonna / wanna</i> (oral), questions directes, abréviations." }
    ],
    trap: "Un registre trop familier dans une lettre officielle (<i>Hi, I wanna know…</i>) fait mauvaise impression, mais un registre trop soutenu entre collègues paraît froid. En cas de doute au travail, visez le <b>neutre-poli</b> : <i>Could you please…?</i>",
    examples: [
      ["I would be grateful if you could send me the details.", "Je vous serais reconnaissant de bien vouloir m'envoyer les détails."],
      ["Please do not hesitate to contact me.", "N'hésitez pas à me contacter."],
      ["Just a quick note to say thanks!", "Juste un petit mot pour te remercier !"],
      ["Further information can be obtained from reception.", "Des informations complémentaires sont disponibles à l'accueil."]
    ],
    exercises: [
      { t: "mcq", q: "Version formelle de « find out » :", o: ["discover", "get out", "look up", "check out"], e: "find out → discover / ascertain." },
      { t: "mcq", q: "Version formelle de « Can you send me…? » :", o: ["I would be grateful if you could send me…", "Send me…", "Wanna send me…?", "You can send me…"], e: "I would be grateful if you could..." },
      { t: "fill", q: "Please do not ___ to contact me. (hésitez)", a: ["hesitate"], e: "Please do not hesitate to contact me." },
      { t: "mcq", q: "Version formelle de « help » :", o: ["assist", "give a hand", "back up", "help out"], e: "help → assist." },
      { t: "mcq", q: "Quelle phrase convient à une lettre officielle ?", o: ["I am writing to enquire about the position.", "Hey, what's up with the job?", "Just wondering about the job thing.", "I wanna ask about the job."], e: "I am writing to enquire about..." },
      { t: "order", fr: "Je vous serais reconnaissant de bien vouloir me répondre.", a: "I would be grateful if you could reply", e: "Formule formelle de demande." },
      { t: "fill", q: "Version formelle : « We need your signature » → Your signature is ___.", a: ["required"], e: "need → require (passif : is required)." },
      { t: "listen", audio: "Hey Sam, just a quick note to say the meeting's moved to three. Let me know if that's OK!", q: "Quel est le registre de ce message ?", o: ["Familier, entre collègues", "Très formel", "Juridique", "Publicitaire"], e: "Hey, just a quick note, let me know = familier." },
      { t: "dict", audio: "I look forward to your reply.", a: ["i look forward to your reply"], e: "Clôture formelle." },
      { t: "read", text: "Dear Sir or Madam,\nI am writing to complain about the delay in the delivery of my order (ref. 4471). Although I was assured that the goods would arrive within five working days, I have yet to receive them three weeks later. I would therefore be grateful if you could issue a full refund.\nYours faithfully,\nA. Kamara", q: "What does A. Kamara request?", o: ["A full refund", "A faster delivery", "A new product", "A phone call"], e: "I would be grateful if you could issue a full refund." },
      { t: "read", text: "Dear Sir or Madam,\nI am writing to complain about the delay in the delivery of my order (ref. 4471). Although I was assured that the goods would arrive within five working days, I have yet to receive them three weeks later. I would therefore be grateful if you could issue a full refund.\nYours faithfully,\nA. Kamara", q: "What does « I have yet to receive them » mean?", o: ["I still haven't received them.", "I have just received them.", "I will receive them soon.", "I have received them already."], e: "have yet to = ne pas encore avoir." },
      { t: "mcq", q: "Clôture d'une lettre commençant par « Dear Sir or Madam » :", o: ["Yours faithfully,", "Cheers,", "Love,", "See you,"], e: "Dear Sir or Madam → Yours faithfully (UK)." }
    ]
  }
);

Object.assign(CA.LESSON_ICONS, {
  "c1-cleft": "🔦", "c1-participles": "✒️", "c1-impersonal": "📰", "c1-hedging": "🎚️", "c1-idioms": "🦜", "c1-register": "🎩"
});
