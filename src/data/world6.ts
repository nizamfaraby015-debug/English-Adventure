import { Question, QuestionType } from '../types';

export type Word = { en: string; id: string; emoji?: string };

export const topicsWorld6: Record<string, Word[]> = {
  "Environment": [
    { en: "forest", id: "hutan", emoji: "🌲" }, { en: "mountain", id: "gunung", emoji: "⛰️" }, { en: "river", id: "sungai", emoji: "🏞️" },
    { en: "ocean", id: "samudra", emoji: "🌊" }, { en: "tree", id: "pohon", emoji: "🌳" }, { en: "flower", id: "bunga", emoji: "🌸" },
    { en: "grass", id: "rumput", emoji: "🌿" }, { en: "pollution", id: "polusi", emoji: "🏭" }, { en: "recycle", id: "daur ulang", emoji: "♻️" },
    { en: "trash", id: "sampah", emoji: "🗑️" }, { en: "earth", id: "bumi", emoji: "🌍" }, { en: "nature", id: "alam", emoji: "🍃" },
    { en: "plant", id: "tanaman", emoji: "🪴" }, { en: "leaf", id: "daun", emoji: "🍂" }, { en: "rock", id: "batu", emoji: "🪨" },
    { en: "sand", id: "pasir", emoji: "🏖️" }, { en: "island", id: "pulau", emoji: "🏝️" }, { en: "volcano", id: "gunung berapi", emoji: "🌋" },
    { en: "waterfall", id: "air terjun", emoji: "🌊" }, { en: "desert", id: "gurun", emoji: "🏜️" }
  ],
  "Public Places": [
    { en: "hospital", id: "rumah sakit", emoji: "🏥" }, { en: "bank", id: "bank", emoji: "🏦" }, { en: "post office", id: "kantor pos", emoji: "🏤" },
    { en: "police station", id: "kantor polisi", emoji: "🚓" }, { en: "fire station", id: "pemadam kebakaran", emoji: "🚒" }, { en: "airport", id: "bandara", emoji: "✈️" },
    { en: "train station", id: "stasiun kereta", emoji: "🚉" }, { en: "bus stop", id: "halte bus", emoji: "🚏" }, { en: "library", id: "perpustakaan", emoji: "📚" },
    { en: "museum", id: "museum", emoji: "🏛️" }, { en: "park", id: "taman", emoji: "🏞️" }, { en: "zoo", id: "kebun binatang", emoji: "🦓" },
    { en: "supermarket", id: "pasar swalayan", emoji: "🛒" }, { en: "bakery", id: "toko roti", emoji: "🥖" }, { en: "restaurant", id: "restoran", emoji: "🍽️" },
    { en: "hotel", id: "hotel", emoji: "🏨" }, { en: "cinema", id: "bioskop", emoji: "🍿" }, { en: "stadium", id: "stadion", emoji: "🏟️" },
    { en: "pharmacy", id: "apotek", emoji: "💊" }, { en: "mall", id: "pusat perbelanjaan", emoji: "🛍️" }
  ],
  "Transportation": [
    { en: "car", id: "mobil", emoji: "🚗" }, { en: "bus", id: "bus", emoji: "🚌" }, { en: "train", id: "kereta api", emoji: "🚆" },
    { en: "airplane", id: "pesawat terbang", emoji: "✈️" }, { en: "ship", id: "kapal", emoji: "🚢" }, { en: "boat", id: "perahu", emoji: "⛵" },
    { en: "bicycle", id: "sepeda", emoji: "🚲" }, { en: "motorcycle", id: "sepeda motor", emoji: "🏍️" }, { en: "helicopter", id: "helikopter", emoji: "🚁" },
    { en: "truck", id: "truk", emoji: "🚚" }, { en: "taxi", id: "taksi", emoji: "🚕" }, { en: "subway", id: "kereta bawah tanah", emoji: "🚇" },
    { en: "scooter", id: "skuter", emoji: "🛴" }, { en: "ambulance", id: "ambulans", emoji: "🚑" }, { en: "fire truck", id: "truk pemadam", emoji: "🚒" },
    { en: "police car", id: "mobil polisi", emoji: "🚓" }, { en: "tractor", id: "traktor", emoji: "🚜" }, { en: "van", id: "mobil van", emoji: "🚐" },
    { en: "ferry", id: "kapal feri", emoji: "⛴️" }, { en: "rocket", id: "roket", emoji: "🚀" }
  ],
  "Daily Routines": [
    { en: "wake up", id: "bangun tidur", emoji: "🥱" }, { en: "brush teeth", id: "sikat gigi", emoji: "🪥" }, { en: "take a bath", id: "mandi", emoji: "🛁" },
    { en: "get dressed", id: "berpakaian", emoji: "👕" }, { en: "eat breakfast", id: "sarapan", emoji: "🍳" }, { en: "go to school", id: "pergi ke sekolah", emoji: "🎒" },
    { en: "study", id: "belajar", emoji: "📖" }, { en: "play", id: "bermain", emoji: "⚽" }, { en: "eat lunch", id: "makan siang", emoji: "🍱" },
    { en: "go home", id: "pulang", emoji: "🏠" }, { en: "do homework", id: "mengerjakan PR", emoji: "📝" }, { en: "watch TV", id: "menonton TV", emoji: "📺" },
    { en: "read a book", id: "membaca buku", emoji: "📚" }, { en: "eat dinner", id: "makan malam", emoji: "🍽️" }, { en: "go to sleep", id: "tidur", emoji: "😴" },
    { en: "wash hands", id: "mencuci tangan", emoji: "🧼" }, { en: "clean the room", id: "membersihkan kamar", emoji: "🧹" }, { en: "exercise", id: "berolahraga", emoji: "🏃" },
    { en: "listen to music", id: "mendengarkan musik", emoji: "🎧" }, { en: "help parents", id: "membantu orang tua", emoji: "🤝" }
  ],
  "Countries": [
    { en: "Indonesia", id: "Indonesia", emoji: "🇮🇩" }, { en: "Malaysia", id: "Malaysia", emoji: "🇲🇾" }, { en: "Singapore", id: "Singapura", emoji: "🇸🇬" },
    { en: "Japan", id: "Jepang", emoji: "🇯🇵" }, { en: "China", id: "Tiongkok", emoji: "🇨🇳" }, { en: "South Korea", id: "Korea Selatan", emoji: "🇰🇷" },
    { en: "India", id: "India", emoji: "🇮🇳" }, { en: "Australia", id: "Australia", emoji: "🇦🇺" }, { en: "America", id: "Amerika", emoji: "🇺🇸" },
    { en: "England", id: "Inggris", emoji: "🇬🇧" }, { en: "France", id: "Prancis", emoji: "🇫🇷" }, { en: "Germany", id: "Jerman", emoji: "🇩🇪" },
    { en: "Italy", id: "Italia", emoji: "🇮🇹" }, { en: "Spain", id: "Spanyol", emoji: "🇪🇸" }, { en: "Brazil", id: "Brasil", emoji: "🇧🇷" },
    { en: "Argentina", id: "Argentina", emoji: "🇦🇷" }, { en: "Egypt", id: "Mesir", emoji: "🇪🇬" }, { en: "South Africa", id: "Afrika Selatan", emoji: "🇿🇦" },
    { en: "Canada", id: "Kanada", emoji: "🇨🇦" }, { en: "Mexico", id: "Meksiko", emoji: "🇲🇽" }
  ],
  "Weather": [
    { en: "sunny", id: "cerah", emoji: "☀️" }, { en: "rainy", id: "hujan", emoji: "🌧️" }, { en: "cloudy", id: "berawan", emoji: "☁️" },
    { en: "snowy", id: "bersalju", emoji: "❄️" }, { en: "windy", id: "berangin", emoji: "💨" }, { en: "stormy", id: "badai", emoji: "⛈️" },
    { en: "foggy", id: "berkabut", emoji: "🌫️" }, { en: "hot", id: "panas", emoji: "🥵" }, { en: "cold", id: "dingin", emoji: "🥶" },
    { en: "warm", id: "hangat", emoji: "🌡️" }, { en: "cool", id: "sejuk", emoji: "🍃" }, { en: "freezing", id: "membeku", emoji: "🧊" },
    { en: "dry", id: "kering", emoji: "🏜️" }, { en: "wet", id: "basah", emoji: "💧" }, { en: "clear", id: "cerah", emoji: "✨" },
    { en: "rainbow", id: "pelangi", emoji: "🌈" }, { en: "lightning", id: "petir", emoji: "⚡" }, { en: "thunder", id: "guntur", emoji: "🌩️" },
    { en: "tornado", id: "puting beliung", emoji: "🌪️" }, { en: "hurricane", id: "angin topan", emoji: "🌀" }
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

export function generateWorld6Questions(): Question[] {
  const questions: Question[] = [];
  let idCounter = 1;

  for (const [topic, words] of Object.entries(topicsWorld6)) {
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
        
        if (topic === "Environment") questionText = `What is this?`;
        else if (topic === "Public Places") questionText = `What place is this?`;
        else if (topic === "Transportation") questionText = `What vehicle is this?`;
        else if (topic === "Daily Routines") questionText = `What activity is this?`;
        else if (topic === "Countries") questionText = `Which country is this flag for?`;
        else if (topic === "Weather") questionText = `What is the weather like?`;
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
        
        if (topic === "Environment") {
          questionText = `Complete: We must protect the ___ (${targetWord.id}).`;
        } else if (topic === "Public Places") {
          questionText = `Complete: I am going to the ___ (${targetWord.id}).`;
        } else if (topic === "Transportation") {
          questionText = `Complete: I go to school by ___ (${targetWord.id}).`;
        } else if (topic === "Daily Routines") {
          questionText = `Complete: Every morning, I ___ (${targetWord.id}).`;
        } else if (topic === "Countries") {
          questionText = `Complete: I want to visit ___ (${targetWord.id}).`;
        } else if (topic === "Weather") {
          questionText = `Complete: Today the weather is ___ (${targetWord.id}).`;
        } else {
           questionText = `Complete: This is ${article} ___ (${targetWord.id}).`;
        }
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      } else if (typeNum === 3) { // Arrange words
        qType = 'arrange_words';
        let article = "a";
        if (/^[aeiou]/i.test(targetWord.en)) article = "an";

        if (topic === "Environment") {
          questionText = `Arrange these words: protect - We - must - the - ${targetWord.en}`;
          options = [
            `We must protect the ${targetWord.en}`,
            `We protect must the ${targetWord.en}`,
            `must We protect the ${targetWord.en}`,
            `the ${targetWord.en} We must protect`
          ];
          correctAnswer = `We must protect the ${targetWord.en}`;
        } else if (topic === "Public Places") {
          questionText = `Arrange these words: going - am - I - to - the - ${targetWord.en}`;
          options = [
            `I am going to the ${targetWord.en}`,
            `I going am to the ${targetWord.en}`,
            `am I going to the ${targetWord.en}`,
            `to the ${targetWord.en} I am going`
          ];
          correctAnswer = `I am going to the ${targetWord.en}`;
        } else if (topic === "Transportation") {
          questionText = `Arrange these words: go - I - by - ${targetWord.en}`;
          options = [
            `I go by ${targetWord.en}`,
            `I by go ${targetWord.en}`,
            `go I by ${targetWord.en}`,
            `by ${targetWord.en} I go`
          ];
          correctAnswer = `I go by ${targetWord.en}`;
        } else if (topic === "Daily Routines") {
          questionText = `Arrange these words: morning - Every - I - ${targetWord.en.split(' ')[0]}`;
          options = [
            `Every morning I ${targetWord.en.split(' ')[0]}`,
            `I Every morning ${targetWord.en.split(' ')[0]}`,
            `morning Every I ${targetWord.en.split(' ')[0]}`,
            `I ${targetWord.en.split(' ')[0]} Every morning`
          ];
          correctAnswer = `Every morning I ${targetWord.en.split(' ')[0]}`;
        } else if (topic === "Countries") {
          questionText = `Arrange these words: from - am - I - ${targetWord.en}`;
          options = [
            `I am from ${targetWord.en}`,
            `I from am ${targetWord.en}`,
            `am I from ${targetWord.en}`,
            `from ${targetWord.en} I am`
          ];
          correctAnswer = `I am from ${targetWord.en}`;
        } else if (topic === "Weather") {
          questionText = `Arrange these words: is - Today - it - ${targetWord.en}`;
          options = [
            `Today it is ${targetWord.en}`,
            `Today is it ${targetWord.en}`,
            `it is Today ${targetWord.en}`,
            `is it Today ${targetWord.en}`
          ];
          correctAnswer = `Today it is ${targetWord.en}`;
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
        id: `w6_${idCounter}`,
        class: 6,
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

export const world6Questions = generateWorld6Questions();
