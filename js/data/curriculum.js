/* Programme : ordre pédagogique des leçons par niveau + exercices complémentaires des leçons d'origine.
   Les exercices sont AJOUTÉS à la fin (les références du carnet d'erreurs restent valables). */
window.CA = window.CA || {};

CA.CURRICULUM = {
  A1: ["a1-be", "a1-possessives", "a1-present", "a1-have", "a1-articles", "a1-there", "a1-wh", "a1-can", "a1-prepositions", "a1-everyday"],
  A2: ["a2-past", "a2-past-questions", "a2-continuous", "a2-past-continuous", "a2-compare", "a2-adverbs", "a2-quantities", "a2-future", "a2-verb-patterns", "a2-obligation"],
  B1: ["b1-perfect", "b1-for-since", "b1-past-perfect", "b1-used-to", "b1-modals", "b1-conditionals", "b1-countable", "b1-gerund-inf", "b1-linkers", "b1-functional"],
  B2: ["b2-passive", "b2-causative", "b2-reported", "b2-relative", "b2-third-conditional", "b2-deduction", "b2-future-advanced", "b2-phrasal", "b2-collocations", "b2-argue"],
  C1: ["c1-conditionals", "c1-wish", "c1-inversion", "c1-cleft", "c1-participles", "c1-impersonal", "c1-hedging", "c1-false-friends", "c1-idioms", "c1-register"]
};

