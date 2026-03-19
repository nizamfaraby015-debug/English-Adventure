import { Question, QuestionType } from '../types';

export type Word = { en: string; id: string; emoji?: string };

export const topicsWorld5: Record<string, Word[]> = {
  "Wild Animals": [
    { en: "lion", id: "singa", emoji: "🦁" }, { en: "tiger", id: "harimau", emoji: "🐯" }, { en: "elephant", id: "gajah", emoji: "🐘" },
    { en: "giraffe", id: "jerapah", emoji: "🦒" }, { en: "zebra", id: "zebra", emoji: "🦓" }, { en: "monkey", id: "monyet", emoji: "🐒" },
    { en: "gorilla", id: "gorila", emoji: "🦍" }, { en: "bear", id: "beruang", emoji: "🐻" }, { en: "panda", id: "panda", emoji: "🐼" },
    { en: "kangaroo", id: "kanguru", emoji: "🦘" }, { en: "koala", id: "koala", emoji: "🐨" }, { en: "rhino", id: "badak", emoji: "🦏" },
    { en: "hippo", id: "kuda nil", emoji: "🦛" }, { en: "crocodile", id: "buaya", emoji: "🐊" }, { en: "snake", id: "ular", emoji: "🐍" },
    { en: "wolf", id: "serigala", emoji: "🐺" }, { en: "fox", id: "rubah", emoji: "🦊" }, { en: "deer", id: "rusa", emoji: "🦌" },
    { en: "camel", id: "unta", emoji: "🐪" }, { en: "cheetah", id: "citah", emoji: "🐆" }
  ],
  "Professions": [
    { en: "architect", id: "arsitek", emoji: "📐" }, { en: "engineer", id: "insinyur", emoji: "👷" }, { en: "lawyer", id: "pengacara", emoji: "⚖️" },
    { en: "judge", id: "hakim", emoji: "👨‍⚖️" }, { en: "journalist", id: "wartawan", emoji: "📰" }, { en: "photographer", id: "fotografer", emoji: "📷" },
    { en: "programmer", id: "pemrogram", emoji: "💻" }, { en: "designer", id: "desainer", emoji: "🎨" }, { en: "actor", id: "aktor", emoji: "🎭" },
    { en: "actress", id: "aktris", emoji: "🎭" }, { en: "director", id: "sutradara", emoji: "🎬" }, { en: "author", id: "penulis", emoji: "✍️" },
    { en: "scientist", id: "ilmuwan", emoji: "🔬" }, { en: "researcher", id: "peneliti", emoji: "🧪" }, { en: "astronaut", id: "astronot", emoji: "🚀" },
    { en: "pilot", id: "pilot", emoji: "✈️" }, { en: "flight attendant", id: "pramugari", emoji: "👩‍✈️" }, { en: "veterinarian", id: "dokter hewan", emoji: "🐶" },
    { en: "pharmacist", id: "apoteker", emoji: "💊" }, { en: "accountant", id: "akuntan", emoji: "📊" }
  ],
  "Technology": [
    { en: "computer", id: "komputer", emoji: "💻" }, { en: "laptop", id: "laptop", emoji: "💻" }, { en: "smartphone", id: "ponsel pintar", emoji: "📱" },
    { en: "tablet", id: "tablet", emoji: "📱" }, { en: "television", id: "televisi", emoji: "📺" }, { en: "camera", id: "kamera", emoji: "📷" },
    { en: "headphones", id: "headphone", emoji: "🎧" }, { en: "earphones", id: "earphone", emoji: "🎧" }, { en: "speaker", id: "pengeras suara", emoji: "🔊" },
    { en: "microphone", id: "mikrofon", emoji: "🎤" }, { en: "keyboard", id: "papan ketik", emoji: "⌨️" }, { en: "mouse", id: "tetikus", emoji: "🖱️" },
    { en: "printer", id: "pencetak", emoji: "🖨️" }, { en: "scanner", id: "pemindai", emoji: "🖨️" }, { en: "router", id: "perute", emoji: "📶" },
    { en: "battery", id: "baterai", emoji: "🔋" }, { en: "charger", id: "pengisi daya", emoji: "🔌" }, { en: "cable", id: "kabel", emoji: "🔌" },
    { en: "screen", id: "layar", emoji: "🖥️" }, { en: "internet", id: "internet", emoji: "🌐" }
  ],
  "Space": [
    { en: "sun", id: "matahari", emoji: "☀️" }, { en: "moon", id: "bulan", emoji: "🌙" }, { en: "star", id: "bintang", emoji: "⭐" },
    { en: "planet", id: "planet", emoji: "🪐" }, { en: "earth", id: "bumi", emoji: "🌍" }, { en: "mars", id: "mars", emoji: "🔴" },
    { en: "jupiter", id: "yupiter", emoji: "🪐" }, { en: "saturn", id: "saturnus", emoji: "🪐" }, { en: "venus", id: "venus", emoji: "✨" },
    { en: "mercury", id: "merkurius", emoji: "🌑" }, { en: "uranus", id: "uranus", emoji: "🔵" }, { en: "neptune", id: "neptunus", emoji: "🔵" },
    { en: "pluto", id: "pluto", emoji: "🌑" }, { en: "galaxy", id: "galaksi", emoji: "🌌" }, { en: "universe", id: "alam semesta", emoji: "🌌" },
    { en: "comet", id: "komet", emoji: "☄️" }, { en: "asteroid", id: "asteroid", emoji: "🪨" }, { en: "meteor", id: "meteor", emoji: "🌠" },
    { en: "black hole", id: "lubang hitam", emoji: "🕳️" }, { en: "telescope", id: "teleskop", emoji: "🔭" }
  ],
  "Materials": [
    { en: "wood", id: "kayu", emoji: "🪵" }, { en: "metal", id: "logam", emoji: "🔩" }, { en: "plastic", id: "plastik", emoji: "🛍️" },
    { en: "glass", id: "kaca", emoji: "🪟" }, { en: "paper", id: "kertas", emoji: "📄" }, { en: "cardboard", id: "kardus", emoji: "📦" },
    { en: "cloth", id: "kain", emoji: "👕" }, { en: "cotton", id: "kapas", emoji: "☁️" }, { en: "silk", id: "sutra", emoji: "👘" },
    { en: "wool", id: "wol", emoji: "🧶" }, { en: "leather", id: "kulit", emoji: "👞" }, { en: "rubber", id: "karet", emoji: "🎈" },
    { en: "stone", id: "batu", emoji: "🪨" }, { en: "brick", id: "batu bata", emoji: "🧱" }, { en: "concrete", id: "beton", emoji: "🏢" },
    { en: "sand", id: "pasir", emoji: "🏖️" }, { en: "clay", id: "tanah liat", emoji: "🏺" }, { en: "gold", id: "emas", emoji: "🪙" },
    { en: "silver", id: "perak", emoji: "🥈" }, { en: "iron", id: "besi", emoji: "🧲" }
  ],
  "Adjectives": [
    { en: "big", id: "besar", emoji: "🐘" }, { en: "small", id: "kecil", emoji: "🐜" }, { en: "tall", id: "tinggi", emoji: "🦒" },
    { en: "short", id: "pendek", emoji: "📏" }, { en: "long", id: "panjang", emoji: "🐍" }, { en: "fast", id: "cepat", emoji: "🐆" },
    { en: "slow", id: "lambat", emoji: "🐢" }, { en: "heavy", id: "berat", emoji: "🐘" }, { en: "light", id: "ringan", emoji: "🪶" },
    { en: "hard", id: "keras", emoji: "🪨" }, { en: "soft", id: "lembut", emoji: "☁️" }, { en: "hot", id: "panas", emoji: "🔥" },
    { en: "cold", id: "dingin", emoji: "🧊" }, { en: "clean", id: "bersih", emoji: "✨" }, { en: "dirty", id: "kotor", emoji: "💩" },
    { en: "new", id: "baru", emoji: "🆕" }, { en: "old", id: "tua/lama", emoji: "👴" }, { en: "good", id: "baik/bagus", emoji: "👍" },
    { en: "bad", id: "buruk/jelek", emoji: "👎" }, { en: "beautiful", id: "cantik/indah", emoji: "🌸" }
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

export function generateWorld5Questions(): Question[] {
  const questions: Question[] = [];
  let idCounter = 1;

  for (const [topic, words] of Object.entries(topicsWorld5)) {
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
        
        if (topic === "Wild Animals") questionText = `What animal is this?`;
        else if (topic === "Professions") questionText = `What profession is this?`;
        else if (topic === "Technology") questionText = `What device is this?`;
        else if (topic === "Space") questionText = `What is this?`;
        else if (topic === "Materials") questionText = `What material is this?`;
        else if (topic === "Adjectives") questionText = `Which word describes this?`;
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
        
        if (topic === "Wild Animals") {
          questionText = `Complete: The ___ (${targetWord.id}) lives in the wild.`;
        } else if (topic === "Professions") {
          questionText = `Complete: He wants to be ${article} ___ (${targetWord.id}).`;
        } else if (topic === "Technology") {
          questionText = `Complete: I use my ___ (${targetWord.id}) every day.`;
        } else if (topic === "Space") {
          questionText = `Complete: Look at the ___ (${targetWord.id}) in the sky.`;
        } else if (topic === "Materials") {
          questionText = `Complete: This table is made of ___ (${targetWord.id}).`;
        } else if (topic === "Adjectives") {
          questionText = `Complete: The elephant is very ___ (${targetWord.id}).`;
        } else {
           questionText = `Complete: This is ${article} ___ (${targetWord.id}).`;
        }
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      } else if (typeNum === 3) { // Arrange words
        qType = 'arrange_words';
        let article = "a";
        if (/^[aeiou]/i.test(targetWord.en)) article = "an";

        if (topic === "Wild Animals") {
          questionText = `Arrange these words: is - This - ${article} - wild - ${targetWord.en}`;
          options = [
            `This is ${article} wild ${targetWord.en}`,
            `This ${article} is wild ${targetWord.en}`,
            `is This ${article} wild ${targetWord.en}`,
            `${article} wild ${targetWord.en} This is`
          ];
          correctAnswer = `This is ${article} wild ${targetWord.en}`;
        } else if (topic === "Professions") {
          questionText = `Arrange these words: am - I - ${article} - ${targetWord.en}`;
          options = [
            `I am ${article} ${targetWord.en}`,
            `I ${article} am ${targetWord.en}`,
            `am I ${article} ${targetWord.en}`,
            `${article} ${targetWord.en} I am`
          ];
          correctAnswer = `I am ${article} ${targetWord.en}`;
        } else if (topic === "Technology") {
          questionText = `Arrange these words: have - I - ${article} - new - ${targetWord.en}`;
          options = [
            `I have ${article} new ${targetWord.en}`,
            `I ${article} have new ${targetWord.en}`,
            `have I ${article} new ${targetWord.en}`,
            `${article} new ${targetWord.en} I have`
          ];
          correctAnswer = `I have ${article} new ${targetWord.en}`;
        } else if (topic === "Materials") {
          questionText = `Arrange these words: made - is - It - of - ${targetWord.en}`;
          options = [
            `It is made of ${targetWord.en}`,
            `It made is of ${targetWord.en}`,
            `is It made of ${targetWord.en}`,
            `of ${targetWord.en} It is made`
          ];
          correctAnswer = `It is made of ${targetWord.en}`;
        } else if (topic === "Adjectives") {
          questionText = `Arrange these words: is - very - It - ${targetWord.en}`;
          options = [
            `It is very ${targetWord.en}`,
            `It very is ${targetWord.en}`,
            `is It very ${targetWord.en}`,
            `very ${targetWord.en} It is`
          ];
          correctAnswer = `It is very ${targetWord.en}`;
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
        id: `w5_${idCounter}`,
        class: 5,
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

export const world5Questions = generateWorld5Questions();
