import { Question, QuestionType } from '../types';

export type Word = { en: string; id: string; emoji?: string };

export const topicsWorld4: Record<string, Word[]> = {
  "Rooms in a House": [
    { en: "living room", id: "ruang tamu", emoji: "🛋️" }, { en: "bedroom", id: "kamar tidur", emoji: "🛏️" }, { en: "bathroom", id: "kamar mandi", emoji: "🛁" },
    { en: "kitchen", id: "dapur", emoji: "🍳" }, { en: "dining room", id: "ruang makan", emoji: "🍽️" }, { en: "garage", id: "garasi", emoji: "🚗" },
    { en: "garden", id: "taman", emoji: "🏡" }, { en: "balcony", id: "balkon", emoji: "🏢" }, { en: "attic", id: "loteng", emoji: "🏠" },
    { en: "basement", id: "ruang bawah tanah", emoji: "🏚️" }, { en: "stairs", id: "tangga", emoji: "🪜" }, { en: "hallway", id: "lorong", emoji: "🚪" },
    { en: "roof", id: "atap", emoji: "🛖" }, { en: "window", id: "jendela", emoji: "🪟" }, { en: "door", id: "pintu", emoji: "🚪" },
    { en: "floor", id: "lantai", emoji: "🪵" }, { en: "ceiling", id: "langit-langit", emoji: "🏠" }, { en: "wall", id: "dinding", emoji: "🧱" },
    { en: "fence", id: "pagar", emoji: "🚧" }, { en: "gate", id: "gerbang", emoji: "⛩️" }
  ],
  "Sea Animals": [
    { en: "shark", id: "hiu", emoji: "🦈" }, { en: "whale", id: "paus", emoji: "🐋" }, { en: "dolphin", id: "lumba-lumba", emoji: "🐬" },
    { en: "octopus", id: "gurita", emoji: "🐙" }, { en: "squid", id: "cumi-cumi", emoji: "🦑" }, { en: "crab", id: "kepiting", emoji: "🦀" },
    { en: "lobster", id: "lobster", emoji: "🦞" }, { en: "seahorse", id: "kuda laut", emoji: "🐡" }, { en: "starfish", id: "bintang laut", emoji: "⭐" },
    { en: "jellyfish", id: "ubur-ubur", emoji: "🪼" }, { en: "turtle", id: "penyu", emoji: "🐢" }, { en: "penguin", id: "penguin", emoji: "🐧" },
    { en: "seal", id: "anjing laut", emoji: "🦭" }, { en: "walrus", id: "walrus", emoji: "🦭" }, { en: "stingray", id: "ikan pari", emoji: "🐟" },
    { en: "eel", id: "belut", emoji: "🐍" }, { en: "clam", id: "kerang", emoji: "🦪" }, { en: "coral", id: "terumbu karang", emoji: "🪸" },
    { en: "shrimp", id: "udang", emoji: "🦐" }, { en: "fish", id: "ikan", emoji: "🐟" }
  ],
  "Sickness": [
    { en: "headache", id: "sakit kepala", emoji: "🤕" }, { en: "toothache", id: "sakit gigi", emoji: "🦷" }, { en: "stomachache", id: "sakit perut", emoji: "🤢" },
    { en: "fever", id: "demam", emoji: "🤒" }, { en: "cough", id: "batuk", emoji: "🤧" }, { en: "flu", id: "flu", emoji: "🤧" },
    { en: "cold", id: "pilek", emoji: "🥶" }, { en: "sore throat", id: "sakit tenggorokan", emoji: "🗣️" }, { en: "earache", id: "sakit telinga", emoji: "👂" },
    { en: "backache", id: "sakit punggung", emoji: "💥" }, { en: "runny nose", id: "hidung meler", emoji: "💧" }, { en: "dizzy", id: "pusing", emoji: "😵" },
    { en: "asthma", id: "asma", emoji: "🫁" }, { en: "allergy", id: "alergi", emoji: "🤧" }, { en: "rash", id: "ruam", emoji: "🔴" },
    { en: "wound", id: "luka", emoji: "🩹" }, { en: "bruise", id: "memar", emoji: "🤕" }, { en: "broken leg", id: "patah kaki", emoji: "🦵" },
    { en: "broken arm", id: "patah lengan", emoji: "💪" }, { en: "medicine", id: "obat", emoji: "💊" }
  ],
  "Directions": [
    { en: "turn left", id: "belok kiri", emoji: "⬅️" }, { en: "turn right", id: "belok kanan", emoji: "➡️" }, { en: "go straight", id: "jalan lurus", emoji: "⬆️" },
    { en: "go back", id: "kembali", emoji: "⬇️" }, { en: "stop", id: "berhenti", emoji: "🛑" }, { en: "cross", id: "menyeberang", emoji: "🚶" },
    { en: "corner", id: "sudut", emoji: "📐" }, { en: "intersection", id: "persimpangan", emoji: "🛣️" }, { en: "traffic light", id: "lampu lalu lintas", emoji: "🚥" },
    { en: "bridge", id: "jembatan", emoji: "🌉" }, { en: "street", id: "jalan", emoji: "🛣️" }, { en: "road", id: "jalan raya", emoji: "🛣️" },
    { en: "sidewalk", id: "trotoar", emoji: "🚶" }, { en: "pedestrian", id: "pejalan kaki", emoji: "🚶" }, { en: "sign", id: "rambu", emoji: "🪧" },
    { en: "map", id: "peta", emoji: "🗺️" }, { en: "north", id: "utara", emoji: "🧭" }, { en: "south", id: "selatan", emoji: "🧭" },
    { en: "east", id: "timur", emoji: "🧭" }, { en: "west", id: "barat", emoji: "🧭" }
  ],
  "Musical Instruments": [
    { en: "guitar", id: "gitar", emoji: "🎸" }, { en: "piano", id: "piano", emoji: "🎹" }, { en: "violin", id: "biola", emoji: "🎻" },
    { en: "drum", id: "drum", emoji: "🥁" }, { en: "flute", id: "seruling", emoji: "🎶" }, { en: "trumpet", id: "terompet", emoji: "🎺" },
    { en: "saxophone", id: "saksofon", emoji: "🎷" }, { en: "cello", id: "selo", emoji: "🎻" }, { en: "harp", id: "harpa", emoji: "🎶" },
    { en: "accordion", id: "akordeon", emoji: "🪗" }, { en: "keyboard", id: "kibor", emoji: "🎹" }, { en: "bass", id: "bas", emoji: "🎸" },
    { en: "ukulele", id: "ukulele", emoji: "🎸" }, { en: "tambourine", id: "rebana", emoji: "🪘" }, { en: "xylophone", id: "siloform", emoji: "🎶" },
    { en: "harmonica", id: "harmonika", emoji: "🎶" }, { en: "banjo", id: "banjo", emoji: "🪕" }, { en: "cymbal", id: "simbal", emoji: "🥁" },
    { en: "triangle", id: "triangle", emoji: "🔺" }, { en: "microphone", id: "mikrofon", emoji: "🎤" }
  ],
  "School Subjects": [
    { en: "math", id: "matematika", emoji: "➕" }, { en: "science", id: "ilmu pengetahuan alam", emoji: "🔬" }, { en: "history", id: "sejarah", emoji: "📜" },
    { en: "geography", id: "geografi", emoji: "🌍" }, { en: "english", id: "bahasa inggris", emoji: "🇬🇧" }, { en: "art", id: "seni", emoji: "🎨" },
    { en: "music", id: "musik", emoji: "🎵" }, { en: "physical education", id: "pendidikan jasmani", emoji: "⚽" }, { en: "computer", id: "komputer", emoji: "💻" },
    { en: "biology", id: "biologi", emoji: "🧬" }, { en: "chemistry", id: "kimia", emoji: "🧪" }, { en: "physics", id: "fisika", emoji: "⚛️" },
    { en: "literature", id: "sastra", emoji: "📚" }, { en: "religion", id: "agama", emoji: "🕌" }, { en: "social studies", id: "ilmu pengetahuan sosial", emoji: "👥" },
    { en: "language", id: "bahasa", emoji: "🗣️" }, { en: "writing", id: "menulis", emoji: "✍️" }, { en: "reading", id: "membaca", emoji: "📖" },
    { en: "drama", id: "drama", emoji: "🎭" }, { en: "economics", id: "ekonomi", emoji: "📈" }
  ]
};

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function generateWorld4Questions(): Question[] {
  const questions: Question[] = [];
  let idCounter = 1;

  for (const [topic, words] of Object.entries(topicsWorld4)) {
    const generatedQuestions = new Set<string>();
    let qNumber = 1;
    let attempts = 0;

    let wordIndex = 0;
    const shuffledWords = shuffle(words);

    while (qNumber <= 50) {
      const targetWord = shuffledWords[wordIndex % shuffledWords.length];
      wordIndex++;
      
      const typeNum = Math.floor(Math.random() * 5);
      
      let questionText = "";
      let options: string[] = [];
      let correctAnswer = "";
      let qType: QuestionType = 'multiple_choice';
      let image = "";
      let audioText = "";

      const distractors = shuffle(words.filter(w => w.en !== targetWord.en)).slice(0, 3);

      if (typeNum === 0) { // Guess picture
        qType = 'guess_picture';
        let category = topic.toLowerCase();
        
        if (topic === "Rooms in a House") questionText = `What room is this?`;
        else if (topic === "Sea Animals") questionText = `What animal is this?`;
        else if (topic === "Sickness") questionText = `What sickness is this?`;
        else if (topic === "Directions") questionText = `What direction is this?`;
        else if (topic === "Musical Instruments") questionText = `What instrument is this?`;
        else if (topic === "School Subjects") questionText = `What subject is this?`;
        else questionText = `What ${category} is this?`;

        image = targetWord.emoji || "❓";
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      } else if (typeNum === 1) { // Match vocab
        qType = 'match_vocab';
        if (Math.random() > 0.5) {
          questionText = `Which one is "${targetWord.id}"?`;
          options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
          correctAnswer = capitalize(targetWord.en);
        } else {
          questionText = `What is the meaning of "${targetWord.en}"?`;
          options = [capitalize(targetWord.id), ...distractors.map(d => capitalize(d.id))];
          correctAnswer = capitalize(targetWord.id);
        }
      } else if (typeNum === 2) { // Multiple choice (Complete sentence)
        qType = 'multiple_choice';
        let article = "a";
        if (/^[aeiou]/i.test(targetWord.en)) article = "an";
        
        if (topic === "Rooms in a House") {
          questionText = `Complete: I am in the ___ (${targetWord.id}).`;
        } else if (topic === "Sea Animals") {
          questionText = `Complete: The ___ (${targetWord.id}) swims in the sea.`;
        } else if (topic === "Sickness") {
          questionText = `Complete: I have a ___ (${targetWord.id}).`;
        } else if (topic === "Directions") {
          questionText = `Complete: You must ___ (${targetWord.id}) here.`;
        } else if (topic === "Musical Instruments") {
          questionText = `Complete: I can play the ___ (${targetWord.id}).`;
        } else if (topic === "School Subjects") {
          questionText = `Complete: My favorite subject is ___ (${targetWord.id}).`;
        } else {
           questionText = `Complete: This is ${article} ___ (${targetWord.id}).`;
        }
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      } else if (typeNum === 3) { // Arrange words
        qType = 'arrange_words';
        let article = "a";
        if (/^[aeiou]/i.test(targetWord.en)) article = "an";

        if (topic === "Rooms in a House") {
          questionText = `Arrange these words: am - I - in - the - ${targetWord.en}`;
          options = [
            `I am in the ${targetWord.en}`,
            `I in the am ${targetWord.en}`,
            `am I in the ${targetWord.en}`,
            `the ${targetWord.en} I am in`
          ];
          correctAnswer = `I am in the ${targetWord.en}`;
        } else if (topic === "Sea Animals") {
          questionText = `Arrange these words: is - This - ${article} - ${targetWord.en}`;
          options = [
            `This is ${article} ${targetWord.en}`,
            `This ${article} is ${targetWord.en}`,
            `is This ${article} ${targetWord.en}`,
            `${article} ${targetWord.en} This is`
          ];
          correctAnswer = `This is ${article} ${targetWord.en}`;
        } else if (topic === "Sickness") {
          questionText = `Arrange these words: have - I - a - ${targetWord.en}`;
          options = [
            `I have a ${targetWord.en}`,
            `I a have ${targetWord.en}`,
            `have I a ${targetWord.en}`,
            `a ${targetWord.en} I have`
          ];
          correctAnswer = `I have a ${targetWord.en}`;
        } else if (topic === "Musical Instruments") {
          questionText = `Arrange these words: play - can - I - the - ${targetWord.en}`;
          options = [
            `I can play the ${targetWord.en}`,
            `I play can the ${targetWord.en}`,
            `can I play the ${targetWord.en}`,
            `the ${targetWord.en} I can play`
          ];
          correctAnswer = `I can play the ${targetWord.en}`;
        } else {
          questionText = `Arrange these words: ${article} - is - This - ${targetWord.en}`;
          options = [
            `This is ${article} ${targetWord.en}`,
            `This ${article} is ${targetWord.en}`,
            `${article} This is ${targetWord.en}`,
            `is This ${article} ${targetWord.en}`
          ];
          correctAnswer = `This is ${article} ${targetWord.en}`;
        }
      } else if (typeNum === 4) { // Listening
        qType = 'listening';
        questionText = `Listen and choose the correct word!`;
        audioText = targetWord.en;
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      }

      const uniqueKey = `${qType} | ${targetWord.en} | ${questionText}`;
      if (generatedQuestions.has(uniqueKey)) {
        attempts++;
        if (attempts > 1000) {
          console.warn(`Could not generate 50 unique questions for ${topic}. Stopped at ${qNumber - 1}`);
          break;
        }
        continue;
      }
      generatedQuestions.add(uniqueKey);
      attempts = 0;

      const shuffledOptions = shuffle(options);
      
      const stage = Math.ceil(qNumber / 5);

      questions.push({
        id: `w4_${idCounter}`,
        class: 4,
        level: topic,
        stage: stage,
        type: qType,
        question: questionText,
        options: shuffledOptions,
        answer: correctAnswer,
        image: image,
        audioText: audioText
      });

      idCounter++;
      qNumber++;
    }
  }

  return questions;
}

export const world4Questions = generateWorld4Questions();
