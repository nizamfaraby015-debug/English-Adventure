import { Question, QuestionType } from '../types';

export type Word = { en: string; id: string; emoji?: string };

export const topicsWorld1: Record<string, Word[]> = {
  "Animals": [
    { en: "cat", id: "kucing", emoji: "🐱" }, { en: "dog", id: "anjing", emoji: "🐶" }, { en: "cow", id: "sapi", emoji: "🐮" },
    { en: "goat", id: "kambing", emoji: "🐐" }, { en: "bird", id: "burung", emoji: "🐦" }, { en: "fish", id: "ikan", emoji: "🐟" },
    { en: "mouse", id: "tikus", emoji: "🐭" }, { en: "rabbit", id: "kelinci", emoji: "🐰" }, { en: "duck", id: "bebek", emoji: "🦆" },
    { en: "chicken", id: "ayam", emoji: "🐔" }, { en: "horse", id: "kuda", emoji: "🐴" }, { en: "sheep", id: "domba", emoji: "🐑" },
    { en: "monkey", id: "monyet", emoji: "🐵" }, { en: "elephant", id: "gajah", emoji: "🐘" }, { en: "tiger", id: "harimau", emoji: "🐯" },
    { en: "lion", id: "singa", emoji: "🦁" }, { en: "bear", id: "beruang", emoji: "🐻" }, { en: "snake", id: "ular", emoji: "🐍" },
    { en: "frog", id: "katak", emoji: "🐸" }, { en: "ant", id: "semut", emoji: "🐜" }
  ],
  "Colors": [
    { en: "red", id: "merah", emoji: "🟥" }, { en: "blue", id: "biru", emoji: "🟦" }, { en: "yellow", id: "kuning", emoji: "🟨" },
    { en: "green", id: "hijau", emoji: "🟩" }, { en: "black", id: "hitam", emoji: "⬛" }, { en: "white", id: "putih", emoji: "⬜" },
    { en: "brown", id: "cokelat", emoji: "🟫" }, { en: "pink", id: "merah muda", emoji: "🌸" }, { en: "purple", id: "ungu", emoji: "🟪" },
    { en: "orange", id: "jingga", emoji: "🟧" }, { en: "gray", id: "abu-abu", emoji: "🐘" }
  ],
  "Numbers 1-20": [
    { en: "one", id: "satu", emoji: "1️⃣" }, { en: "two", id: "dua", emoji: "2️⃣" }, { en: "three", id: "tiga", emoji: "3️⃣" },
    { en: "four", id: "empat", emoji: "4️⃣" }, { en: "five", id: "lima", emoji: "5️⃣" }, { en: "six", id: "enam", emoji: "6️⃣" },
    { en: "seven", id: "tujuh", emoji: "7️⃣" }, { en: "eight", id: "delapan", emoji: "8️⃣" }, { en: "nine", id: "sembilan", emoji: "9️⃣" },
    { en: "ten", id: "sepuluh", emoji: "🔟" }, { en: "eleven", id: "sebelas", emoji: "11" }, { en: "twelve", id: "dua belas", emoji: "12" },
    { en: "thirteen", id: "tiga belas", emoji: "13" }, { en: "fourteen", id: "empat belas", emoji: "14" }, { en: "fifteen", id: "lima belas", emoji: "15" },
    { en: "sixteen", id: "enam belas", emoji: "16" }, { en: "seventeen", id: "tujuh belas", emoji: "17" }, { en: "eighteen", id: "delapan belas", emoji: "18" },
    { en: "nineteen", id: "sembilan belas", emoji: "19" }, { en: "twenty", id: "dua puluh", emoji: "20" }
  ],
  "Fruits": [
    { en: "apple", id: "apel", emoji: "🍎" }, { en: "banana", id: "pisang", emoji: "🍌" }, { en: "orange", id: "jeruk", emoji: "🍊" },
    { en: "grape", id: "anggur", emoji: "🍇" }, { en: "mango", id: "mangga", emoji: "🥭" }, { en: "watermelon", id: "semangka", emoji: "🍉" },
    { en: "papaya", id: "pepaya", emoji: "🍈" }, { en: "melon", id: "melon", emoji: "🍈" }, { en: "strawberry", id: "stroberi", emoji: "🍓" },
    { en: "pineapple", id: "nanas", emoji: "🍍" }, { en: "starfruit", id: "belimbing", emoji: "⭐" }, { en: "guava", id: "jambu", emoji: "🍐" }
  ],
  "Body parts": [
    { en: "head", id: "kepala", emoji: "👤" }, { en: "hair", id: "rambut", emoji: "💇" }, { en: "eye", id: "mata", emoji: "👁️" },
    { en: "ear", id: "telinga", emoji: "👂" }, { en: "nose", id: "hidung", emoji: "👃" }, { en: "mouth", id: "mulut", emoji: "👄" },
    { en: "tooth", id: "gigi", emoji: "🦷" }, { en: "tongue", id: "lidah", emoji: "👅" }, { en: "face", id: "wajah", emoji: "👱" },
    { en: "neck", id: "leher", emoji: "🧣" }, { en: "shoulder", id: "bahu", emoji: "💪" }, { en: "hand", id: "tangan", emoji: "✋" },
    { en: "finger", id: "jari", emoji: "👆" }, { en: "arm", id: "lengan", emoji: "💪" }, { en: "stomach", id: "perut", emoji: "👕" },
    { en: "leg", id: "kaki", emoji: "🦵" }, { en: "foot", id: "telapak kaki", emoji: "🦶" }, { en: "toe", id: "jari kaki", emoji: "🦶" },
    { en: "knee", id: "lutut", emoji: "🦵" }, { en: "back", id: "punggung", emoji: "👤" }
  ],
  "Family": [
    { en: "father", id: "ayah", emoji: "👨" }, { en: "mother", id: "ibu", emoji: "👩" }, { en: "brother", id: "saudara laki-laki", emoji: "👦" },
    { en: "sister", id: "saudara perempuan", emoji: "👧" }, { en: "grandfather", id: "kakek", emoji: "👴" }, { en: "grandmother", id: "nenek", emoji: "👵" },
    { en: "uncle", id: "paman", emoji: "👨‍🦰" }, { en: "aunt", id: "bibi", emoji: "👩‍🦰" }, { en: "cousin", id: "sepupu", emoji: "🧒" },
    { en: "son", id: "anak laki-laki", emoji: "👦" }, { en: "daughter", id: "anak perempuan", emoji: "👧" }, { en: "baby", id: "bayi", emoji: "👶" },
    { en: "parents", id: "orang tua", emoji: "👫" }, { en: "family", id: "keluarga", emoji: "👪" }
  ],
  "Shapes": [
    { en: "circle", id: "lingkaran", emoji: "⭕" }, { en: "square", id: "persegi", emoji: "⏹️" }, { en: "triangle", id: "segitiga", emoji: "🔺" },
    { en: "rectangle", id: "persegi panjang", emoji: "▭" }, { en: "star", id: "bintang", emoji: "⭐" }, { en: "heart", id: "hati", emoji: "❤️" },
    { en: "oval", id: "lonjong", emoji: "🥚" }, { en: "diamond", id: "belah ketupat", emoji: "♦️" }, { en: "cross", id: "silang", emoji: "❌" },
    { en: "crescent", id: "bulan sabit", emoji: "🌙" }, { en: "cube", id: "kubus", emoji: "🧊" }, { en: "cone", id: "kerucut", emoji: "🍦" }
  ],
  "Classroom objects": [
    { en: "book", id: "buku", emoji: "📘" }, { en: "pen", id: "pulpen", emoji: "🖊️" }, { en: "pencil", id: "pensil", emoji: "✏️" },
    { en: "eraser", id: "penghapus", emoji: "🧽" }, { en: "ruler", id: "penggaris", emoji: "📏" }, { en: "bag", id: "tas", emoji: "🎒" },
    { en: "desk", id: "meja belajar", emoji: "🪑" }, { en: "chair", id: "kursi", emoji: "🪑" }, { en: "table", id: "meja", emoji: "🪑" },
    { en: "board", id: "papan tulis", emoji: "📋" }, { en: "door", id: "pintu", emoji: "🚪" }, { en: "window", id: "jendela", emoji: "🪟" },
    { en: "clock", id: "jam dinding", emoji: "⏰" }, { en: "map", id: "peta", emoji: "🗺️" }, { en: "picture", id: "gambar", emoji: "🖼️" },
    { en: "broom", id: "sapu", emoji: "🧹" }, { en: "dustbin", id: "tempat sampah", emoji: "🗑️" }, { en: "chalk", id: "kapur", emoji: "🖍️" },
    { en: "marker", id: "spidol", emoji: "🖍️" }, { en: "crayon", id: "krayon", emoji: "🖍️" }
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

export function generateWorld1Questions(): Question[] {
  const questions: Question[] = [];
  let idCounter = 1;

  for (const [topic, words] of Object.entries(topicsWorld1)) {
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
        if (category === "animals") category = "animal";
        if (category === "colors") category = "color";
        if (category === "fruits") category = "fruit";
        if (category === "shapes") category = "shape";
        if (category === "numbers 1-20") category = "number";
        if (category === "body parts") category = "body part";
        if (category === "classroom objects") category = "object";
        
        questionText = `What ${category} is this?`;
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
        if (topic === "Colors" || topic === "Numbers 1-20" || topic === "Body parts" || topic === "Family") article = "";
        
        if (topic === "Body parts") {
          questionText = `Complete: This is my ___ (${targetWord.id}).`;
        } else if (topic === "Family") {
          questionText = `Complete: He/She is my ___ (${targetWord.id}).`;
        } else if (article) {
           questionText = `Complete: This is ${article} ___ (${targetWord.id}).`;
        } else {
           questionText = `Complete: It is ___ (${targetWord.id}).`;
        }
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      } else if (typeNum === 3) { // Arrange words
        qType = 'arrange_words';
        let article = "a";
        if (/^[aeiou]/i.test(targetWord.en)) article = "an";
        if (topic === "Colors" || topic === "Numbers 1-20" || topic === "Body parts" || topic === "Family") article = "";

        if (topic === "Body parts" || topic === "Family") {
          questionText = `Arrange these words: is - my - This - ${targetWord.en}`;
          options = [
            `This is my ${targetWord.en}`,
            `This my is ${targetWord.en}`,
            `my This is ${targetWord.en}`,
            `is This my ${targetWord.en}`
          ];
          correctAnswer = `This is my ${targetWord.en}`;
        } else if (article) {
          questionText = `Arrange these words: ${article} - is - This - ${targetWord.en}`;
          options = [
            `This is ${article} ${targetWord.en}`,
            `This ${article} is ${targetWord.en}`,
            `${article} This is ${targetWord.en}`,
            `is This ${article} ${targetWord.en}`
          ];
          correctAnswer = `This is ${article} ${targetWord.en}`;
        } else {
          questionText = `Arrange these words: is - It - ${targetWord.en}`;
          options = [
            `It is ${targetWord.en}`,
            `It ${targetWord.en} is`,
            `is It ${targetWord.en}`,
            `${targetWord.en} It is`
          ];
          correctAnswer = `It is ${targetWord.en}`;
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
        id: `w1_${idCounter}`,
        class: 1,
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

export const world1Questions = generateWorld1Questions();
