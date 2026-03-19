import { Question, QuestionType } from '../types';

export type Word = { en: string; id: string; emoji?: string };

export const topicsWorld3: Record<string, Word[]> = {
  "Places": [
    { en: "school", id: "sekolah", emoji: "🏫" }, { en: "hospital", id: "rumah sakit", emoji: "🏥" }, { en: "bank", id: "bank", emoji: "🏦" },
    { en: "market", id: "pasar", emoji: "🛒" }, { en: "supermarket", id: "pasar swalayan", emoji: "🏬" }, { en: "park", id: "taman", emoji: "🏞️" },
    { en: "zoo", id: "kebun binatang", emoji: "🦁" }, { en: "library", id: "perpustakaan", emoji: "📚" }, { en: "museum", id: "museum", emoji: "🏛️" },
    { en: "restaurant", id: "restoran", emoji: "🍽️" }, { en: "cafe", id: "kafe", emoji: "☕" }, { en: "post office", id: "kantor pos", emoji: "📮" },
    { en: "police station", id: "kantor polisi", emoji: "🚓" }, { en: "fire station", id: "stasiun pemadam kebakaran", emoji: "🚒" }, { en: "airport", id: "bandara", emoji: "✈️" },
    { en: "train station", id: "stasiun kereta", emoji: "🚉" }, { en: "bus station", id: "terminal bus", emoji: "🚌" }, { en: "hotel", id: "hotel", emoji: "🏨" },
    { en: "cinema", id: "bioskop", emoji: "🎬" }, { en: "beach", id: "pantai", emoji: "🏖️" }
  ],
  "Sports": [
    { en: "football", id: "sepak bola", emoji: "⚽" }, { en: "basketball", id: "bola basket", emoji: "🏀" }, { en: "tennis", id: "tenis", emoji: "🎾" },
    { en: "volleyball", id: "bola voli", emoji: "🏐" }, { en: "badminton", id: "bulu tangkis", emoji: "🏸" }, { en: "swimming", id: "berenang", emoji: "🏊" },
    { en: "running", id: "lari", emoji: "🏃" }, { en: "cycling", id: "bersepeda", emoji: "🚴" }, { en: "boxing", id: "tinju", emoji: "🥊" },
    { en: "karate", id: "karate", emoji: "🥋" }, { en: "gymnastics", id: "senam", emoji: "🤸" }, { en: "golf", id: "golf", emoji: "⛳" },
    { en: "baseball", id: "bisbol", emoji: "⚾" }, { en: "table tennis", id: "tenis meja", emoji: "🏓" }, { en: "surfing", id: "berselancar", emoji: "🏄" },
    { en: "skiing", id: "bermain ski", emoji: "⛷️" }, { en: "skating", id: "sepatu roda", emoji: "⛸️" }, { en: "archery", id: "panahan", emoji: "🏹" },
    { en: "wrestling", id: "gulat", emoji: "🤼" }, { en: "weightlifting", id: "angkat besi", emoji: "🏋️" }
  ],
  "Nature": [
    { en: "tree", id: "pohon", emoji: "🌳" }, { en: "flower", id: "bunga", emoji: "🌸" }, { en: "grass", id: "rumput", emoji: "🌿" },
    { en: "leaf", id: "daun", emoji: "🍃" }, { en: "mountain", id: "gunung", emoji: "⛰️" }, { en: "river", id: "sungai", emoji: "🏞️" },
    { en: "lake", id: "danau", emoji: "🌊" }, { en: "ocean", id: "lautan", emoji: "🌊" }, { en: "beach", id: "pantai", emoji: "🏖️" },
    { en: "island", id: "pulau", emoji: "🏝️" }, { en: "forest", id: "hutan", emoji: "🌲" }, { en: "desert", id: "gurun", emoji: "🏜️" },
    { en: "sky", id: "langit", emoji: "🌌" }, { en: "sun", id: "matahari", emoji: "☀️" }, { en: "moon", id: "bulan", emoji: "🌙" },
    { en: "star", id: "bintang", emoji: "⭐" }, { en: "cloud", id: "awan", emoji: "☁️" }, { en: "rain", id: "hujan", emoji: "🌧️" },
    { en: "snow", id: "salju", emoji: "❄️" }, { en: "wind", id: "angin", emoji: "🌬️" }
  ],
  "Hobbies": [
    { en: "reading", id: "membaca", emoji: "📖" }, { en: "writing", id: "menulis", emoji: "✍️" }, { en: "drawing", id: "menggambar", emoji: "🎨" },
    { en: "singing", id: "menyanyi", emoji: "🎤" }, { en: "dancing", id: "menari", emoji: "💃" }, { en: "swimming", id: "berenang", emoji: "🏊" },
    { en: "cooking", id: "memasak", emoji: "🍳" }, { en: "fishing", id: "memancing", emoji: "🎣" }, { en: "gardening", id: "berkebun", emoji: "🪴" },
    { en: "playing football", id: "bermain sepak bola", emoji: "⚽" }, { en: "playing basketball", id: "bermain bola basket", emoji: "🏀" }, { en: "playing tennis", id: "bermain tenis", emoji: "🎾" },
    { en: "playing guitar", id: "bermain gitar", emoji: "🎸" }, { en: "playing piano", id: "bermain piano", emoji: "🎹" }, { en: "listening to music", id: "mendengarkan musik", emoji: "🎧" },
    { en: "watching movies", id: "menonton film", emoji: "🎬" }, { en: "playing games", id: "bermain game", emoji: "🎮" }, { en: "cycling", id: "bersepeda", emoji: "🚴" },
    { en: "photography", id: "fotografi", emoji: "📷" }, { en: "traveling", id: "bepergian", emoji: "🧳" }
  ],
  "Days and Months": [
    { en: "Monday", id: "Senin", emoji: "📅" }, { en: "Tuesday", id: "Selasa", emoji: "📅" }, { en: "Wednesday", id: "Rabu", emoji: "📅" },
    { en: "Thursday", id: "Kamis", emoji: "📅" }, { en: "Friday", id: "Jumat", emoji: "📅" }, { en: "Saturday", id: "Sabtu", emoji: "📅" },
    { en: "Sunday", id: "Minggu", emoji: "📅" }, { en: "January", id: "Januari", emoji: "🗓️" }, { en: "February", id: "Februari", emoji: "🗓️" },
    { en: "March", id: "Maret", emoji: "🗓️" }, { en: "April", id: "April", emoji: "🗓️" }, { en: "May", id: "Mei", emoji: "🗓️" },
    { en: "June", id: "Juni", emoji: "🗓️" }, { en: "July", id: "Juli", emoji: "🗓️" }, { en: "August", id: "Agustus", emoji: "🗓️" },
    { en: "September", id: "September", emoji: "🗓️" }, { en: "October", id: "Oktober", emoji: "🗓️" }, { en: "November", id: "November", emoji: "🗓️" },
    { en: "December", id: "Desember", emoji: "🗓️" }, { en: "weekend", id: "akhir pekan", emoji: "🎉" }
  ],
  "Feelings": [
    { en: "happy", id: "senang", emoji: "😊" }, { en: "sad", id: "sedih", emoji: "😢" }, { en: "angry", id: "marah", emoji: "😠" },
    { en: "scared", id: "takut", emoji: "😨" }, { en: "surprised", id: "terkejut", emoji: "😲" }, { en: "tired", id: "lelah", emoji: "😫" },
    { en: "sleepy", id: "mengantuk", emoji: "🥱" }, { en: "hungry", id: "lapar", emoji: "🤤" }, { en: "thirsty", id: "haus", emoji: "🥵" },
    { en: "bored", id: "bosan", emoji: "😒" }, { en: "excited", id: "bersemangat", emoji: "🤩" }, { en: "nervous", id: "gugup", emoji: "😬" },
    { en: "confused", id: "bingung", emoji: "😕" }, { en: "proud", id: "bangga", emoji: "😌" }, { en: "shy", id: "malu", emoji: "😳" },
    { en: "sick", id: "sakit", emoji: "🤒" }, { en: "dizzy", id: "pusing", emoji: "😵" }, { en: "cold", id: "kedinginan", emoji: "🥶" },
    { en: "hot", id: "kepanasan", emoji: "🥵" }, { en: "worried", id: "khawatir", emoji: "😟" }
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

export function generateWorld3Questions(): Question[] {
  const questions: Question[] = [];
  let idCounter = 1;

  for (const [topic, words] of Object.entries(topicsWorld3)) {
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
        
        if (topic === "Places") questionText = `What place is this?`;
        else if (topic === "Sports") questionText = `What sport is this?`;
        else if (topic === "Nature") questionText = `What is this?`;
        else if (topic === "Hobbies") questionText = `What hobby is this?`;
        else if (topic === "Feelings") questionText = `How does he/she feel?`;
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
        
        if (topic === "Places") {
          questionText = `Complete: I go to the ___ (${targetWord.id}).`;
        } else if (topic === "Sports") {
          questionText = `Complete: I like playing ___ (${targetWord.id}).`;
        } else if (topic === "Nature") {
          questionText = `Complete: Look at the beautiful ___ (${targetWord.id}).`;
        } else if (topic === "Hobbies") {
          questionText = `Complete: My hobby is ___ (${targetWord.id}).`;
        } else if (topic === "Feelings") {
          questionText = `Complete: I feel ___ (${targetWord.id}) today.`;
        } else {
           questionText = `Complete: This is ${article} ___ (${targetWord.id}).`;
        }
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      } else if (typeNum === 3) { // Arrange words
        qType = 'arrange_words';
        let article = "a";
        if (/^[aeiou]/i.test(targetWord.en)) article = "an";

        if (topic === "Places") {
          questionText = `Arrange these words: the - to - go - I - ${targetWord.en}`;
          options = [
            `I go to the ${targetWord.en}`,
            `I to go the ${targetWord.en}`,
            `to go I the ${targetWord.en}`,
            `the ${targetWord.en} I go to`
          ];
          correctAnswer = `I go to the ${targetWord.en}`;
        } else if (topic === "Sports") {
          questionText = `Arrange these words: playing - like - I - ${targetWord.en}`;
          options = [
            `I like playing ${targetWord.en}`,
            `I playing like ${targetWord.en}`,
            `like I playing ${targetWord.en}`,
            `playing ${targetWord.en} I like`
          ];
          correctAnswer = `I like playing ${targetWord.en}`;
        } else if (topic === "Feelings") {
          questionText = `Arrange these words: am - I - ${targetWord.en}`;
          options = [
            `I am ${targetWord.en}`,
            `I ${targetWord.en} am`,
            `am I ${targetWord.en}`,
            `${targetWord.en} I am`
          ];
          correctAnswer = `I am ${targetWord.en}`;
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
        id: `w3_${idCounter}`,
        class: 3,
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

export const world3Questions = generateWorld3Questions();
