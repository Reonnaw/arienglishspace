import type { Module } from "./types";

export const toefl: Module[] = [
  {
    id: "t1",
    track: "toefl",
    title: "Meet the TOEFL",
    description: "What is on the TOEFL iBT (2026 format) and TOEFL ITP, how it is scored, and how to plan your study.",
    level: "Basic",
    skill: "Overview",
    lessons: [
      {
        id: "t1-1",
        title: "TOEFL iBT vs TOEFL ITP",
        minutes: 10,
        goal: "Know which TOEFL you need and what each section contains.",
        hint: "Kampus di Indonesia (syarat lulus/beasiswa dalam negeri) sering memakai TOEFL ITP. Kuliah ke luar negeri biasanya meminta TOEFL iBT.",
        sections: [
          {
            heading: "TOEFL iBT (new format from January 2026)",
            body: "The iBT is taken on a computer and tests all four skills. Since January 2026 the test is shorter and adapts to your level, so the number of questions can vary. Plan for about two hours including directions. There are no scheduled breaks.",
            examples: [
              "Reading (~30 min): Complete the Words, Read in Daily Life, Read an Academic Passage",
              "Listening (~29 min): Listen and Choose a Response, Listen to a Conversation, Listen to an Announcement, Listen to an Academic Talk",
              "Writing (~23 min): Build a Sentence, Write an Email, Write for an Academic Discussion",
              "Speaking (~8 min): Listen and Repeat, Take an Interview",
            ],
          },
          {
            heading: "Scoring on the iBT",
            body: "Each section gets a band score from 1 to 6, and the overall score is the average of the four, rounded to the nearest half band. Until January 2028, ETS also reports a comparable score on the old 0–120 scale.",
          },
          {
            heading: "TOEFL ITP",
            body: "The ITP is a paper-style multiple-choice test used by many schools and universities. It has no speaking or writing. Level 1 scores range from 310 to 677.",
            examples: [
              "Listening Comprehension: 50 questions, about 35 minutes",
              "Structure and Written Expression: 40 questions, 25 minutes",
              "Reading Comprehension: 50 questions, 55 minutes",
            ],
          },
        ],
        quiz: [
          { q: "Which TOEFL test includes Speaking?", options: ["TOEFL ITP", "TOEFL iBT", "Both", "Neither"], answer: 1, why: "The ITP only has listening, structure, and reading." },
          { q: "On the 2026 iBT, section scores are reported on a scale of…", options: ["0–30", "1–6", "310–677", "0–9"], answer: 1, why: "Each section and the overall score use bands 1–6." },
          { q: "Which ITP section tests grammar?", options: ["Listening Comprehension", "Structure and Written Expression", "Reading Comprehension", "Writing"], answer: 1, why: "Structure and Written Expression is the grammar section." },
          { q: "\"Build a Sentence\" belongs to which iBT section?", options: ["Reading", "Listening", "Writing", "Speaking"], answer: 2, why: "Writing: Build a Sentence, Write an Email, Academic Discussion." },
        ],
      },
      {
        id: "t1-2",
        title: "Your Study Plan and Test-Day Strategies",
        minutes: 8,
        goal: "Build a weekly routine and learn strategies that work in every section.",
        hint: "Belajar 30 menit setiap hari lebih efektif daripada 4 jam sekali seminggu. Konsisten itu kuncinya.",
        sections: [
          {
            heading: "A simple 4-week plan",
            body: "Week 1: learn the format and take one practice test to find your weak skill. Weeks 2–3: study one skill per day and review your mistakes. Week 4: do timed practice and one more full test.",
          },
          {
            heading: "Strategies for every section",
            body: "Manage time: do not spend too long on one question. Eliminate wrong answers first. If you do not know, guess, because there is no penalty for a wrong answer. Keep a mistake notebook: write the question type, why you were wrong, and the correct rule.",
          },
        ],
        quiz: [
          { q: "What should you do first when you start preparing?", options: ["Memorise 1,000 words", "Take a practice test to find your weak skills", "Only do speaking practice", "Book the test for tomorrow"], answer: 1, why: "A diagnostic test shows where to focus." },
          { q: "You don't know an answer. What is the best strategy?", options: ["Leave it blank", "Eliminate wrong options, then guess", "Spend 10 minutes on it", "Always choose (A)"], answer: 1, why: "Wrong answers are not penalised, so make an educated guess." },
          { q: "What goes in a mistake notebook?", options: ["Only the correct letter", "The question type, why you were wrong, and the rule", "Your test score only", "New songs"], answer: 1, why: "Understanding why you were wrong stops you repeating it." },
          { q: "Which study habit is most effective?", options: ["4 hours once a week", "30 minutes every day", "Only the night before", "Only on holidays"], answer: 1, why: "Short, regular practice is easier to remember." },
        ],
      },
    ],
  },
  {
    id: "t2",
    track: "toefl",
    title: "Structure & Written Expression",
    description: "The grammar patterns that appear again and again in the TOEFL ITP structure section.",
    level: "Intermediate",
    skill: "Grammar (ITP)",
    lessons: [
      {
        id: "t2-1",
        title: "Every Clause Needs a Subject and a Verb",
        minutes: 14,
        goal: "Spot sentences that are missing a subject or a main verb.",
        hint: "Langkah pertama di soal Structure: cari subjek dan kata kerja utama. Kata kerja -ing atau to + verb sendirian BUKAN kata kerja utama.",
        sections: [
          {
            heading: "Find the subject and the verb",
            body: "Many structure questions are a sentence with a blank. First, find the subject and the main verb. If one of them is missing, the answer must supply it.\n\nRemember: a word after a preposition (in, on, of, at) is never the subject. An -ing word or \"to + verb\" alone is not a main verb.",
            examples: [
              "The book on the table ___ mine. → needs a verb: is",
              "___ in the morning is good for your health. → needs a subject: Exercising / Exercise",
              "✗ The students studying in the library. → ✓ The students are studying in the library.",
            ],
          },
          {
            heading: "One clause, one main verb (unless you join them)",
            body: "If a sentence has two clauses, they must be joined by a connector (and, but, because, when, which, that…). Two main verbs without a connector is an error.",
            examples: ["✗ The sun rose, it was beautiful. → ✓ The sun rose, and it was beautiful.", "The man who lives next door is a doctor. (who joins the two clauses)"],
          },
        ],
        quiz: [
          { q: "The museum ___ every day except Monday.", options: ["opening", "to open", "opens", "it opens"], answer: 2, why: "The sentence needs a main verb. \"It opens\" adds a second subject." },
          { q: "___ the largest planet in our solar system.", options: ["Jupiter is", "Jupiter being", "That Jupiter", "Jupiter, which is"], answer: 0, why: "Both a subject and a verb are missing; only \"Jupiter is\" supplies both." },
          { q: "In \"The color of the leaves changes in autumn,\" what is the subject?", options: ["leaves", "color", "autumn", "changes"], answer: 1, why: "\"Leaves\" is after the preposition \"of\", so it cannot be the subject." },
          { q: "Which sentence is correct?", options: ["The train arriving late.", "The train arrived late, everyone was angry.", "The train arrived late, so everyone was angry.", "The train to arrive late."], answer: 2, why: "Two clauses joined by \"so\", each with a subject and verb." },
          { q: "Many people ___ in big cities find housing expensive.", options: ["live", "who live", "they live", "are living"], answer: 1, why: "\"Find\" is the main verb, so \"live\" must be in a clause joined by \"who\"." },
        ],
      },
      {
        id: "t2-2",
        title: "Subject–Verb Agreement and Parallel Structure",
        minutes: 14,
        goal: "Match verbs to their real subject and keep lists in the same form.",
        hint: "Jangan tertipu kata di antara subjek dan verb. \"The list of items IS long\" (subjeknya list, bukan items).",
        sections: [
          {
            heading: "Agreement traps",
            body: "The verb agrees with the main subject, not the noun closest to it. Words like each, every, everyone, and the number of are singular. \"A number of\" is plural.",
            examples: ["The box of chocolates is on the table.", "Each of the students has a laptop.", "The number of cars is increasing. / A number of cars are parked outside."],
          },
          {
            heading: "Parallel structure",
            body: "Items joined by and, or, but, both…and, either…or, and not only…but also must have the same grammatical form.",
            examples: ["✗ She likes swimming, to read, and hiking. → ✓ She likes swimming, reading, and hiking.", "✗ The job is both interesting and pays well. → ✓ The job is both interesting and well paid."],
          },
        ],
        quiz: [
          { q: "The list of new students ___ on the board.", options: ["are", "is", "were", "have been"], answer: 1, why: "The subject is \"the list\" (singular)." },
          { q: "Every teacher and student ___ invited to the ceremony.", options: ["are", "were", "is", "have been"], answer: 2, why: "\"Every\" makes the subject singular." },
          { q: "Choose the parallel sentence.", options: ["He is smart, funny, and he works hard.", "He is smart, funny, and hardworking.", "He is smart, funny, and to work hard.", "He is smart, funny, and working hard is him."], answer: 1, why: "Three adjectives in the same form." },
          { q: "A number of volunteers ___ helping after the flood.", options: ["was", "is", "were", "has been"], answer: 2, why: "\"A number of\" = many, so plural." },
        ],
      },
      {
        id: "t2-3",
        title: "Written Expression: Finding the Error",
        minutes: 12,
        goal: "Check the four most common error types quickly.",
        hint: "Di soal Written Expression, 4 kata digarisbawahi dan 1 salah. Cek: bentuk kata (adj/adv), singular/plural, tenses, dan preposisi.",
        sections: [
          {
            heading: "How the question works",
            body: "In Written Expression, four words or phrases are underlined and one is wrong. Check them in this order: word form, singular/plural, verb form, and word choice.",
          },
          {
            heading: "Common errors",
            body: "Most errors come from a small set of rules.",
            examples: [
              "Word form: She sings beautiful. → beautifully (adverb describes a verb)",
              "Plural: one of the best student → students (one of the + plural)",
              "Verb form: He has went home. → gone (have + past participle)",
              "Comparison: more taller → taller; the most fast → the fastest",
              "Pronoun: The company changed their logo. → its logo",
            ],
          },
        ],
        quiz: [
          { q: "Find the error: \"The children played quiet in the garden.\"", options: ["children", "played", "quiet", "garden"], answer: 2, why: "\"Played\" needs an adverb: quietly." },
          { q: "Find the error: \"Bali is one of the most popular destination in Asia.\"", options: ["is", "most popular", "destination", "in"], answer: 2, why: "\"One of the\" needs a plural noun: destinations." },
          { q: "Find the error: \"She has wrote three novels since 2020.\"", options: ["has", "wrote", "three", "since"], answer: 1, why: "Has + past participle: has written." },
          { q: "Find the error: \"This road is more narrower than the old one.\"", options: ["is", "more narrower", "than", "one"], answer: 1, why: "Use either \"narrower\" or \"more narrow\", not both." },
        ],
      },
    ],
  },
  {
    id: "t3",
    track: "toefl",
    title: "TOEFL Reading",
    description: "Complete the Words, everyday texts, and academic passages: question types and strategies.",
    level: "Intermediate",
    skill: "Reading",
    lessons: [
      {
        id: "t3-1",
        title: "Complete the Words and Daily-Life Reading",
        minutes: 12,
        goal: "Use grammar and context to fill in missing letters and read short practical texts fast.",
        hint: "Untuk \"Complete the Words\", lihat kata sebelum dan sesudahnya: apakah butuh kata benda, kata kerja, atau bentuk jamak?",
        sections: [
          {
            heading: "Complete the Words",
            body: "You see a short paragraph where some words are missing their second half. Use the context (what makes sense) and grammar (noun? verb? plural? past tense?) to finish each word. Spelling counts.",
            examples: ["Plants need wat__ to grow. → water", "The scientists stud__ the samples last year. → studied (past tense)", "Many anim__ live in the forest. → animals (plural after many)"],
          },
          {
            heading: "Read in Daily Life",
            body: "These are short real-world texts such as emails, notices, menus, and schedules. Read the question first, then scan for the key word. You rarely need to read every word.",
          },
        ],
        read: {
          title: "Campus notice",
          text: "LIBRARY NOTICE: From March 3 to March 14, the main library will close at 6 p.m. instead of 10 p.m. because of floor repairs. Students who need late-night study space may use the Science Building, Room 210, which will stay open until midnight. Books can still be returned 24 hours a day using the drop box at the front entrance.",
        },
        quiz: [
          { q: "Complete the word: \"Yesterday she visit__ her aunt.\"", options: ["visits", "visited", "visiting", "visit"], answer: 1, why: "\"Yesterday\" signals the past tense." },
          { q: "According to the notice, why will the library close early?", options: ["A holiday", "Floor repairs", "Exams", "Staff shortage"], answer: 1, why: "\"…because of floor repairs.\"" },
          { q: "Where can students study late at night?", options: ["Main library", "Science Building, Room 210", "Front entrance", "The cafeteria"], answer: 1, why: "Room 210 stays open until midnight." },
          { q: "What is still available 24 hours a day?", options: ["Study rooms", "The book drop box", "The main library", "Computer labs"], answer: 1, why: "Books can be returned 24 hours a day using the drop box." },
        ],
      },
      {
        id: "t3-2",
        title: "Academic Passages: Question Types",
        minutes: 15,
        goal: "Recognise main idea, detail, vocabulary, and inference questions.",
        hint: "Pertanyaan \"inference\" jawabannya TIDAK tertulis langsung, tapi pasti didukung oleh informasi di teks. Jangan pakai pengetahuan pribadi.",
        sections: [
          {
            heading: "The four big question types",
            body: "Main idea: What is the passage mainly about? Look at the first and last sentences of each paragraph.\n\nDetail: According to the passage… Scan for the key word, then read that sentence carefully.\n\nVocabulary: The word X is closest in meaning to… Replace the word with each option and see which fits.\n\nInference: It can be inferred that… The answer is not stated directly, but the text clearly supports it.",
          },
          {
            heading: "Traps to avoid",
            body: "Wrong options often use words from the passage but change the meaning, are too extreme (always, never, all), or are true in real life but not mentioned in the text.",
          },
        ],
        read: {
          title: "Honeybee communication",
          text: "Honeybees have a remarkable way of sharing information about food. When a forager bee discovers a rich source of nectar, it returns to the hive and performs a \"waggle dance.\" The direction of the dance shows the direction of the flowers relative to the sun, while the length of the waggle indicates the distance. Other bees follow the dancer closely and then fly directly to the food. This system is so precise that bees can locate flowers several kilometres away. Researchers believe the dance evolved because it allows a colony to gather food far more efficiently than if each bee searched alone.",
        },
        quiz: [
          { q: "What is the passage mainly about?", options: ["How bees make honey", "How bees communicate the location of food", "Why bees live in hives", "How the sun affects flowers"], answer: 1, why: "Every sentence develops the idea of the waggle dance as communication." },
          { q: "According to the passage, what does the length of the waggle show?", options: ["The direction", "The type of flower", "The distance", "The amount of nectar"], answer: 2, why: "\"…the length of the waggle indicates the distance.\"" },
          { q: "The word \"precise\" is closest in meaning to…", options: ["slow", "exact", "simple", "beautiful"], answer: 1, why: "A precise system gives exact information." },
          { q: "What can be inferred about a bee colony without the waggle dance?", options: ["It would collect food less efficiently.", "It would die immediately.", "It would find more flowers.", "It would stop making honey."], answer: 0, why: "The last sentence says the dance makes food gathering more efficient." },
        ],
      },
    ],
  },
  {
    id: "t4",
    track: "toefl",
    title: "TOEFL Listening",
    description: "Short responses, campus conversations, announcements, and academic talks.",
    level: "Intermediate",
    skill: "Listening",
    lessons: [
      {
        id: "t4-1",
        title: "Choose a Response and Campus Conversations",
        minutes: 12,
        goal: "Pick natural replies and follow the purpose of a conversation.",
        hint: "Di \"Listen and Choose a Response\", jawaban yang benar sering tidak mengulang kata dari pertanyaan. Fokus pada maksud, bukan kata yang mirip.",
        sections: [
          {
            heading: "Listen and Choose a Response",
            body: "You hear one sentence and choose the best reply. Think about the function: is it a request, an offer, a complaint, or a question? Options that repeat words from the audio are often traps.",
            examples: ["\"Could you send me the notes from class?\" → \"Sure, I'll email them tonight.\"", "Trap: \"I sent the class notes.\" (repeats words, wrong function)"],
          },
          {
            heading: "Listen to a Conversation",
            body: "These are short conversations on campus, for example between a student and a professor or office worker. Listen for the problem, the solution, and what the student will do next.",
          },
        ],
        listen: {
          title: "Student and advisor",
          script: "Hi, Professor Carter. Do you have a minute? Of course, Ana. What's up? I want to take the advanced writing course next semester, but the system says it's full. I see. Well, I can't add you myself, but you can join the waiting list. Students often drop the course in the first week. Also, there is a second section on Thursday evenings that still has seats. Oh, Thursday evening works for me. I'll register for that one today.",
        },
        quiz: [
          { q: "\"Would you mind closing the window?\" Best response:", options: ["Yes, it's a window.", "Not at all. I'll close it now.", "I closed my eyes.", "The window is big."], answer: 1, why: "\"Not at all\" = I don't mind, so I'll do it." },
          { q: "What is Ana's problem?", options: ["She failed a test.", "A course she wants is full.", "She lost her notes.", "She missed a class."], answer: 1, why: "The system says the advanced writing course is full." },
          { q: "What does the professor suggest first?", options: ["Changing her major", "Joining the waiting list", "Emailing the dean", "Taking it next year"], answer: 1, why: "\"…you can join the waiting list.\"" },
          { q: "What will Ana probably do next?", options: ["Wait for the first week", "Register for the Thursday evening section", "Drop the course", "Talk to another professor"], answer: 1, why: "\"I'll register for that one today.\"" },
        ],
      },
      {
        id: "t4-2",
        title: "Announcements and Academic Talks",
        minutes: 14,
        goal: "Take smart notes on lectures and catch the main point of announcements.",
        hint: "Catat dengan singkatan dan simbol (→, =, ↑). Jangan menulis kalimat penuh. Dengarkan kata sinyal: \"The main point is...\", \"For example...\".",
        sections: [
          {
            heading: "Signal words in lectures",
            body: "Professors guide you with signal words. When you hear them, write something down.",
            examples: ["Topic: \"Today we'll look at…\"", "Example: \"For instance…\", \"Take… for example\"", "Contrast: \"However…\", \"On the other hand…\"", "Important: \"The key point is…\", \"Remember that…\""],
          },
          {
            heading: "Note-taking",
            body: "Write key words, not sentences. Use symbols: → (causes), = (means), ↑ (increase), ↓ (decrease), ex (example). Put the main topic at the top and details underneath.",
          },
        ],
        listen: {
          title: "Lecture: Why leaves change color",
          script: "Today we'll look at why leaves change color in autumn. Leaves are green because of a pigment called chlorophyll, which helps the plant make food from sunlight. However, leaves also contain yellow and orange pigments. In summer, we can't see them because there is so much chlorophyll. When days get shorter in autumn, the tree stops producing chlorophyll. As the green fades, the yellow and orange colors finally appear. The key point is that these colors were there all along. They were simply hidden.",
        },
        quiz: [
          { q: "What is the lecture mainly about?", options: ["How plants drink water", "Why leaves change color in autumn", "Types of trees", "How sunlight is produced"], answer: 1, why: "\"Today we'll look at why leaves change color in autumn.\"" },
          { q: "What does chlorophyll do?", options: ["Makes leaves fall", "Helps the plant make food from sunlight", "Creates orange pigment", "Protects leaves from cold"], answer: 1, why: "\"…which helps the plant make food from sunlight.\"" },
          { q: "Why do yellow colors appear in autumn?", options: ["Trees create new yellow pigment", "Chlorophyll fades and reveals them", "Cold weather paints them", "Rain washes the green away"], answer: 1, why: "The yellow pigments were hidden by chlorophyll." },
          { q: "Which phrase signalled the most important idea?", options: ["Today we'll look at", "However", "The key point is", "In summer"], answer: 2, why: "\"The key point is…\" marks the main takeaway." },
        ],
      },
    ],
  },
  {
    id: "t5",
    track: "toefl",
    title: "TOEFL Writing",
    description: "Build a Sentence, Write an Email, and Write for an Academic Discussion, with templates and models.",
    level: "Upper-Intermediate",
    skill: "Writing",
    lessons: [
      {
        id: "t5-1",
        title: "Build a Sentence",
        minutes: 10,
        goal: "Put word chunks in the correct order using basic English word order.",
        hint: "Urutan dasar kalimat bahasa Inggris: Subjek + Kata Kerja + Objek + Keterangan (tempat, lalu waktu).",
        sections: [
          {
            heading: "English word order",
            body: "You see a sentence with some words given as scrambled chunks. Put them in order. Start with the basic pattern: Subject + Verb + Object + Place + Time. In questions, the helping verb comes before the subject.",
            examples: ["she / the report / finished / yesterday → She finished the report yesterday.", "Questions: Do you know / where / the library / is? → Do you know where the library is?", "Indirect questions keep normal order: where the library is (not \"where is the library\")"],
          },
        ],
        quiz: [
          { q: "Order: (at the café / we / every Sunday / meet)", options: ["We meet at the café every Sunday.", "We every Sunday meet at the café.", "At the café we every Sunday meet.", "Meet we at the café every Sunday."], answer: 0, why: "Subject + verb + place + time." },
          { q: "Choose the correct indirect question.", options: ["Can you tell me what time is it?", "Can you tell me what time it is?", "Can you tell me is what time it?", "Can you tell what time me it is?"], answer: 1, why: "Indirect questions use statement order: it is." },
          { q: "Order: (has / the professor / the essays / not graded / yet)", options: ["The professor has not graded the essays yet.", "The professor not graded has the essays yet.", "Has the professor not yet the essays graded.", "The essays has the professor not graded yet."], answer: 0, why: "Subject + has not + past participle + object + yet." },
          { q: "Order: (did / when / the meeting / start / ?)", options: ["When the meeting did start?", "When did the meeting start?", "Did when the meeting start?", "The meeting when did start?"], answer: 1, why: "Question word + did + subject + base verb." },
        ],
      },
      {
        id: "t5-2",
        title: "Write an Email",
        minutes: 14,
        goal: "Write a clear, polite email that covers every point in the prompt.",
        hint: "Pastikan SEMUA poin di soal dijawab. Struktur: salam → tujuan → poin 1, 2, 3 → penutup.",
        sections: [
          {
            heading: "Email structure",
            body: "Greeting → why you are writing → one short paragraph for each point in the task → polite closing. Match the tone to the reader: a professor needs a formal tone, a friend can be casual.",
            examples: ["Dear Professor Kim, / Hi Sam,", "I'm writing to ask about… / I'm writing because…", "Could you please…? / Would it be possible to…?", "Thank you for your time. Best regards, Rina"],
          },
        ],
        task: {
          kind: "Writing",
          prompt: "You missed an important class because you were sick. Write an email to your professor. Explain why you were absent, ask what you missed, and ask whether you can submit the assignment late.",
          model: "Dear Professor Lee,\n\nI'm writing to apologise for missing yesterday's Biology class. I had a high fever and my doctor advised me to stay home.\n\nCould you please let me know which topics were covered? I would like to review the material before the next class. I will also ask a classmate for their notes.\n\nIn addition, would it be possible to submit the lab report two days late? I can send it by Friday morning.\n\nThank you for your understanding.\n\nBest regards,\nDina Pratiwi",
          checklist: ["Formal greeting and closing", "I explained why I was absent", "I asked what I missed", "I asked about the late assignment", "Polite request phrases (Could you…? Would it be possible…?)"],
        },
        quiz: [
          { q: "Which opening suits an email to a professor?", options: ["Hey prof!", "Dear Professor Lee,", "Yo,", "What's up?"], answer: 1, why: "Use a formal greeting with the title and name." },
          { q: "Which is the most polite request?", options: ["Send me the notes.", "Would it be possible to get the notes?", "Give notes now.", "I want the notes."], answer: 1, why: "\"Would it be possible…\" is polite and indirect." },
          { q: "What is the most important scoring point in this task?", options: ["Using difficult words", "Covering every point in the prompt", "Writing very long sentences", "Using many idioms"], answer: 1, why: "Missing a required point lowers your score." },
          { q: "Which closing is formal?", options: ["Bye!", "Cheers mate", "Best regards,", "Later!"], answer: 2, why: "\"Best regards\" is a standard formal closing." },
        ],
      },
      {
        id: "t5-3",
        title: "Write for an Academic Discussion",
        minutes: 15,
        goal: "Join an online class discussion with a clear opinion, a reason, and an example.",
        hint: "Sebutkan pendapat kamu di kalimat pertama, beri alasan + contoh, dan tunjukkan bahwa kamu membaca pendapat teman diskusi.",
        sections: [
          {
            heading: "What the task looks like",
            body: "A professor posts a question, and two students reply with different opinions. You write your own post. Give your opinion, support it with a reason and an example, and add something new instead of repeating the other students.",
          },
          {
            heading: "A useful template",
            body: "1. Opinion: \"I believe that…\" 2. React: \"Although [Student] makes a good point about…, I think…\" 3. Reason and example: \"For example, …\" 4. Wrap-up: \"Therefore, …\"",
          },
        ],
        task: {
          kind: "Writing",
          prompt: "Professor: Should universities require all students to take a public speaking course? Andi says yes, because communication is important in every job. Lisa says no, because students should choose their own courses. Write your response (about 100 words).",
          model: "I believe universities should require a short public speaking course. Although Lisa makes a fair point about choice, many students avoid speaking courses precisely because they are nervous, and those are the students who would benefit most. For example, my cousin was terrified of presentations, but after a required speaking class she felt confident enough to lead meetings at her internship. Unlike Andi, I would also suggest keeping the course short, perhaps half a semester, so that it does not take time away from students' main subjects. Therefore, a brief required course is a good balance.",
          checklist: ["Clear opinion in the first sentence", "I referred to a classmate's idea", "I added a new idea", "I gave a specific example", "Around 100 words or more"],
        },
        quiz: [
          { q: "What should your first sentence do?", options: ["Repeat the question", "State your opinion clearly", "Greet the professor", "Summarise both students"], answer: 1, why: "Make your position clear immediately." },
          { q: "How can you make your post stand out?", options: ["Copy Andi's reason", "Add a new idea or example", "Write only one sentence", "Disagree with everyone rudely"], answer: 1, why: "New contributions score higher than repetition." },
          { q: "Which phrase politely refers to a classmate?", options: ["Lisa is wrong.", "Although Lisa makes a good point, …", "Lisa doesn't know anything.", "Forget what Lisa said."], answer: 1, why: "Acknowledge, then add your view." },
          { q: "Which supports an opinion best?", options: ["Because I said so.", "A specific example from experience", "Repeating the opinion three times", "An unrelated story"], answer: 1, why: "Concrete examples make arguments convincing." },
        ],
      },
    ],
  },
  {
    id: "t6",
    track: "toefl",
    title: "TOEFL Speaking",
    description: "Listen and Repeat, and Take an Interview: pronunciation, fluency, and quick answers.",
    level: "Upper-Intermediate",
    skill: "Speaking",
    lessons: [
      {
        id: "t6-1",
        title: "Listen and Repeat",
        minutes: 10,
        goal: "Repeat sentences accurately by listening in chunks.",
        hint: "Jangan menghafal kata per kata. Dengarkan dalam potongan frasa (chunk) dan tiru irama serta intonasinya.",
        sections: [
          {
            heading: "Listen in chunks",
            body: "You hear a sentence and repeat it exactly. Longer sentences are hard to remember word by word, so group them into meaning chunks. Copy the rhythm and the stressed words, too.",
            examples: ["The library will be closed | on Monday | for cleaning.", "Please submit your forms | to the front desk | before noon."],
          },
          {
            heading: "Practice method",
            body: "Press play, listen once without speaking, then repeat out loud. Use the slow speed first, then normal speed. Record yourself on your phone and compare.",
          },
        ],
        listen: {
          title: "Repeat after each sentence",
          script: "Welcome to the student center. The bookstore is on the second floor. Please show your ID card at the entrance. The cafeteria closes at eight p.m. on weekdays. Guided campus tours start every hour from the main gate.",
        },
        quiz: [
          { q: "What is the best way to remember a long sentence?", options: ["Memorise each word separately", "Group it into meaning chunks", "Only remember the last word", "Write it in Indonesian"], answer: 1, why: "Chunks carry meaning and are easier to hold in memory." },
          { q: "Where is the bookstore, according to the audio?", options: ["First floor", "Second floor", "Main gate", "Cafeteria"], answer: 1, why: "\"The bookstore is on the second floor.\"" },
          { q: "When does the cafeteria close on weekdays?", options: ["6 p.m.", "8 p.m.", "8 a.m.", "Every hour"], answer: 1, why: "\"The cafeteria closes at eight p.m. on weekdays.\"" },
          { q: "Besides words, what should you copy?", options: ["The speaker's name", "Rhythm and stress", "The background noise", "Nothing else"], answer: 1, why: "Natural rhythm and stress make your speech clearer." },
        ],
      },
      {
        id: "t6-2",
        title: "Take an Interview",
        minutes: 12,
        goal: "Answer personal and opinion questions with a quick, organised response.",
        hint: "Rumus cepat: Jawab langsung → beri 1 alasan → beri 1 contoh singkat. Jangan diam terlalu lama di awal.",
        sections: [
          {
            heading: "Answer, reason, example",
            body: "In the interview task you answer questions about yourself and your opinions with little preparation time. Start answering immediately, then give one reason and one short example. It is fine to use simple words if you speak smoothly.",
            examples: ["Q: Do you prefer studying alone or in a group?", "A: I prefer studying alone. The main reason is that I can focus better without distractions. For example, when I prepared for my final exams, I studied in a quiet library and finished much faster."],
          },
          {
            heading: "Buying time naturally",
            body: "If you need a second to think, use a natural filler instead of silence.",
            examples: ["That's an interesting question.", "Well, I'd say that…", "Let me think… I suppose…"],
          },
        ],
        task: {
          kind: "Speaking",
          prompt: "Answer out loud in 45 seconds: \"What is a skill you would like to learn, and why?\"",
          model: "Well, I'd really like to learn how to cook properly. The main reason is that I'm going to live alone when I start university, and I don't want to spend all my money on takeaway food. For example, my older brother learned to cook a few simple dishes, and now he saves a lot and eats healthier. So, cooking is definitely the skill I want to learn next.",
          checklist: ["I answered in the first sentence", "I gave a reason", "I gave a short example", "I didn't stay silent at the start", "I finished with a short conclusion"],
        },
        quiz: [
          { q: "What should you do first in an interview answer?", options: ["Stay silent and plan for 20 seconds", "Answer the question directly", "Ask the interviewer a question", "Say \"I don't know\""], answer: 1, why: "A direct answer shows fluency and organisation." },
          { q: "Which is a natural filler?", options: ["Ummmmmm…", "Well, I'd say that…", "Next question please", "I can't answer"], answer: 1, why: "It sounds natural and buys time." },
          { q: "Which structure works well?", options: ["Answer → reason → example", "Example → silence → answer", "Reason only", "Question → question"], answer: 0, why: "It is quick, clear, and complete." },
          { q: "Is it acceptable to use simple vocabulary?", options: ["No, only difficult words score", "Yes, if you speak clearly and smoothly", "Only in Indonesian", "Only for one-word answers"], answer: 1, why: "Clarity and fluency matter more than rare words." },
        ],
      },
    ],
  },
];