CA.LESSON_EXTRA = {
  "a1-be": [
    { t: "mcq", q: "« Ils n'ont pas raison » :", o: ["They aren't right.", "They haven't right.", "They don't have right.", "They isn't right."], e: "avoir raison = be right." },
    { t: "fill", q: "___ your parents at home? (question)", a: ["are"], e: "Are your parents...?" },
    { t: "read", text: "Hello! My name is Awa. I'm 19 and I'm a student in Dakar. My best friend is Lina. She isn't a student; she's a nurse. We are both very busy, but we are happy.", q: "What is Lina's job?", o: ["She's a nurse.", "She's a student.", "She's a teacher.", "She isn't working."], e: "she's a nurse." },
    { t: "listen", audio: "I'm not tired, I'm just hungry.", q: "Comment se sent la personne ?", o: ["Elle a faim", "Elle est fatiguée", "Elle a froid", "Elle est triste"], e: "I'm hungry = j'ai faim." }
  ],
  "a1-present": [
    { t: "fill", q: "She ___ to work by bus. (go)", a: ["goes"], e: "go → goes." },
    { t: "mcq", q: "I'm ___ late for work. (jamais)", o: ["never", "ever", "always not", "not never"], e: "be + adverbe de fréquence : I'm never late." },
    { t: "read", text: "Koffi is a taxi driver in Lomé. He starts work at 6 am and finishes at 4 pm. He doesn't work on Sundays. In the evening, he usually plays football with his friends.", q: "What does Koffi usually do in the evening?", o: ["He plays football.", "He drives his taxi.", "He goes to bed.", "He works late."], e: "he usually plays football." },
    { t: "dict", audio: "He doesn't work on Sundays.", a: ["he doesn't work on sundays", "he does not work on sundays"], e: "doesn't + base verbale." }
  ],
  "a1-articles": [
    { t: "mcq", q: "I want to be ___ engineer.", o: ["an", "a", "the", "—"], e: "Son voyelle → an ; les métiers prennent un article." },
    { t: "mcq", q: "« J'aime la musique » (en général) :", o: ["I love music.", "I love the music.", "I love a music.", "I love musics."], e: "Sens général → pas d'article." },
    { t: "fill", q: "Two ___ are playing in the garden. (child, pluriel)", a: ["children"], e: "child → children." },
    { t: "listen", audio: "There's an orange and two bananas on the table.", q: "Qu'y a-t-il sur la table ?", o: ["Une orange et deux bananes", "Deux oranges et une banane", "Trois bananes", "Une pomme et une orange"], e: "an orange and two bananas." }
  ],
  "a1-there": [
    { t: "mcq", q: "___ any shops near your house?", o: ["Are there", "Is there", "There are", "Have there"], e: "Question au pluriel → Are there." },
    { t: "fill", q: "There ___ a problem with my phone.", a: ["is", "'s"], e: "Singulier → there is." },
    { t: "read", text: "My street is quiet. There is a small supermarket, a bakery and a school. There aren't any restaurants, but there is a nice café on the corner.", q: "What is NOT in the street?", o: ["Restaurants", "A bakery", "A café", "A school"], e: "There aren't any restaurants." },
    { t: "dict", audio: "There are three bedrooms.", a: ["there are three bedrooms", "there are 3 bedrooms"], e: "There are + pluriel." }
  ],
  "a2-past": [
    { t: "fill", q: "We ___ to the beach last Sunday. (go)", a: ["went"], e: "go → went." },
    { t: "mcq", q: "I ___ my keys two days ago.", o: ["lost", "have lost", "lose", "was lose"], e: "Moment précis passé (ago) → prétérit." },
    { t: "read", text: "Yesterday was a bad day for Ali. He woke up late, missed the bus and arrived at the office at ten. Then he forgot his laptop at home. In the evening, he went to bed at nine.", q: "Why did Ali arrive late?", o: ["He woke up late and missed the bus.", "His car broke down.", "He forgot his laptop.", "He went to bed late."], e: "He woke up late, missed the bus." },
    { t: "listen", audio: "We stayed in a small hotel and visited the old town.", q: "Où ont-ils dormi ?", o: ["Dans un petit hôtel", "Chez des amis", "Dans une auberge", "En camping"], e: "We stayed in a small hotel." }
  ],
  "a2-continuous": [
    { t: "mcq", q: "Listen! Someone ___ at the door.", o: ["is knocking", "knocks", "knock", "knocked"], e: "Action en ce moment → présent continu." },
    { t: "mcq", q: "I ___ this coffee. It's delicious.", o: ["love", "am loving", "loving", "am love"], e: "love = verbe d'état → présent simple." },
    { t: "fill", q: "What ___ you doing right now?", a: ["are"], e: "What are you doing?" },
    { t: "dict", audio: "She is working from home today.", a: ["she is working from home today", "she's working from home today"], e: "Présent continu." }
  ],
  "a2-compare": [
    { t: "fill", q: "Lagos is ___ than Accra. (big)", a: ["bigger"], e: "big → bigger (double consonne)." },
    { t: "mcq", q: "This is the ___ day of my life!", o: ["best", "better", "goodest", "most good"], e: "good → better → the best." },
    { t: "mcq", q: "My brother is not ___ tall ___ me.", o: ["as / as", "so / than", "more / than", "as / than"], e: "not as ... as." },
    { t: "read", text: "The red phone costs $300 and the black phone costs $450. The black one has a better camera, but the red one is lighter and its battery lasts longer.", q: "Which statement is true?", o: ["The red phone is cheaper.", "The red phone has a better camera.", "The black phone is lighter.", "Both cost the same."], e: "$300 < $450 → the red phone is cheaper." }
  ],
  "a2-future": [
    { t: "mcq", q: "Look at those clouds! It ___ rain.", o: ["is going to", "will", "rains", "is raining to"], e: "Prévision basée sur un indice → going to." },
    { t: "mcq", q: "The phone is ringing. — I ___ answer it!", o: ["'ll", "'m going to", "answer", "am answering to"], e: "Décision spontanée → will." },
    { t: "fill", q: "I'm ___ my grandparents tomorrow. (visit, projet arrangé)", a: ["visiting"], e: "Rendez-vous prévu → présent continu." },
    { t: "listen", audio: "We're going to move to Abuja next year because of my new job.", q: "Pourquoi déménagent-ils ?", o: ["Pour un nouveau travail", "Pour les études", "Pour la famille", "Pour le climat"], e: "because of my new job." }
  ],
  "b1-perfect": [
    { t: "mcq", q: "I ___ that film. Let's watch something else.", o: ["have already seen", "already saw yesterday", "see already", "had seen yet"], e: "Expérience au résultat présent → present perfect." },
    { t: "fill", q: "Have you ___ been to Morocco? (déjà, dans une question)", a: ["ever"], e: "Have you ever been...?" },
    { t: "mcq", q: "She ___ her job last year.", o: ["changed", "has changed", "has change", "changes"], e: "last year = moment précis → prétérit." },
    { t: "read", text: "Hi Mum! We've just arrived in Cape Town. The flight was long, but we've already been to the beach. We haven't seen Table Mountain yet; we're going tomorrow.", q: "What haven't they done yet?", o: ["Seen Table Mountain", "Gone to the beach", "Arrived in Cape Town", "Taken the flight"], e: "We haven't seen Table Mountain yet." }
  ],
  "b1-modals": [
    { t: "mcq", q: "You ___ be 18 to vote here. It's the law.", o: ["have to", "should", "might", "could"], e: "Obligation légale → have to / must." },
    { t: "mcq", q: "I'm not sure. It ___ be true.", o: ["might", "must", "has to", "should to"], e: "Possibilité → might." },
    { t: "fill", q: "When I was young, I ___ swim very fast. (pouvais)", a: ["could"], e: "Capacité passée → could." },
    { t: "listen", audio: "You don't need to bring anything, but you could bring a dessert if you like.", q: "Que suggère la personne ?", o: ["Apporter un dessert, si on veut", "Apporter des boissons obligatoirement", "Ne rien apporter du tout", "Venir plus tôt"], e: "you could bring a dessert if you like." }
  ],
  "b1-conditionals": [
    { t: "mcq", q: "If it rains tomorrow, we ___ at home.", o: ["will stay", "would stay", "stay will", "stayed"], e: "Réel futur → if + présent, will." },
    { t: "mcq", q: "If I ___ you, I would accept the offer.", o: ["were", "am", "would be", "will be"], e: "Hypothèse : If I were you." },
    { t: "fill", q: "If I had more money, I ___ travel more.", a: ["would", "'d"], e: "2e conditionnel → would." },
    { t: "read", text: "Our shop offers free delivery if you spend more than 50 euros. If you are not satisfied, you can return the product within 30 days. If you became a member, you would get 10 % off every order.", q: "How can you get free delivery?", o: ["By spending more than 50 euros", "By becoming a member", "By returning a product", "By ordering within 30 days"], e: "free delivery if you spend more than 50 euros." }
  ],
  "b1-countable": [
    { t: "mcq", q: "Can you give me some ___ about the hotel?", o: ["information", "informations", "an information", "many information"], e: "information est indénombrable." },
    { t: "mcq", q: "There were too ___ people at the concert.", o: ["many", "much", "a lot", "little"], e: "people → many." },
    { t: "fill", q: "We have very ___ time left. Hurry up! (peu)", a: ["little"], e: "Indénombrable, peu → little." },
    { t: "dict", audio: "I need some advice.", a: ["i need some advice"], e: "advice : indénombrable." }
  ],
  "b2-passive": [
    { t: "mcq", q: "The new hospital ___ next year.", o: ["will be built", "will build", "is building", "will be build"], e: "Passif futur : will be + participe." },
    { t: "fill", q: "The thieves have ___ arrested. (été)", a: ["been"], e: "Present perfect passif : have been arrested." },
    { t: "mcq", q: "My car ___ when I came out of the shop.", o: ["was being towed", "was towing", "towed", "has towed"], e: "Passif continu passé : was being + participe." },
    { t: "read", text: "Coffee is grown in more than 50 countries. The beans are picked by hand, then they are dried in the sun. After that, they are exported to roasters around the world, where they are roasted and packed.", q: "What happens after the beans are dried?", o: ["They are exported.", "They are picked.", "They are grown.", "They are drunk."], e: "After that, they are exported." }
  ],
  "b2-reported": [
    { t: "mcq", q: "She said she ___ tired.", o: ["was", "is being", "will", "has"], e: "Discours indirect : is → was." },
    { t: "mcq", q: "He asked me where I ___.", o: ["lived", "did I live", "do I live", "I lived did"], e: "Question indirecte : ordre sujet + verbe." },
    { t: "fill", q: "« Don't be late! » → She told me ___ to be late.", a: ["not"], e: "told me not to + verbe." },
    { t: "listen", audio: "The manager told us that the office would be closed on Monday.", q: "Qu'a dit le responsable ?", o: ["Le bureau sera fermé lundi", "La réunion est lundi", "Il part lundi", "Le bureau ouvre lundi"], e: "the office would be closed on Monday." }
  ],
  "b2-relative": [
    { t: "mcq", q: "The woman ___ car was stolen called the police.", o: ["whose", "who", "which", "whom"], e: "Possession → whose." },
    { t: "mcq", q: "That's the restaurant ___ we met.", o: ["where", "which", "who", "whose"], e: "Lieu → where." },
    { t: "fill", q: "The book ___ you lent me was great. (que)", a: ["that", "which"], e: "Objet → that / which (ou rien)." },
    { t: "read", text: "Nelson Mandela, who spent 27 years in prison, became South Africa's first Black president in 1994. Robben Island, where he was held for 18 of those years, is now a museum which welcomes thousands of visitors.", q: "What is Robben Island today?", o: ["A museum", "A prison", "A president's home", "A hotel"], e: "is now a museum." }
  ],
  "b2-phrasal": [
    { t: "mcq", q: "Can you ___ the music? It's too loud.", o: ["turn down", "turn up", "turn on", "turn over"], e: "turn down = baisser." },
    { t: "mcq", q: "I'll ___ the meaning in a dictionary.", o: ["look up", "look after", "look for", "look into"], e: "look up = chercher (une info)." },
    { t: "fill", q: "The meeting was called ___ because the boss was ill. (annulée)", a: ["off"], e: "call off = annuler." },
    { t: "dict", audio: "I ran out of money.", a: ["i ran out of money"], e: "run out of = être à court de." }
  ],
  "c1-conditionals": [
    { t: "mcq", q: "If I had studied medicine, I ___ a doctor now.", o: ["would be", "would have been", "will be", "had been"], e: "Mixte : passé → conséquence présente." },
    { t: "mcq", q: "___ you need any help, just call me.", o: ["Should", "Would", "Had", "Were to be"], e: "Should you need = If you need (formel)." },
    { t: "fill", q: "___ it not been for your help, I would have failed. (Sans)", a: ["had"], e: "Had it not been for..." },
    { t: "read", text: "Had the government invested in renewable energy twenty years ago, the country would not be facing such severe power cuts today. Were it to act now, experts say, the situation could improve within a decade.", q: "According to experts, what could happen if the government acted now?", o: ["The situation could improve within ten years.", "Power cuts would end immediately.", "Nothing would change.", "Energy would become more expensive."], e: "the situation could improve within a decade." }
  ],
  "c1-inversion": [
    { t: "mcq", q: "Not only ___ late, but he also forgot the documents.", o: ["was he", "he was", "did he was", "he did"], e: "Not only + inversion." },
    { t: "mcq", q: "Rarely ___ such a beautiful sunset.", o: ["have I seen", "I have seen", "I saw", "did I saw"], e: "Rarely + inversion." },
    { t: "fill", q: "Under no circumstances ___ you open this door. (should)", a: ["should"], e: "Under no circumstances should you..." },
    { t: "listen", audio: "Little did they know that the company was about to close.", q: "Que signifie la phrase ?", o: ["Ils ignoraient que l'entreprise allait fermer", "Ils savaient que l'entreprise fermait", "L'entreprise était petite", "Ils ont fermé l'entreprise"], e: "Little did they know = ils étaient loin de se douter." }
  ],
  "c1-false-friends": [
    { t: "mcq", q: "« I'm sensible » signifie :", o: ["Je suis raisonnable.", "Je suis sensible.", "Je suis sensé partir.", "Je suis susceptible."], e: "sensible = raisonnable ; sensible (FR) = sensitive." },
    { t: "mcq", q: "« Une librairie » :", o: ["a bookshop", "a library", "a bookery", "a librairy"], e: "library = bibliothèque." },
    { t: "fill", q: "« Il a été blessé » → He was ___. (hurt)", a: ["injured", "hurt", "wounded"], e: "blessé = injured / hurt ; blessed = béni." },
    { t: "read", text: "During the meeting, Paul actually admitted that the figures were wrong. Eventually, after a long discussion, the board agreed to delay the project until the next semester.", q: "What does « eventually » mean here?", o: ["Finalement", "Éventuellement", "Évidemment", "Actuellement"], e: "eventually = finalement." }
  ],
  "c1-wish": [
    { t: "mcq", q: "I wish I ___ more time to read.", o: ["had", "have", "would have", "will have"], e: "Regret présent → wish + prétérit." },
    { t: "mcq", q: "I wish I ___ said that. I regret it.", o: ["hadn't", "didn't", "wouldn't", "haven't"], e: "Regret passé → wish + past perfect." },
    { t: "fill", q: "It's high time we ___ home. (go)", a: ["went"], e: "It's high time + prétérit." },
    { t: "dict", audio: "If only I had listened to you.", a: ["if only i had listened to you", "if only i'd listened to you"], e: "If only + past perfect." }
  ]
};

/* Applique les exercices supplémentaires puis réordonne CA.LESSONS selon le programme. */
(function () {
  CA.LESSONS.forEach(l => {
    const extra = CA.LESSON_EXTRA[l.id];
    if (extra && !l._extended) { l.exercises = l.exercises.concat(extra); l._extended = true; }
  });
  const rank = {};
  CA.LEVELS.forEach(lv => (CA.CURRICULUM[lv] || []).forEach((id, i) => { rank[id] = CA.LEVELS.indexOf(lv) * 100 + i; }));
  CA.LESSONS.sort((a, b) => {
    const ra = rank[a.id] !== undefined ? rank[a.id] : CA.LEVELS.indexOf(a.level) * 100 + 99;
    const rb = rank[b.id] !== undefined ? rank[b.id] : CA.LEVELS.indexOf(b.level) * 100 + 99;
    return ra - rb;
  });
})();
