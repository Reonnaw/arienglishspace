import type { Module } from "./types";

export const ielts: Module[] = [
  {
    id: "i1",
    track: "ielts",
    title: "Meet the IELTS",
    description: "Academic vs General Training, the four papers, band scores, and how examiners mark you.",
    level: "Basic",
    skill: "Overview",
    lessons: [
      {
        id: "i1-1",
        title: "Academic or General Training?",
        minutes: 10,
        goal: "Choose the right IELTS test and know the timing of each paper.",
        hint: "IELTS Academic untuk kuliah. IELTS General Training untuk kerja atau migrasi. Listening dan Speaking-nya sama untuk keduanya.",
        sections: [
          {
            heading: "Two versions",
            body: "IELTS Academic is for university study and some professional registrations. IELTS General Training is for work, training, or migration. Listening and Speaking are the same in both. Reading and Writing are different.",
          },
          {
            heading: "The four papers",
            body: "Listening, Reading, and Writing are taken together. Speaking is a face-to-face interview with an examiner, sometimes on a different day.",
            examples: [
              "Listening: 4 parts, 40 questions, about 30 minutes",
              "Reading: 3 sections, 40 questions, 60 minutes",
              "Writing: 2 tasks, 60 minutes (Task 1: 150+ words, Task 2: 250+ words)",
              "Speaking: 3 parts, 11–14 minutes",
            ],
          },
          {
            heading: "Band scores",
            body: "Each paper gets a band from 0 to 9, and your overall band is the average, rounded to the nearest half band. Many universities ask for an overall 6.0–7.0.",
          },
        ],
        quiz: [
          { q: "You want to study for a master's degree in the UK. Which test?", options: ["General Training", "Academic", "Either, it doesn't matter", "TOEFL ITP"], answer: 1, why: "Universities require IELTS Academic." },
          { q: "Which papers are the same in Academic and General Training?", options: ["Reading and Writing", "Listening and Speaking", "All four", "None"], answer: 1, why: "Only Reading and Writing differ." },
          { q: "How long is the Reading paper?", options: ["30 minutes", "40 minutes", "60 minutes", "90 minutes"], answer: 2, why: "Reading: 3 sections, 40 questions, 60 minutes." },
          { q: "What is the minimum length for Writing Task 2?", options: ["100 words", "150 words", "250 words", "400 words"], answer: 2, why: "Task 2 needs at least 250 words." },
        ],
      },
      {
        id: "i1-2",
        title: "How Examiners Mark Writing and Speaking",
        minutes: 10,
        goal: "Know the four criteria so you can practise what actually raises your band.",
        hint: "Setiap kriteria bernilai 25%. Kosakata sulit saja tidak cukup, ide harus jelas dan terhubung dengan baik.",
        sections: [
          {
            heading: "Writing criteria",
            body: "Each criterion is worth 25% of your Writing score.",
            examples: ["Task Achievement / Task Response: Did you answer the whole question?", "Coherence and Cohesion: Is it organised and well linked?", "Lexical Resource: Is your vocabulary varied and accurate?", "Grammatical Range and Accuracy: Do you use a mix of correct structures?"],
          },
          {
            heading: "Speaking criteria",
            body: "Speaking is also marked on four equal criteria.",
            examples: ["Fluency and Coherence", "Lexical Resource", "Grammatical Range and Accuracy", "Pronunciation"],
          },
        ],
        quiz: [
          { q: "How much is each Writing criterion worth?", options: ["10%", "25%", "50%", "It depends on the examiner"], answer: 1, why: "Four equal criteria = 25% each." },
          { q: "\"Did you answer the whole question?\" is which criterion?", options: ["Lexical Resource", "Task Response", "Pronunciation", "Grammar"], answer: 1, why: "Task Achievement/Response checks whether you covered the task." },
          { q: "Which is a Speaking criterion but NOT a Writing criterion?", options: ["Lexical Resource", "Pronunciation", "Grammatical Range and Accuracy", "Coherence"], answer: 1, why: "Pronunciation only applies to Speaking." },
          { q: "Linking words like \"however\" and \"as a result\" mainly help…", options: ["Coherence and Cohesion", "Pronunciation", "Task Response only", "Nothing"], answer: 0, why: "Cohesive devices connect ideas." },
        ],
      },
    ],
  },
  {
    id: "i2",
    track: "ielts",
    title: "IELTS Listening",
    description: "Form completion, multiple choice, maps, and the spelling and number traps that cost points.",
    level: "Intermediate",
    skill: "Listening",
    lessons: [
      {
        id: "i2-1",
        title: "Form and Note Completion",
        minutes: 12,
        goal: "Predict the type of answer and write it with correct spelling and word limits.",
        hint: "Baca instruksi batas kata, misalnya \"NO MORE THAN TWO WORDS\". Ejaan yang salah = jawaban salah.",
        sections: [
          {
            heading: "Predict before you listen",
            body: "Use the time before the recording to read the gaps. Ask: is the answer a name, a number, a date, or a noun? Is it singular or plural?",
            examples: ["Name: ______ → a surname, probably spelled out", "Phone: ______ → numbers", "Preferred day: ______ → Monday–Sunday"],
          },
          {
            heading: "Common traps",
            body: "Speakers often correct themselves (\"Tuesday… oh no, sorry, Thursday\"). The final answer counts. Double letters are said as \"double\": \"double-T\". Respect the word limit: if it says ONE WORD ONLY, \"a large garden\" is wrong.",
          },
        ],
        listen: {
          title: "Joining a sports club",
          script: "Good morning, Riverside Sports Club. Hi, I'd like to join the club. Sure. Can I have your surname? It's Hartley. H, A, R, T, L, E, Y. Thank you. And your phone number? It's oh seven seven, four five two, eight one nine. Which membership would you like, standard or premium? Standard, please. That's thirty-two pounds a month. And which day would you like for your first swimming lesson? Tuesday… oh, sorry, actually Thursday is better for me. No problem, Thursday it is.",
        },
        quiz: [
          { q: "What is the caller's surname?", options: ["Hartly", "Hartley", "Heartley", "Hatley"], answer: 1, why: "It is spelled H-A-R-T-L-E-Y." },
          { q: "How much is the membership per month?", options: ["£23", "£32", "£30", "£42"], answer: 1, why: "\"That's thirty-two pounds a month.\"" },
          { q: "Which day is the first lesson?", options: ["Tuesday", "Thursday", "Monday", "Not decided"], answer: 1, why: "The caller changes the answer: \"actually Thursday is better\"." },
          { q: "The instructions say ONE WORD ONLY. Which answer is acceptable for \"Membership type\"?", options: ["the standard one", "standard", "standard membership", "a standard"], answer: 1, why: "Only one word is allowed." },
        ],
      },
      {
        id: "i2-2",
        title: "Multiple Choice and Map Labelling",
        minutes: 12,
        goal: "Avoid distractors in multiple choice and follow directions on a map.",
        hint: "Di pilihan ganda, semua opsi biasanya disebut di audio, tapi hanya satu yang benar-benar menjawab. Waspadai kata \"but\" dan \"actually\".",
        sections: [
          {
            heading: "Distractors",
            body: "In IELTS multiple choice, the speaker often mentions all three options, but only one matches the question exactly. Listen for contrast words like but, however, and actually, which often come just before the right answer.",
          },
          {
            heading: "Direction language for maps",
            body: "Learn these phrases so you can follow a tour or a plan.",
            examples: ["opposite, next to, between, behind, in front of", "on your left/right, at the end of the corridor", "go past, turn left, straight ahead, in the corner"],
          },
        ],
        listen: {
          title: "A museum tour",
          script: "Welcome to the City Museum. We're standing at the main entrance. On your left is the gift shop, and straight ahead you'll see the café. The dinosaur hall is next to the café, on the right. Many visitors think the art gallery is upstairs, but actually it's on this floor, at the end of the corridor, behind the café. Toilets are opposite the gift shop.",
        },
        quiz: [
          { q: "Where is the gift shop?", options: ["Straight ahead", "On the left of the entrance", "Upstairs", "Behind the café"], answer: 1, why: "\"On your left is the gift shop.\"" },
          { q: "Where is the art gallery?", options: ["Upstairs", "Next to the gift shop", "At the end of the corridor, behind the café", "Opposite the entrance"], answer: 2, why: "\"…but actually it's on this floor… behind the café.\"" },
          { q: "What is opposite the gift shop?", options: ["The café", "The toilets", "The dinosaur hall", "The entrance"], answer: 1, why: "\"Toilets are opposite the gift shop.\"" },
          { q: "Which word signalled the correct answer about the gallery?", options: ["welcome", "actually", "straight", "many"], answer: 1, why: "\"Actually\" corrected the common mistake." },
        ],
      },
    ],
  },
  {
    id: "i3",
    track: "ielts",
    title: "IELTS Reading",
    description: "True/False/Not Given, matching headings, skimming, and scanning.",
    level: "Intermediate",
    skill: "Reading",
    lessons: [
      {
        id: "i3-1",
        title: "True, False, or Not Given",
        minutes: 14,
        goal: "Tell the difference between False and Not Given.",
        hint: "FALSE = teks mengatakan yang sebaliknya. NOT GIVEN = teks tidak membahasnya sama sekali. Jangan pakai pengetahuan umum.",
        sections: [
          {
            heading: "The three answers",
            body: "TRUE: the statement matches the text. FALSE: the text says the opposite. NOT GIVEN: the text does not say, so you cannot know.\n\nThe biggest mistake is choosing False when the answer is Not Given. Ask yourself: does the text contradict this, or does it just not mention it?",
          },
          {
            heading: "Watch the qualifiers",
            body: "Small words change meaning: all vs some, always vs often, the first vs one of the first. If the statement says \"all\" and the text says \"most\", the answer is False.",
          },
        ],
        read: {
          title: "The history of tea in Britain",
          text: "Tea arrived in Britain in the mid-seventeenth century, when it was an expensive drink enjoyed mainly by the wealthy. Its popularity grew after Catherine of Braganza, the Portuguese wife of King Charles II, made tea-drinking fashionable at court. For many years, high taxes made tea costly, and smuggling was common. When the tax was greatly reduced in 1784, tea became affordable for ordinary people, and it soon became the national drink.",
        },
        quiz: [
          { q: "\"Tea was cheap when it first arrived in Britain.\"", options: ["True", "False", "Not Given"], answer: 1, why: "The text says it was expensive, which is the opposite." },
          { q: "\"Catherine of Braganza came from Portugal.\"", options: ["True", "False", "Not Given"], answer: 0, why: "She is described as \"the Portuguese wife of King Charles II\"." },
          { q: "\"Catherine of Braganza preferred green tea to black tea.\"", options: ["True", "False", "Not Given"], answer: 2, why: "The text does not mention types of tea." },
          { q: "\"Tea became affordable for ordinary people after the tax was reduced.\"", options: ["True", "False", "Not Given"], answer: 0, why: "\"When the tax was greatly reduced in 1784, tea became affordable…\"" },
        ],
      },
      {
        id: "i3-2",
        title: "Skimming, Scanning, and Matching Headings",
        minutes: 14,
        goal: "Read fast for the main idea and find specific facts quickly.",
        hint: "Skimming = baca cepat untuk ide utama (kalimat pertama paragraf). Scanning = cari kata kunci tertentu seperti angka atau nama.",
        sections: [
          {
            heading: "Skim and scan",
            body: "Skimming means reading quickly for the general idea: read the title, the first sentence of each paragraph, and the last paragraph. Scanning means looking for one specific thing, such as a number, a name, or a date, without reading everything.",
          },
          {
            heading: "Matching headings",
            body: "Choose the heading that sums up the whole paragraph, not just one detail. Wrong headings often match a single sentence. Do the easiest paragraphs first, then the others.",
          },
        ],
        read: {
          title: "Urban rooftop gardens",
          text: "A. In many crowded cities, flat rooftops are being transformed into gardens. These green spaces grow vegetables, flowers, and even small trees on top of offices and apartment blocks.\n\nB. The environmental benefits are significant. Plants absorb rainwater, which reduces flooding, and they cool buildings in summer, cutting the energy needed for air conditioning.\n\nC. However, building a rooftop garden is not simple. Engineers must first check that the roof can support the heavy weight of wet soil, and waterproofing must be installed to prevent leaks.",
        },
        quiz: [
          { q: "Best heading for paragraph B:", options: ["The cost of air conditioning", "How rooftop gardens help the environment", "Problems with flooding", "Types of plants"], answer: 1, why: "The whole paragraph lists environmental benefits." },
          { q: "Best heading for paragraph C:", options: ["Practical challenges of construction", "Why engineers love gardens", "Rooftop vegetables", "Summer weather"], answer: 0, why: "It explains weight and waterproofing problems." },
          { q: "Scan: What two things must be checked or installed before building?", options: ["Trees and flowers", "Roof strength and waterproofing", "Air conditioning and soil", "Rain and sunlight"], answer: 1, why: "Paragraph C mentions supporting the weight and waterproofing." },
          { q: "Why is \"Problems with flooding\" a bad heading for B?", options: ["Flooding is not mentioned", "It matches only one detail, not the whole paragraph", "It is too short", "It belongs to paragraph A"], answer: 1, why: "Headings must cover the main idea, not one detail." },
        ],
      },
    ],
  },
  {
    id: "i4",
    track: "ielts",
    title: "IELTS Writing",
    description: "Task 1 (Academic chart report or General Training letter) and Task 2 essays.",
    level: "Upper-Intermediate",
    skill: "Writing",
    lessons: [
      {
        id: "i4-1",
        title: "Task 1: Describing a Chart",
        minutes: 15,
        goal: "Write an overview and describe trends with accurate vocabulary.",
        hint: "Overview (gambaran umum) adalah bagian paling penting di Task 1. Tulis tren utama tanpa angka detail. Jangan beri opini.",
        sections: [
          {
            heading: "Four-paragraph structure",
            body: "1. Introduction: paraphrase the question. 2. Overview: the two or three biggest trends, without numbers. 3–4. Details: compare key figures. Do not give your opinion or reasons, just describe.",
          },
          {
            heading: "Trend vocabulary",
            body: "Use a variety of verbs and nouns, and adverbs for speed and size.",
            examples: ["Up: rise, increase, grow, climb / a rise, an increase", "Down: fall, decrease, drop, decline / a fall, a drop", "Stable: remain steady, level off, stay the same", "Degree: sharply, significantly, slightly, gradually"],
          },
        ],
        read: {
          title: "Chart data (described in words)",
          text: "The chart shows the percentage of households with internet access in Country X. In 2005 it was 30%. It rose to 55% in 2010, increased sharply to 85% in 2015, and then rose slightly to 90% in 2020.",
        },
        task: {
          kind: "Writing",
          prompt: "Write the overview and one detail paragraph for the chart data above (about 80 words).",
          model: "Overall, household internet access in Country X increased dramatically over the 15-year period, with the fastest growth between 2010 and 2015.\n\nIn 2005, fewer than a third of households (30%) were connected. This figure rose steadily to 55% by 2010 and then climbed sharply to 85% five years later. After 2015, growth slowed considerably, and the proportion reached 90% in 2020.",
          checklist: ["Overview starts with \"Overall\"", "Overview has no specific numbers", "Details include accurate figures and years", "No personal opinions", "Varied trend verbs"],
        },
        quiz: [
          { q: "What must an Academic Task 1 overview include?", options: ["Your opinion", "The main trends", "Every number", "Reasons for the changes"], answer: 1, why: "The overview summarises the key features." },
          { q: "Between 2015 and 2020, access ___.", options: ["rose sharply", "rose slightly", "fell", "remained steady"], answer: 1, why: "It went from 85% to 90%, a small increase." },
          { q: "Which is a noun form?", options: ["increase sharply", "a sharp increase", "increasing sharply", "sharply increased"], answer: 1, why: "\"A sharp increase\" = adjective + noun." },
          { q: "What should you NOT do in Task 1?", options: ["Paraphrase the question", "Compare figures", "Explain why the changes happened", "Use linking words"], answer: 2, why: "Describe only; do not speculate about causes." },
        ],
      },
      {
        id: "i4-2",
        title: "Task 2: The Opinion Essay",
        minutes: 18,
        goal: "Plan and write a four-paragraph essay with a clear position.",
        hint: "Habiskan 5 menit untuk merencanakan. Posisi kamu harus jelas dari pendahuluan sampai kesimpulan.",
        sections: [
          {
            heading: "Essay plan",
            body: "Introduction: paraphrase the question and give your position (thesis). Body 1: first main reason, explanation, and example. Body 2: second main reason, explanation, and example. Conclusion: restate your position in new words. Spend about 40 minutes, including 5 minutes to plan and 3 to check.",
          },
          {
            heading: "Useful thesis phrases",
            body: "Make your opinion obvious in the introduction.",
            examples: ["I strongly agree that… because…", "While some argue that…, I believe…", "This essay will argue that…"],
          },
        ],
        task: {
          kind: "Writing",
          prompt: "Some people think that children should start learning a foreign language at primary school rather than secondary school. Do you agree or disagree? Write an introduction and one body paragraph.",
          model: "It is often argued that foreign languages should be introduced in primary school instead of waiting until secondary school. I completely agree with this view, as young children learn languages more naturally and early exposure builds long-term confidence.\n\nThe main advantage of starting early is that young learners absorb new sounds and patterns with little effort. Children of six or seven are usually less afraid of making mistakes, so they are willing to repeat words and speak out loud. For instance, many Indonesian children who watch English cartoons pick up phrases and accurate pronunciation long before they study grammar formally. Starting at primary school takes advantage of this natural ability.",
          checklist: ["Paraphrased the question", "Clear position in the introduction", "Body paragraph has a topic sentence", "Explanation and a specific example", "Formal tone, no contractions"],
        },
        quiz: [
          { q: "Where should your opinion first appear?", options: ["Only in the conclusion", "In the introduction", "In body paragraph 2", "Nowhere"], answer: 1, why: "A clear thesis in the introduction supports Task Response." },
          { q: "What is the minimum word count for Task 2?", options: ["150", "200", "250", "300"], answer: 2, why: "Under 250 words loses marks." },
          { q: "What should each body paragraph contain?", options: ["Several unrelated ideas", "One main idea with explanation and example", "Only examples", "Only questions"], answer: 1, why: "One developed idea per paragraph is clear and coherent." },
          { q: "How should the conclusion restate your view?", options: ["Copy the introduction exactly", "Use new words", "Add a new argument", "Change your opinion"], answer: 1, why: "Paraphrase to show vocabulary range." },
        ],
      },
    ],
  },
  {
    id: "i5",
    track: "ielts",
    title: "IELTS Speaking",
    description: "Parts 1, 2 (cue card), and 3, with answer structures that sound natural.",
    level: "Upper-Intermediate",
    skill: "Speaking",
    lessons: [
      {
        id: "i5-1",
        title: "Part 1 and the Part 2 Cue Card",
        minutes: 14,
        goal: "Extend short answers and speak for two minutes about a topic.",
        hint: "Part 1: jawab 2–3 kalimat, jangan hanya \"Yes\". Part 2: pakai 1 menit persiapan untuk menulis kata kunci per poin di kartu.",
        sections: [
          {
            heading: "Part 1 (4–5 minutes)",
            body: "The examiner asks about familiar topics such as home, work, studies, and hobbies. Give two or three sentences: answer + reason or detail. Do not memorise answers; examiners notice.",
            examples: ["Q: Do you like reading?", "Weak: Yes.", "Better: Yes, quite a lot. I usually read novels before bed because it helps me relax."],
          },
          {
            heading: "Part 2 (3–4 minutes)",
            body: "You get a cue card with a topic and three or four bullet points. You have one minute to prepare and then speak for up to two minutes. Write key words for each bullet, then follow them in order. Add a past story to fill the time naturally.",
          },
        ],
        task: {
          kind: "Speaking",
          prompt: "Cue card: Describe a place you visited that you really enjoyed. You should say: where it was, when you went, what you did there, and explain why you enjoyed it. (Prepare for 1 minute, then speak for 2 minutes.)",
          model: "I'd like to talk about Yogyakarta, which I visited with my family about two years ago, during the school holidays. We stayed for four days. On the first day we visited Prambanan temple early in the morning, before it got too hot. Then we went to Malioboro Street, where we tried local food like gudeg and bought batik for my grandmother. On the last evening we watched a traditional dance performance. I enjoyed it so much because the city felt both relaxed and full of culture. People were friendly, and everything was affordable. It was also the first trip where I planned the schedule myself, so I felt really proud.",
          checklist: ["Covered all four bullet points", "Used past tenses correctly", "Gave specific details (names, food, activities)", "Explained why I enjoyed it", "Spoke for close to two minutes"],
        },
        quiz: [
          { q: "\"Do you work or study?\" Best Part 1 answer:", options: ["Study.", "I'm a student. I'm in my second year of accounting at a university in Semarang.", "Why do you ask?", "Let me tell you my life story…"], answer: 1, why: "Short answer + one or two details." },
          { q: "How long do you prepare for Part 2?", options: ["No time", "30 seconds", "1 minute", "5 minutes"], answer: 2, why: "One minute to make notes." },
          { q: "How long should you speak in Part 2?", options: ["Up to 2 minutes", "30 seconds", "5 minutes", "10 minutes"], answer: 0, why: "You speak for one to two minutes." },
          { q: "Why shouldn't you memorise answers?", options: ["They are too short", "Examiners notice and it can lower your score", "It's illegal", "You will forget the topic"], answer: 1, why: "Memorised language doesn't show real fluency." },
        ],
      },
      {
        id: "i5-2",
        title: "Part 3: Discussing Bigger Ideas",
        minutes: 12,
        goal: "Give longer, balanced answers to abstract questions.",
        hint: "Part 3 menanyakan topik umum (masyarakat, masa depan). Berikan pendapat, alasan, contoh, dan sisi lain (\"On the other hand...\").",
        sections: [
          {
            heading: "The OREO answer",
            body: "Part 3 questions are about society, not just you. A good answer has four parts: Opinion, Reason, Example, Other side or Outcome.",
            examples: [
              "Q: Why do people travel more than in the past?",
              "O: I think the main reason is that travel has become cheaper.",
              "R: Low-cost airlines have made flights affordable for ordinary families.",
              "E: For example, flying from Jakarta to Bali is often cheaper than taking a ferry and bus.",
              "O: On the other hand, this increase in tourism puts pressure on popular destinations.",
            ],
          },
          {
            heading: "Speculating about the future",
            body: "Many Part 3 questions ask about the future. Use phrases that show possibility.",
            examples: ["It's likely that… / It's possible that…", "In the long run, … / I'd imagine that…", "This might lead to…"],
          },
        ],
        task: {
          kind: "Speaking",
          prompt: "Answer out loud using OREO: \"Do you think people will still read printed books in the future?\"",
          model: "I think printed books will still exist, but they will be less common. The main reason is that e-books are cheaper and much easier to carry. For example, many students in my class already read textbooks on their tablets. On the other hand, a lot of people love the feeling of a real book, so I'd imagine printed books will become more like a special gift or a collector's item.",
          checklist: ["Clear opinion", "A reason", "An example", "The other side or a future outcome", "A speculation phrase (I'd imagine, it's likely)"],
        },
        quiz: [
          { q: "What does the first O in OREO stand for?", options: ["Outcome", "Opinion", "Order", "Overview"], answer: 1, why: "Opinion → Reason → Example → Other side/Outcome." },
          { q: "Part 3 questions are mainly about…", options: ["Your family members' names", "Society and general ideas", "Your address", "Grammar rules"], answer: 1, why: "Part 3 is more abstract than Part 1." },
          { q: "Which phrase speculates about the future?", options: ["Yesterday I…", "It's likely that…", "I was born in…", "Last year…"], answer: 1, why: "It shows possibility." },
          { q: "Why mention the other side?", options: ["To confuse the examiner", "To show balanced, developed thinking", "To change the topic", "To make the answer shorter"], answer: 1, why: "Balanced answers show coherence and range." },
        ],
      },
    ],
  },
];
