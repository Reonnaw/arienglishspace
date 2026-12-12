import type { Module } from "./types";

export const general: Module[] = [
  {
    id: "m1",
    track: "general",
    title: "Everyday Greetings & Introductions",
    description: "Learn how to greet people, introduce yourself, and start simple conversations.",
    level: "Basic",
    skill: "Speaking",
    lessons: [
      {
        id: "m1-1",
        title: "Saying Hello and Goodbye",
        minutes: 10,
        goal: "Greet people politely at different times of day and say goodbye naturally.",
        hint: "Pakai \"Good morning\" sampai jam 12 siang, \"Good afternoon\" sampai sore, dan \"Good evening\" saat malam. \"Good night\" hanya untuk pamit tidur atau pulang malam.",
        sections: [
          {
            heading: "Formal and informal greetings",
            body: "English has greetings for friends (informal) and for teachers, bosses, or strangers (formal). When you are not sure, choose the formal one. It is always polite.\n\nAfter a greeting, people usually ask \"How are you?\". This is a friendly habit, not a real question about your health. A short answer is enough.",
            examples: [
              "Informal: Hi! / Hey! / What's up?",
              "Formal: Good morning. / Good afternoon. / Hello, nice to meet you.",
              "A: How are you? — B: I'm fine, thanks. And you?",
              "A: How's it going? — B: Pretty good!",
            ],
          },
          {
            heading: "Saying goodbye",
            body: "To end a conversation, use a short closing phrase. You can add a wish for the other person.",
            examples: [
              "See you later! / See you tomorrow!",
              "Bye! Take care.",
              "It was nice talking to you.",
              "Have a nice day!",
            ],
          },
        ],
        listen: {
          title: "A morning greeting",
          script: "Good morning, Mrs. Lee! How are you today? I'm fine, thank you, Dina. And you? I'm great, thanks. Have a nice day! You too. See you later!",
        },
        quiz: [
          { q: "It is 8 a.m. You meet your teacher. What do you say?", options: ["Good night!", "Good morning!", "Good evening!", "What's up, bro?"], answer: 1, why: "\"Good morning\" is used before noon, and it is polite for a teacher." },
          { q: "Your friend asks, \"How's it going?\" Which answer is natural?", options: ["Pretty good, thanks!", "I am going to school.", "It goes by bus.", "Good night."], answer: 0, why: "\"How's it going?\" means \"How are you?\". \"Pretty good\" answers it." },
          { q: "Which greeting is the most formal?", options: ["Hey!", "What's up?", "Good afternoon.", "Yo!"], answer: 2, why: "\"Good afternoon\" works in any formal situation." },
          { q: "You leave a friend's house at 10 p.m. to go home and sleep. What do you say?", options: ["Good morning!", "Good night!", "Good afternoon!", "Hello!"], answer: 1, why: "\"Good night\" is a goodbye at night, not a hello." },
        ],
      },
      {
        id: "m1-2",
        title: "Introducing Yourself",
        minutes: 12,
        goal: "Say your name, where you are from, and what you do in three or four sentences.",
        hint: "Untuk memperkenalkan diri, cukup 3 hal: nama, asal, dan pekerjaan/sekolah. Gunakan \"I'm\" (I am) dan \"I'm from\".",
        sections: [
          {
            heading: "The basic pattern",
            body: "A simple self-introduction answers three questions: Who are you? Where are you from? What do you do? Use \"I'm\" (= I am) for your name and job, and \"I'm from\" for your city or country.",
            examples: [
              "Hi, I'm Rina. I'm from Bandung.",
              "I'm a student at a university. I study accounting.",
              "I work as a nurse in a hospital.",
              "Nice to meet you! — Nice to meet you, too.",
            ],
          },
          {
            heading: "Asking about other people",
            body: "A conversation goes both ways. After you talk about yourself, ask the other person a question.",
            examples: [
              "What's your name?",
              "Where are you from?",
              "What do you do? (= What is your job?)",
              "How about you?",
            ],
          },
        ],
        task: {
          kind: "Speaking",
          prompt: "Introduce yourself out loud in 30 seconds. Say your name, where you are from, what you do, and one hobby.",
          model: "Hi, I'm Budi. I'm from Surabaya, but now I live in Jakarta. I'm a university student, and I study computer science. In my free time, I like playing badminton. Nice to meet you!",
          checklist: ["I said my name", "I said where I am from", "I said what I do", "I added one hobby", "I spoke slowly and clearly"],
        },
        quiz: [
          { q: "Choose the correct sentence.", options: ["I from Medan.", "I'm from Medan.", "I am come from Medan.", "Me from Medan."], answer: 1, why: "The pattern is \"I'm from + place\"." },
          { q: "\"What do you do?\" asks about your…", options: ["hobby", "job", "address", "age"], answer: 1, why: "\"What do you do?\" means \"What is your job?\"." },
          { q: "Someone says \"Nice to meet you.\" The best reply is:", options: ["Yes, I do.", "Nice to meet you, too.", "I'm fine.", "Goodbye."], answer: 1, why: "We repeat the phrase and add \"too\"." },
          { q: "Choose the correct sentence.", options: ["I'm a student.", "I'm student.", "I student.", "I a student."], answer: 0, why: "Use \"a\" before a singular job: I'm a student, I'm a teacher." },
        ],
      },
    ],
  },
  {
    id: "m2",
    track: "general",
    title: "Numbers, Dates & Shopping",
    description: "Master numbers, prices, dates, and common shopping phrases.",
    level: "Basic",
    skill: "Vocabulary",
    lessons: [
      {
        id: "m2-1",
        title: "Numbers, Prices and Dates",
        minutes: 12,
        goal: "Say prices and dates correctly and hear the difference between 13 and 30.",
        hint: "Perhatikan tekanan suara: thir-TEEN (13) tekanan di akhir, THIR-ty (30) tekanan di awal.",
        sections: [
          {
            heading: "-teen or -ty?",
            body: "13–19 end in -teen and have the stress at the end: thir-TEEN, four-TEEN. 30, 40, 50… end in -ty and have the stress at the beginning: THIR-ty, FOR-ty. Listening tests love this difference.",
            examples: ["13 thirteen — 30 thirty", "15 fifteen — 50 fifty", "18 eighteen — 80 eighty"],
          },
          {
            heading: "Saying prices",
            body: "For dollars and cents, you can say both numbers or just the numbers. For big numbers, read groups of hundreds and thousands.",
            examples: [
              "$4.99 — four ninety-nine / four dollars and ninety-nine cents",
              "Rp25.000 — twenty-five thousand rupiah",
              "1,250 — one thousand, two hundred and fifty",
            ],
          },
          {
            heading: "Saying dates",
            body: "For dates, use ordinal numbers: first, second, third, fourth… We write \"5 March\" or \"March 5\", but we say \"the fifth of March\" or \"March fifth\". Years are usually read in pairs.",
            examples: ["1st first, 2nd second, 3rd third, 21st twenty-first", "17 August — the seventeenth of August", "1998 — nineteen ninety-eight; 2026 — twenty twenty-six"],
          },
        ],
        listen: {
          title: "Numbers practice",
          script: "The ticket costs fifteen dollars. The bus leaves at four fifty. My birthday is on the thirteenth of May. The shop opens on the thirtieth of June.",
        },
        quiz: [
          { q: "How do you say 21st?", options: ["twenty-one", "twenty-first", "twentieth-one", "twenty-oneth"], answer: 1, why: "Dates use ordinals: twenty-first." },
          { q: "Which number has the stress at the END?", options: ["40", "14", "70", "90"], answer: 1, why: "-teen numbers (13–19) are stressed at the end: four-TEEN." },
          { q: "How do people usually say the year 2026?", options: ["two zero two six", "twenty twenty-six", "two thousand twenty-sixth", "twenty-six twenty"], answer: 1, why: "Years are usually read in pairs: twenty twenty-six." },
          { q: "In the listening, when does the shop open?", options: ["13 June", "30 June", "13 May", "30 May"], answer: 1, why: "The speaker says \"the thirtieth of June\"." },
        ],
      },
      {
        id: "m2-2",
        title: "At the Shop",
        minutes: 10,
        goal: "Ask for items, sizes, and prices, and pay politely.",
        hint: "\"How much is it?\" untuk satu barang, \"How much are they?\" untuk lebih dari satu.",
        sections: [
          {
            heading: "Useful phrases for customers",
            body: "Most shopping conversations follow the same steps: ask for something, check the size or colour, ask the price, and pay.",
            examples: [
              "Excuse me, do you have this in a medium?",
              "Can I try it on?",
              "How much is this jacket? / How much are these shoes?",
              "I'll take it. / Can I pay by card?",
            ],
          },
          {
            heading: "What the shop assistant says",
            body: "Learn the phrases you will hear, too, so you can answer quickly.",
            examples: ["Can I help you?", "The fitting room is over there.", "That's 150,000 rupiah, please.", "Would you like a bag?"],
          },
        ],
        listen: {
          title: "Buying a T-shirt",
          script: "Can I help you? Yes, please. Do you have this T-shirt in blue? Yes, we do. What size are you? Medium, please. How much is it? It's twelve dollars. Great, I'll take it. Can I pay by card? Of course.",
        },
        quiz: [
          { q: "You want to know the price of two shirts. You ask:", options: ["How much is they?", "How much are they?", "How many are they?", "How much it is?"], answer: 1, why: "Plural items take \"are\": How much are they?" },
          { q: "\"Can I try it on?\" means you want to…", options: ["buy it now", "put it on to check the size", "return it", "ask the price"], answer: 1, why: "\"Try on\" = put on clothes to check if they fit." },
          { q: "In the listening, what size does the customer want?", options: ["Small", "Medium", "Large", "Extra large"], answer: 1, why: "The customer says \"Medium, please.\"" },
          { q: "Which sentence means you decide to buy something?", options: ["I'll take it.", "I'll take a look.", "I'm just looking.", "Can I help you?"], answer: 0, why: "\"I'll take it\" = I'll buy it." },
        ],
      },
    ],
  },
  {
    id: "m3",
    track: "general",
    title: "Talking About Routines",
    description: "Describe your daily routine using present simple tense and adverbs of frequency.",
    level: "Basic",
    skill: "Grammar",
    lessons: [
      {
        id: "m3-1",
        title: "Present Simple: Daily Habits",
        minutes: 12,
        goal: "Use the present simple, including -s for he/she/it, to describe habits.",
        hint: "Kalau subjeknya he, she, it (orang ketiga tunggal), kata kerja ditambah -s/-es: She works, He watches.",
        sections: [
          {
            heading: "Form",
            body: "Use the present simple for habits, routines, and facts. With I, you, we, they, use the base verb. With he, she, it, add -s or -es.\n\nFor negatives and questions, use do/does. After does or doesn't, the verb has no -s.",
            examples: [
              "I wake up at 6 a.m. / She wakes up at 6 a.m.",
              "He watches TV. (watch → watches, go → goes, study → studies)",
              "They don't drink coffee. / He doesn't drink coffee.",
              "Do you work on Saturdays? / Does she live near here?",
            ],
          },
          {
            heading: "Common mistake",
            body: "Never put -s on the verb after \"does\" or \"doesn't\". The -s is already in \"does\".",
            examples: ["✗ She doesn't works. → ✓ She doesn't work.", "✗ Does he plays football? → ✓ Does he play football?"],
          },
        ],
        quiz: [
          { q: "My sister ___ to work by train.", options: ["go", "goes", "going", "is go"], answer: 1, why: "\"My sister\" = she, so add -es: goes." },
          { q: "___ your parents live in Jakarta?", options: ["Does", "Do", "Are", "Is"], answer: 1, why: "\"Your parents\" = they, so use \"Do\"." },
          { q: "Choose the correct sentence.", options: ["He don't like tea.", "He doesn't likes tea.", "He doesn't like tea.", "He not like tea."], answer: 2, why: "He + doesn't + base verb." },
          { q: "What is the he/she form of \"study\"?", options: ["studys", "studies", "studyes", "studing"], answer: 1, why: "Consonant + y → change y to i and add -es." },
        ],
      },
      {
        id: "m3-2",
        title: "How Often? Adverbs of Frequency",
        minutes: 10,
        goal: "Say how often you do things with always, usually, sometimes, never, and more.",
        hint: "Adverb seperti always/never diletakkan SEBELUM kata kerja utama, tapi SETELAH \"be\" (am/is/are).",
        sections: [
          {
            heading: "From always to never",
            body: "Adverbs of frequency show how often something happens: always (100%) → usually → often → sometimes → rarely → never (0%).",
            examples: ["I always brush my teeth before bed.", "We sometimes eat out on Fridays.", "She never drinks soda."],
          },
          {
            heading: "Word order",
            body: "Put the adverb before the main verb, but after am/is/are.",
            examples: ["I usually walk to school. (before the verb)", "He is always late. (after is)", "Do you often cook? (questions: after the subject)"],
          },
        ],
        read: {
          title: "Tono's day",
          text: "Tono is a bus driver. He always gets up at 4:30 a.m. He usually has fried rice for breakfast, but he sometimes just drinks coffee. He starts work at 5:30. He is never late. After work, he often plays football with his neighbours. He rarely watches TV at night because he is tired.",
        },
        quiz: [
          { q: "Choose the correct word order.", options: ["She late is always.", "She always is late.", "She is always late.", "Always she late is."], answer: 2, why: "Adverb goes after \"be\": is always." },
          { q: "Which adverb means 0%?", options: ["rarely", "sometimes", "never", "often"], answer: 2, why: "\"Never\" = 0% of the time." },
          { q: "According to the text, what does Tono usually eat for breakfast?", options: ["Bread", "Fried rice", "Nothing", "Noodles"], answer: 1, why: "\"He usually has fried rice for breakfast.\"" },
          { q: "Why does Tono rarely watch TV?", options: ["He has no TV.", "He plays football at night.", "He is tired.", "He works at night."], answer: 2, why: "\"…because he is tired.\"" },
        ],
      },
    ],
  },
  {
    id: "m4",
    track: "general",
    title: "Past Tense Storytelling",
    description: "Practice past simple and past continuous to tell stories about your experiences.",
    level: "Intermediate",
    skill: "Grammar",
    lessons: [
      {
        id: "m4-1",
        title: "Past Simple: Finished Actions",
        minutes: 12,
        goal: "Use regular and common irregular past forms to talk about yesterday, last week, and more.",
        hint: "Kata kerja beraturan +ed (worked), tapi banyak yang tidak beraturan (go → went). Setelah \"did/didn't\", kata kerja kembali ke bentuk dasar.",
        sections: [
          {
            heading: "Regular and irregular verbs",
            body: "Use the past simple for finished actions at a specific time in the past (yesterday, last year, in 2020). Regular verbs add -ed. Irregular verbs have their own forms. You must memorise them.",
            examples: ["work → worked, visit → visited, stop → stopped", "go → went, eat → ate, see → saw, buy → bought, have → had", "I visited Bali last year. We ate seafood every day."],
          },
          {
            heading: "Negatives and questions",
            body: "Use did/didn't + base verb for every subject.",
            examples: ["I didn't go to work yesterday.", "Did you see the match? — Yes, I did.", "✗ Did you went? → ✓ Did you go?"],
          },
        ],
        quiz: [
          { q: "Last weekend we ___ a movie.", options: ["see", "saw", "seen", "seed"], answer: 1, why: "\"See\" is irregular: see → saw." },
          { q: "She didn't ___ breakfast this morning.", options: ["had", "has", "have", "having"], answer: 2, why: "After didn't, use the base verb: have." },
          { q: "Which is the past form of \"buy\"?", options: ["buyed", "bought", "brought", "buys"], answer: 1, why: "buy → bought (brought is the past of bring)." },
          { q: "Choose the correct question.", options: ["Did you went home?", "Did you go home?", "Do you went home?", "You did go home?"], answer: 1, why: "Did + subject + base verb." },
        ],
      },
      {
        id: "m4-2",
        title: "Past Continuous: Setting the Scene",
        minutes: 12,
        goal: "Combine past continuous and past simple to tell a short story.",
        hint: "Past continuous (was/were + -ing) = kegiatan yang sedang berlangsung, lalu \"diganggu\" kejadian singkat dalam past simple.",
        sections: [
          {
            heading: "Was/were + -ing",
            body: "Use the past continuous for an action in progress at a moment in the past. It sets the background of a story.",
            examples: ["At 8 p.m. I was cooking dinner.", "They were playing outside when it started to rain."],
          },
          {
            heading: "When and while",
            body: "Use the past continuous for the longer background action and the past simple for the short action that interrupts it. \"While\" usually goes with the long action, \"when\" with the short one.",
            examples: ["I was walking home when I saw an old friend.", "While she was sleeping, the phone rang."],
          },
        ],
        read: {
          title: "A rainy day",
          text: "Last Saturday I was waiting for the bus when it started to rain heavily. I didn't have an umbrella, so I ran into a small café. While I was drinking hot tea, a woman sat next to me. She was my old classmate from primary school! We talked for two hours and completely forgot about the rain.",
        },
        quiz: [
          { q: "I ___ TV when the lights went out.", options: ["watched", "was watching", "am watching", "watch"], answer: 1, why: "The long background action uses past continuous." },
          { q: "While they ___ dinner, someone knocked on the door.", options: ["were having", "had", "was having", "have"], answer: 0, why: "\"They\" takes \"were\", and \"while\" introduces the long action." },
          { q: "In the story, what was the writer doing when it started to rain?", options: ["Drinking tea", "Waiting for the bus", "Talking to a friend", "Walking home"], answer: 1, why: "\"I was waiting for the bus when it started to rain.\"" },
          { q: "Who sat next to the writer?", options: ["A stranger", "Their teacher", "An old classmate", "A waiter"], answer: 2, why: "\"She was my old classmate from primary school!\"" },
        ],
      },
    ],
  },
  {
    id: "m5",
    track: "general",
    title: "Giving Opinions & Advice",
    description: "Learn phrases for sharing opinions, making suggestions, and giving advice politely.",
    level: "Intermediate",
    skill: "Speaking",
    lessons: [
      {
        id: "m5-1",
        title: "Sharing Your Opinion",
        minutes: 10,
        goal: "Give an opinion with a reason and react to someone else's opinion.",
        hint: "Rumus sederhana: Opini + alasan. \"I think ... because ...\" Ini juga dipakai di TOEFL dan IELTS Speaking.",
        sections: [
          {
            heading: "Opinion + reason",
            body: "An opinion sounds stronger with a reason. Use a starter phrase, then add \"because\".",
            examples: ["I think online classes are useful because you can study anywhere.", "In my opinion, public transport is better than driving.", "Personally, I prefer tea to coffee."],
          },
          {
            heading: "Agreeing and disagreeing politely",
            body: "Disagreeing is normal. Soften it with phrases like \"I see your point, but…\".",
            examples: ["I totally agree.", "That's a good point.", "I see your point, but I think…", "I'm not sure about that."],
          },
        ],
        task: {
          kind: "Speaking",
          prompt: "Do you think students should wear uniforms? Give your opinion and two reasons in about 45 seconds.",
          model: "In my opinion, students should wear uniforms. First, uniforms make everyone look equal, so rich and poor students feel the same. Second, it saves time in the morning because you don't have to choose clothes. Some people say uniforms stop creativity, and I see their point, but students can show creativity in other ways.",
          checklist: ["I started with an opinion phrase", "I gave two reasons", "I used \"because\" or \"first/second\"", "I mentioned the other side politely"],
        },
        quiz: [
          { q: "Which phrase disagrees politely?", options: ["You're wrong.", "That's stupid.", "I see your point, but…", "No way!"], answer: 2, why: "It accepts the idea before disagreeing." },
          { q: "Complete: I think cycling is healthy ___ it's good exercise.", options: ["but", "because", "so", "although"], answer: 1, why: "\"Because\" introduces the reason." },
          { q: "\"Personally, I prefer…\" is used to…", options: ["give advice", "give your own opinion", "make a request", "apologise"], answer: 1, why: "\"Personally\" shows it is your own view." },
          { q: "Which response shows agreement?", options: ["I'm not sure about that.", "That's a good point.", "I disagree.", "I doubt it."], answer: 1, why: "\"That's a good point\" agrees with the speaker." },
        ],
      },
      {
        id: "m5-2",
        title: "Suggestions and Advice",
        minutes: 10,
        goal: "Use should, could, why don't you, and how about to help people.",
        hint: "Setelah \"should\" dan \"could\" pakai kata kerja dasar (You should sleep). Setelah \"How about\" pakai -ing (How about sleeping?).",
        sections: [
          {
            heading: "Advice with should",
            body: "\"Should\" gives advice. \"Shouldn't\" warns against something. Both are followed by the base verb.",
            examples: ["You should see a doctor.", "You shouldn't stay up so late."],
          },
          {
            heading: "Softer suggestions",
            body: "These phrases sound friendly and less direct. Watch the verb form after each one.",
            examples: ["You could try a language app. (could + verb)", "Why don't you ask your teacher? (why don't you + verb)", "How about joining a club? (how about + -ing)", "If I were you, I'd practise every day."],
          },
        ],
        quiz: [
          { q: "You have a headache. You should ___ some water.", options: ["to drink", "drinking", "drink", "drank"], answer: 2, why: "should + base verb." },
          { q: "How about ___ to the beach this weekend?", options: ["go", "going", "to go", "went"], answer: 1, why: "\"How about\" is followed by -ing." },
          { q: "Which sentence is a warning?", options: ["You should rest.", "You shouldn't drive so fast.", "You could call her.", "Why don't you try?"], answer: 1, why: "\"Shouldn't\" advises against an action." },
          { q: "Complete: If I ___ you, I'd take the job.", options: ["am", "was be", "were", "will be"], answer: 2, why: "The fixed phrase is \"If I were you\"." },
        ],
      },
    ],
  },
  {
    id: "m6",
    track: "general",
    title: "Future Plans & Predictions",
    description: "Use going to, will, and present continuous to talk about the future.",
    level: "Intermediate",
    skill: "Grammar",
    lessons: [
      {
        id: "m6-1",
        title: "Going to vs Will",
        minutes: 12,
        goal: "Choose between going to (plans) and will (instant decisions, promises, predictions).",
        hint: "\"Going to\" = sudah direncanakan sebelumnya. \"Will\" = keputusan spontan saat berbicara.",
        sections: [
          {
            heading: "Going to: plans and evidence",
            body: "Use \"be going to\" for plans you made before speaking, and for predictions based on what you can see now.",
            examples: ["I'm going to study in Australia next year. (plan)", "Look at those clouds. It's going to rain. (evidence)"],
          },
          {
            heading: "Will: decisions, offers, promises",
            body: "Use \"will\" for decisions you make at the moment of speaking, offers, promises, and opinions about the future.",
            examples: ["The phone's ringing. — I'll get it! (instant decision)", "I'll help you with your bag. (offer)", "I promise I won't be late.", "I think robots will do most jobs one day."],
          },
        ],
        quiz: [
          { q: "\"We're out of milk.\" — \"Oh, I ___ buy some.\"", options: ["am going to", "will", "going", "am"], answer: 1, why: "A decision made at the moment of speaking uses will (I'll)." },
          { q: "She has bought the tickets. She ___ visit Japan in July.", options: ["will", "is going to", "goes", "would"], answer: 1, why: "A plan made before speaking uses going to." },
          { q: "Look at that man! He ___ fall!", options: ["will", "is going to", "falls", "fell"], answer: 1, why: "A prediction from present evidence uses going to." },
          { q: "Which sentence is a promise?", options: ["I'm going to the gym.", "I won't tell anyone.", "It's going to snow.", "He's leaving soon."], answer: 1, why: "\"Won't\" (will not) often makes a promise." },
        ],
      },
      {
        id: "m6-2",
        title: "Arrangements and Timetables",
        minutes: 10,
        goal: "Use present continuous for fixed arrangements and present simple for timetables.",
        hint: "Janji temu yang sudah pasti (ada waktu & tempat) sering memakai present continuous: \"I'm meeting Sari at 7.\"",
        sections: [
          {
            heading: "Present continuous for arrangements",
            body: "When you have arranged something with another person, with a time and place, English often uses the present continuous.",
            examples: ["I'm meeting my manager at 10 tomorrow.", "We're having dinner with my parents on Sunday."],
          },
          {
            heading: "Present simple for timetables",
            body: "For schedules that do not change, such as trains, flights, and classes, use the present simple.",
            examples: ["The train leaves at 7:15.", "The course starts on Monday.", "What time does the film begin?"],
          },
        ],
        listen: {
          title: "Weekend plans",
          script: "Hi Maya, are you free on Saturday? Sorry, I'm visiting my grandmother on Saturday. My train leaves at nine in the morning. What about Sunday? Sunday is fine. I think I'll be home by noon. Great, let's have lunch together.",
        },
        quiz: [
          { q: "Our flight ___ at 6:40 a.m. tomorrow.", options: ["leaves", "is leaving to", "will leaving", "leave"], answer: 0, why: "Timetables use the present simple." },
          { q: "I ___ the dentist at 3 p.m. today. I booked it last week.", options: ["see", "am seeing", "saw", "seeing"], answer: 1, why: "A fixed arrangement uses the present continuous." },
          { q: "In the listening, why can't Maya meet on Saturday?", options: ["She is working.", "She is visiting her grandmother.", "She is sick.", "She has a class."], answer: 1, why: "\"I'm visiting my grandmother on Saturday.\"" },
          { q: "What time does Maya's train leave?", options: ["7 a.m.", "9 a.m.", "Noon", "9 p.m."], answer: 1, why: "\"My train leaves at nine in the morning.\"" },
        ],
      },
    ],
  },
  {
    id: "m7",
    track: "general",
    title: "Debating & Persuading",
    description: "Build arguments, agree/disagree tactfully, and persuade in discussions.",
    level: "Upper-Intermediate",
    skill: "Speaking",
    lessons: [
      {
        id: "m7-1",
        title: "Building a Strong Argument",
        minutes: 12,
        goal: "Structure an argument as point, reason, example, and link back.",
        hint: "Gunakan pola PREP: Point (pendapat), Reason (alasan), Example (contoh), Point (ulang pendapat).",
        sections: [
          {
            heading: "The PREP structure",
            body: "A clear argument has four parts. Point: say what you believe. Reason: explain why. Example: give a real case or a number. Point again: repeat your position in different words.",
            examples: [
              "Point: Cities should have more bike lanes.",
              "Reason: They reduce traffic and pollution.",
              "Example: Copenhagen built safe, connected bike lanes, and cycling became a normal way to get to work there.",
              "Point: So, investing in bike lanes makes cities healthier and faster to move around.",
            ],
          },
          {
            heading: "Signposting language",
            body: "Signposts guide the listener through your argument.",
            examples: ["The main reason is that…", "For instance, … / To illustrate, …", "On top of that, … / What's more, …", "That's why I strongly believe…"],
          },
        ],
        task: {
          kind: "Speaking",
          prompt: "Argue for or against this statement for one minute using PREP: \"Social media does more harm than good.\"",
          model: "I'd argue that social media does more harm than good for teenagers. The main reason is that it is designed to keep us scrolling, which steals time from sleep and study. For instance, many students admit they check their phones late at night and feel tired the next day. What's more, constant comparison with others can hurt self-esteem. That's why I strongly believe young people should limit their screen time.",
          checklist: ["I stated a clear point", "I explained a reason", "I gave an example", "I repeated my point at the end", "I used at least two signposts"],
        },
        quiz: [
          { q: "In PREP, what comes after the Reason?", options: ["Point", "Example", "Question", "Summary"], answer: 1, why: "Point → Reason → Example → Point." },
          { q: "Which phrase introduces an example?", options: ["That's why…", "For instance,…", "On the other hand,…", "In short,…"], answer: 1, why: "\"For instance\" = for example." },
          { q: "\"What's more\" is used to…", options: ["add another point", "contrast", "conclude", "ask a question"], answer: 0, why: "It adds an extra supporting point." },
          { q: "Why repeat the point at the end?", options: ["To fill time", "To remind the listener of your position", "To change your mind", "To ask for agreement"], answer: 1, why: "It makes your conclusion clear and memorable." },
        ],
      },
      {
        id: "m7-2",
        title: "Persuasive Language and Concessions",
        minutes: 12,
        goal: "Acknowledge the other side, then counter it persuasively.",
        hint: "Mengakui pendapat lawan dulu (\"Admittedly...\") lalu membantah (\"however...\") membuat argumen terdengar lebih dewasa.",
        sections: [
          {
            heading: "Concede, then counter",
            body: "Strong speakers admit that the other side has a point, then explain why their own view is still better. This makes you sound fair and confident.",
            examples: ["Admittedly, electric cars are expensive. However, they save money on fuel over time.", "While it's true that exams cause stress, they also motivate students to review.", "Some people claim that… but the evidence suggests…"],
          },
          {
            heading: "Hedging and emphasis",
            body: "Use hedges when you are less certain and emphasis when you are very sure.",
            examples: ["Hedge: It seems that… / This may lead to…", "Emphasis: There is no doubt that… / Clearly,…"],
          },
        ],
        quiz: [
          { q: "Which sentence makes a concession?", options: ["Clearly, I'm right.", "Admittedly, it costs more.", "There is no doubt.", "Everyone agrees with me."], answer: 1, why: "\"Admittedly\" accepts a point from the other side." },
          { q: "Complete: ___ it's true that phones are distracting, they can also be learning tools.", options: ["Because", "While", "So", "Unless"], answer: 1, why: "\"While\" introduces a contrast or concession." },
          { q: "Which is a hedge (less certain)?", options: ["This will definitely fail.", "This may cause problems.", "Clearly, this is wrong.", "There is no doubt."], answer: 1, why: "\"May\" shows possibility, not certainty." },
          { q: "What usually follows a concession?", options: ["A counter-argument", "A greeting", "An unrelated topic", "Nothing"], answer: 0, why: "Concede, then counter." },
        ],
      },
    ],
  },
  {
    id: "m8",
    track: "general",
    title: "Advanced Writing: Essays & Reports",
    description: "Structure formal writing, use linking devices, and maintain academic tone.",
    level: "Upper-Intermediate",
    skill: "Writing",
    lessons: [
      {
        id: "m8-1",
        title: "Paragraphs That Flow",
        minutes: 14,
        goal: "Write a paragraph with a topic sentence, support, and linking words.",
        hint: "Satu paragraf = satu ide utama. Kalimat pertama (topic sentence) memberi tahu pembaca isi paragraf.",
        sections: [
          {
            heading: "Topic sentence and support",
            body: "Each paragraph develops one main idea. The topic sentence states it. The supporting sentences explain it with reasons, examples, or data. A final sentence can link to the next paragraph.",
          },
          {
            heading: "Linking devices",
            body: "Linkers show how ideas connect. Choose them by meaning, not by habit.",
            examples: ["Adding: Furthermore, In addition, Moreover", "Contrast: However, Nevertheless, On the other hand", "Result: Therefore, As a result, Consequently", "Example: For example, For instance, such as"],
          },
        ],
        read: {
          title: "Model paragraph",
          text: "Working from home offers clear benefits for employees. Firstly, it removes the daily commute, which can save several hours each week. In addition, many people find they can concentrate better without office noise. For example, an employee who used to spend two hours a day in traffic can use that time to rest or to start work earlier. However, these benefits depend on having a quiet space and a reliable internet connection.",
        },
        quiz: [
          { q: "In the model paragraph, which sentence is the topic sentence?", options: ["The first sentence", "The second sentence", "The example sentence", "The last sentence"], answer: 0, why: "\"Working from home offers clear benefits for employees\" states the main idea." },
          { q: "Which linker shows a result?", options: ["However", "Therefore", "For instance", "Moreover"], answer: 1, why: "\"Therefore\" introduces a consequence." },
          { q: "The rent is high. ___, the location is excellent.", options: ["Therefore", "However", "For example", "Furthermore"], answer: 1, why: "The second idea contrasts with the first." },
          { q: "What is the role of \"However\" in the model paragraph?", options: ["It adds a benefit", "It gives a limitation", "It gives an example", "It concludes the essay"], answer: 1, why: "It introduces a condition that limits the benefits." },
        ],
      },
      {
        id: "m8-2",
        title: "Academic Tone",
        minutes: 12,
        goal: "Turn informal sentences into formal, objective academic English.",
        hint: "Hindari kata gaul, singkatan (don't → do not), dan terlalu banyak \"I\" dalam tulisan akademik.",
        sections: [
          {
            heading: "Formal vs informal",
            body: "Academic writing is objective and precise. Avoid contractions, slang, and vague words like \"stuff\" or \"a lot of\".",
            examples: ["Informal: Lots of kids don't get enough sleep. → Formal: Many children do not get sufficient sleep.", "Informal: Prices went up a lot. → Formal: Prices increased significantly.", "Informal: get better → improve; find out → discover; look into → investigate"],
          },
          {
            heading: "Being objective",
            body: "Replace personal phrases with impersonal structures, and support claims with evidence.",
            examples: ["I think this is bad. → This may have negative consequences.", "Everyone knows that… → It is widely accepted that…"],
          },
        ],
        task: {
          kind: "Writing",
          prompt: "Rewrite this in an academic tone: \"I think lots of people can't afford houses 'cause prices went up loads.\"",
          model: "Many people are unable to afford housing because property prices have risen considerably.",
          checklist: ["No contractions", "No slang (\"loads\", \"'cause\")", "No \"I think\"", "Precise vocabulary (unable to afford, considerably)"],
        },
        quiz: [
          { q: "Which is the most academic?", options: ["Kids are on their phones loads.", "Children spend a considerable amount of time on mobile devices.", "Kids use phones a lot, right?", "Children use their phones like crazy."], answer: 1, why: "Formal vocabulary, no slang, no questions." },
          { q: "The formal word for \"find out\" is:", options: ["discover", "get", "see about", "go for"], answer: 0, why: "Phrasal verbs often have one-word formal equivalents." },
          { q: "Which should you avoid in academic writing?", options: ["Evidence", "Contractions like \"don't\"", "Linking words", "Topic sentences"], answer: 1, why: "Write \"do not\" in formal writing." },
          { q: "\"Everyone knows that…\" can be made objective as:", options: ["It is widely accepted that…", "Obviously, people know…", "We all know…", "Guys, it's true that…"], answer: 0, why: "Impersonal and less absolute." },
        ],
      },
    ],
  },
  {
    id: "m9",
    track: "general",
    title: "Idioms & Nuanced Vocabulary",
    description: "Incorporate idioms, phrasal verbs, and nuanced vocabulary into fluent speech.",
    level: "Upper-Intermediate",
    skill: "Vocabulary",
    lessons: [
      {
        id: "m9-1",
        title: "Everyday Idioms",
        minutes: 10,
        goal: "Understand and use common idioms in the right situation.",
        hint: "Idiom tidak bisa diterjemahkan kata per kata. \"Break the ice\" bukan memecahkan es, tapi mencairkan suasana.",
        sections: [
          {
            heading: "Idioms you will hear often",
            body: "An idiom is a phrase whose meaning is different from its individual words. Learn them in context, with an example sentence.",
            examples: [
              "break the ice — start a conversation in an awkward situation",
              "a piece of cake — very easy",
              "under the weather — a little sick",
              "hit the books — study hard",
              "once in a blue moon — very rarely",
              "cost an arm and a leg — be very expensive",
            ],
          },
        ],
        quiz: [
          { q: "\"The test was a piece of cake.\" The test was…", options: ["delicious", "very easy", "very long", "about food"], answer: 1, why: "\"A piece of cake\" = very easy." },
          { q: "I'm feeling ___ today, so I'll stay home.", options: ["under the weather", "over the moon", "on cloud nine", "a piece of cake"], answer: 0, why: "\"Under the weather\" = slightly ill." },
          { q: "\"I eat fast food once in a blue moon\" means I eat it…", options: ["every night", "very rarely", "at full moon", "often"], answer: 1, why: "\"Once in a blue moon\" = almost never." },
          { q: "Which idiom fits? \"Exams are next week. I need to ___.\"", options: ["break the ice", "hit the books", "cost an arm and a leg", "be under the weather"], answer: 1, why: "\"Hit the books\" = study hard." },
        ],
      },
      {
        id: "m9-2",
        title: "Phrasal Verbs and Word Choice",
        minutes: 12,
        goal: "Use common phrasal verbs and choose between near-synonyms.",
        hint: "Phrasal verb = verb + partikel (up, off, out). Artinya bisa berubah total: give up = menyerah, give back = mengembalikan.",
        sections: [
          {
            heading: "High-frequency phrasal verbs",
            body: "Phrasal verbs are everywhere in spoken English. Learn the meaning of the whole phrase.",
            examples: ["give up — stop trying", "look forward to — feel happy about something coming", "run out of — have no more", "put off — postpone", "come up with — think of an idea", "figure out — understand or solve"],
          },
          {
            heading: "Nuance: similar words, different feelings",
            body: "Some words have similar meanings but different strength or tone.",
            examples: ["slim (positive) / skinny (often negative) / thin (neutral)", "look / stare (long, sometimes rude) / glance (quick)", "big / huge / enormous (increasing size)"],
          },
        ],
        quiz: [
          { q: "We ___ milk, so I'm going to the shop.", options: ["ran out of", "gave up", "put off", "looked forward to"], answer: 0, why: "\"Run out of\" = have none left." },
          { q: "The meeting was ___ until next week.", options: ["come up with", "put off", "figured out", "given back"], answer: 1, why: "\"Put off\" = postpone." },
          { q: "Which word is the most positive way to describe a body?", options: ["skinny", "slim", "bony", "thin"], answer: 1, why: "\"Slim\" is a compliment; \"skinny\" can sound negative." },
          { q: "\"I'm looking forward to ___ you.\"", options: ["see", "seeing", "saw", "to see"], answer: 1, why: "\"To\" here is a preposition, so it takes -ing." },
        ],
      },
    ],
  },
];
