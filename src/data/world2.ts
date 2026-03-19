import { Question, QuestionType } from '../types';

export type Word = { en: string; id: string; emoji?: string };

export const topicsWorld2: Record<string, Word[]> = {
  "Vegetables": [
    { en: "carrot", id: "wortel", emoji: "🥕" }, { en: "potato", id: "kentang", emoji: "🥔" }, { en: "tomato", id: "tomat", emoji: "🍅" },
    { en: "onion", id: "bawang bombay", emoji: "🧅" }, { en: "garlic", id: "bawang putih", emoji: "🧄" }, { en: "cabbage", id: "kubis", emoji: "🥬" },
    { en: "broccoli", id: "brokoli", emoji: "🥦" }, { en: "spinach", id: "bayam", emoji: "🍃" }, { en: "corn", id: "jagung", emoji: "🌽" },
    { en: "mushroom", id: "jamur", emoji: "🍄" }, { en: "cucumber", id: "mentimun", emoji: "🥒" }, { en: "eggplant", id: "terong", emoji: "🍆" },
    { en: "chili", id: "cabai", emoji: "🌶️" }, { en: "pumpkin", id: "labu", emoji: "🎃" }, { en: "bean", id: "kacang", emoji: "🫘" },
    { en: "pea", id: "kacang polong", emoji: "🫛" }, { en: "celery", id: "seledri", emoji: "🌿" }, { en: "lettuce", id: "selada", emoji: "🥬" },
    { en: "ginger", id: "jahe", emoji: "🫚" }, { en: "radish", id: "lobak", emoji: "🥕" }
  ],
  "Transportation": [
    { en: "car", id: "mobil", emoji: "🚗" }, { en: "bus", id: "bus", emoji: "🚌" }, { en: "train", id: "kereta api", emoji: "🚂" },
    { en: "bicycle", id: "sepeda", emoji: "🚲" }, { en: "motorcycle", id: "sepeda motor", emoji: "🏍️" }, { en: "airplane", id: "pesawat terbang", emoji: "✈️" },
    { en: "ship", id: "kapal laut", emoji: "🚢" }, { en: "boat", id: "perahu", emoji: "⛵" }, { en: "helicopter", id: "helikopter", emoji: "🚁" },
    { en: "truck", id: "truk", emoji: "🚚" }, { en: "taxi", id: "taksi", emoji: "🚕" }, { en: "ambulance", id: "ambulans", emoji: "🚑" },
    { en: "police car", id: "mobil polisi", emoji: "🚓" }, { en: "fire engine", id: "pemadam kebakaran", emoji: "🚒" }, { en: "scooter", id: "skuter", emoji: "🛴" },
    { en: "tractor", id: "traktor", emoji: "🚜" }, { en: "submarine", id: "kapal selam", emoji: "🛥️" }, { en: "rocket", id: "roket", emoji: "🚀" },
    { en: "van", id: "mobil van", emoji: "🚐" }, { en: "cart", id: "gerobak", emoji: "🛒" }
  ],
  "Jobs": [
    { en: "teacher", id: "guru", emoji: "👩‍🏫" }, { en: "doctor", id: "dokter", emoji: "👨‍⚕️" }, { en: "nurse", id: "perawat", emoji: "👩‍⚕️" },
    { en: "police", id: "polisi", emoji: "👮" }, { en: "farmer", id: "petani", emoji: "👨‍🌾" }, { en: "chef", id: "koki", emoji: "👨‍🍳" },
    { en: "pilot", id: "pilot", emoji: "👨‍✈️" }, { en: "driver", id: "sopir", emoji: "🚌" }, { en: "singer", id: "penyanyi", emoji: "👨‍🎤" },
    { en: "dancer", id: "penari", emoji: "💃" }, { en: "student", id: "murid", emoji: "🧑‍🎓" }, { en: "firefighter", id: "pemadam kebakaran", emoji: "👨‍🚒" },
    { en: "soldier", id: "tentara", emoji: "🪖" }, { en: "artist", id: "seniman", emoji: "👨‍🎨" }, { en: "mechanic", id: "montir", emoji: "👨‍🔧" },
    { en: "postman", id: "tukang pos", emoji: "📮" }, { en: "dentist", id: "dokter gigi", emoji: "🦷" }, { en: "scientist", id: "ilmuwan", emoji: "👨‍🔬" },
    { en: "astronaut", id: "astronot", emoji: "🧑‍🚀" }, { en: "judge", id: "hakim", emoji: "⚖️" }
  ],
  "Daily activities": [
    { en: "wake up", id: "bangun tidur", emoji: "🥱" }, { en: "take a bath", id: "mandi", emoji: "🛁" }, { en: "brush teeth", id: "sikat gigi", emoji: "🪥" },
    { en: "get dressed", id: "berpakaian", emoji: "👕" }, { en: "eat breakfast", id: "sarapan", emoji: "🍳" }, { en: "go to school", id: "pergi ke sekolah", emoji: "🎒" },
    { en: "study", id: "belajar", emoji: "📖" }, { en: "play", id: "bermain", emoji: "⚽" }, { en: "go home", id: "pulang", emoji: "🏠" },
    { en: "eat lunch", id: "makan siang", emoji: "🍱" }, { en: "take a nap", id: "tidur siang", emoji: "😴" }, { en: "watch TV", id: "menonton TV", emoji: "📺" },
    { en: "read a book", id: "membaca buku", emoji: "📚" }, { en: "do homework", id: "mengerjakan PR", emoji: "✍️" }, { en: "eat dinner", id: "makan malam", emoji: "🍽️" },
    { en: "go to sleep", id: "pergi tidur", emoji: "🛌" }, { en: "wash hands", id: "cuci tangan", emoji: "🧼" }, { en: "sweep the floor", id: "menyapu lantai", emoji: "🧹" },
    { en: "help mother", id: "membantu ibu", emoji: "👩‍👧" }, { en: "pray", id: "berdoa", emoji: "🤲" }
  ],
  "Weather": [
    { en: "sunny", id: "cerah", emoji: "☀️" }, { en: "cloudy", id: "berawan", emoji: "☁️" }, { en: "rainy", id: "hujan", emoji: "🌧️" },
    { en: "windy", id: "berangin", emoji: "🌬️" }, { en: "snowy", id: "bersalju", emoji: "❄️" }, { en: "stormy", id: "badai", emoji: "⛈️" },
    { en: "foggy", id: "berkabut", emoji: "🌫️" }, { en: "hot", id: "panas", emoji: "🥵" }, { en: "cold", id: "dingin", emoji: "🥶" },
    { en: "warm", id: "hangat", emoji: "🌡️" }, { en: "cool", id: "sejuk", emoji: "🍃" }, { en: "rainbow", id: "pelangi", emoji: "🌈" },
    { en: "lightning", id: "petir", emoji: "⚡" }, { en: "thunder", id: "guruh", emoji: "🌩️" }, { en: "clear", id: "cerah/bersih", emoji: "🌤️" },
    { en: "wet", id: "basah", emoji: "💧" }, { en: "dry", id: "kering", emoji: "🏜️" }, { en: "breeze", id: "angin sepoi-sepoi", emoji: "🎐" },
    { en: "tornado", id: "angin puting beliung", emoji: "🌪️" }, { en: "hail", id: "hujan es", emoji: "🌨️" }
  ],
  "Toys": [
    { en: "doll", id: "boneka", emoji: "🪆" }, { en: "ball", id: "bola", emoji: "⚽" }, { en: "kite", id: "layang-layang", emoji: "🪁" },
    { en: "robot", id: "robot", emoji: "🤖" }, { en: "toy car", id: "mobil-mobilan", emoji: "🏎️" }, { en: "blocks", id: "balok mainan", emoji: "🧱" },
    { en: "puzzle", id: "teka-teki", emoji: "🧩" }, { en: "teddy bear", id: "beruang teddy", emoji: "🧸" }, { en: "yoyo", id: "yoyo", emoji: "🪀" },
    { en: "jump rope", id: "lompat tali", emoji: "➰" }, { en: "balloon", id: "balon", emoji: "🎈" }, { en: "train toy", id: "kereta mainan", emoji: "🚂" },
    { en: "action figure", id: "figur aksi", emoji: "🦸" }, { en: "water gun", id: "pistol air", emoji: "🔫" }, { en: "spinning top", id: "gasing", emoji: "🌀" },
    { en: "rubik", id: "rubik", emoji: "🎲" }, { en: "slingshot", id: "ketapel", emoji: "🏹" }, { en: "marbles", id: "kelereng", emoji: "🎱" },
    { en: "skateboard", id: "papan luncur", emoji: "🛹" }, { en: "drum", id: "drum", emoji: "🥁" }
  ],
  "Food and drink": [
    { en: "rice", id: "nasi", emoji: "🍚" }, { en: "bread", id: "roti", emoji: "🍞" }, { en: "egg", id: "telur", emoji: "🥚" },
    { en: "meat", id: "daging", emoji: "🥩" }, { en: "chicken", id: "ayam", emoji: "🍗" }, { en: "fish", id: "ikan", emoji: "🐟" },
    { en: "soup", id: "sup", emoji: "🥣" }, { en: "noodle", id: "mie", emoji: "🍜" }, { en: "cake", id: "kue", emoji: "🍰" },
    { en: "chocolate", id: "cokelat", emoji: "🍫" }, { en: "ice cream", id: "es krim", emoji: "🍦" }, { en: "candy", id: "permen", emoji: "🍬" },
    { en: "water", id: "air", emoji: "💧" }, { en: "milk", id: "susu", emoji: "🥛" }, { en: "tea", id: "teh", emoji: "🍵" },
    { en: "coffee", id: "kopi", emoji: "☕" }, { en: "juice", id: "jus", emoji: "🧃" }, { en: "cheese", id: "keju", emoji: "🧀" },
    { en: "butter", id: "mentega", emoji: "🧈" }, { en: "honey", id: "madu", emoji: "🍯" }
  ],
  "Clothes": [
    { en: "shirt", id: "kemeja", emoji: "👔" }, { en: "t-shirt", id: "kaos", emoji: "👕" }, { en: "pants", id: "celana panjang", emoji: "👖" },
    { en: "shorts", id: "celana pendek", emoji: "🩳" }, { en: "skirt", id: "rok", emoji: "👗" }, { en: "dress", id: "gaun", emoji: "👗" },
    { en: "jacket", id: "jaket", emoji: "🧥" }, { en: "sweater", id: "baju hangat", emoji: "🧥" }, { en: "socks", id: "kaos kaki", emoji: "🧦" },
    { en: "shoes", id: "sepatu", emoji: "👞" }, { en: "hat", id: "topi", emoji: "🧢" }, { en: "cap", id: "topi pet", emoji: "🧢" },
    { en: "tie", id: "dasi", emoji: "👔" }, { en: "belt", id: "sabuk", emoji: "🥋" }, { en: "gloves", id: "sarung tangan", emoji: "🧤" },
    { en: "scarf", id: "syal", emoji: "🧣" }, { en: "uniform", id: "seragam", emoji: "🧑‍🎓" }, { en: "pajamas", id: "piyama", emoji: "🛌" },
    { en: "raincoat", id: "jas hujan", emoji: "🧥" }, { en: "boots", id: "sepatu bot", emoji: "🥾" }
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

export function generateWorld2Questions(): Question[] {
  const questions: Question[] = [];
  let idCounter = 1;

  for (const [topic, words] of Object.entries(topicsWorld2)) {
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
        if (category === "vegetables") category = "vegetable";
        if (category === "toys") category = "toy";
        if (category === "clothes") category = "clothing item";
        
        if (topic === "Jobs") questionText = `What job is this?`;
        else if (topic === "Daily activities") questionText = `What activity is this?`;
        else if (topic === "Weather") questionText = `What weather is this?`;
        else if (topic === "Food and drink") questionText = `What food/drink is this?`;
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
        
        if (topic === "Jobs") {
          const pronoun = Math.random() > 0.5 ? "He" : "She";
          questionText = `Complete: ${pronoun} is ${article} ___ (${targetWord.id}).`;
        } else if (topic === "Daily activities") {
          questionText = `Complete: I ___ (${targetWord.id}) every day.`;
        } else if (topic === "Weather") {
          questionText = `Complete: The weather is ___ (${targetWord.id}) today.`;
        } else if (topic === "Food and drink") {
          questionText = `Complete: I like to eat/drink ___ (${targetWord.id}).`;
        } else if (topic === "Clothes") {
          questionText = `Complete: I am wearing a ___ (${targetWord.id}).`;
        } else {
           questionText = `Complete: This is ${article} ___ (${targetWord.id}).`;
        }
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      } else if (typeNum === 3) { // Arrange words
        qType = 'arrange_words';
        let article = "a";
        if (/^[aeiou]/i.test(targetWord.en)) article = "an";

        if (topic === "Jobs") {
          questionText = `Arrange these words: is - He - ${article} - ${targetWord.en}`;
          options = [
            `He is ${article} ${targetWord.en}`,
            `He ${article} is ${targetWord.en}`,
            `is He ${article} ${targetWord.en}`,
            `${article} He is ${targetWord.en}`
          ];
          correctAnswer = `He is ${article} ${targetWord.en}`;
        } else if (topic === "Daily activities") {
          const words = targetWord.en.split(" ");
          if (words.length === 2) {
            questionText = `Arrange these words: I - ${words[1]} - ${words[0]}`;
            options = [
              `I ${words[0]} ${words[1]}`,
              `I ${words[1]} ${words[0]}`,
              `${words[0]} I ${words[1]}`,
              `${words[1]} ${words[0]} I`
            ];
            correctAnswer = `I ${targetWord.en}`;
          } else {
            questionText = `Arrange these words: day - I - every - ${targetWord.en}`;
            options = [
              `I ${targetWord.en} every day`,
              `I every day ${targetWord.en}`,
              `every day I ${targetWord.en}`,
              `${targetWord.en} I every day`
            ];
            correctAnswer = `I ${targetWord.en} every day`;
          }
        } else if (topic === "Weather") {
          questionText = `Arrange these words: is - It - ${targetWord.en}`;
          options = [
            `It is ${targetWord.en}`,
            `It ${targetWord.en} is`,
            `is It ${targetWord.en}`,
            `${targetWord.en} It is`
          ];
          correctAnswer = `It is ${targetWord.en}`;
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
        id: `w2_${idCounter}`,
        class: 2,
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

export const world2Questions = generateWorld2Questions();
