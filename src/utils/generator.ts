export type Word = { en: string; id: string };

export const topics: Record<string, Word[]> = {
  "Animals": [
    { en: "cat", id: "kucing" }, { en: "dog", id: "anjing" }, { en: "cow", id: "sapi" },
    { en: "goat", id: "kambing" }, { en: "bird", id: "burung" }, { en: "fish", id: "ikan" },
    { en: "mouse", id: "tikus" }, { en: "rabbit", id: "kelinci" }, { en: "duck", id: "bebek" },
    { en: "chicken", id: "ayam" }, { en: "horse", id: "kuda" }, { en: "sheep", id: "domba" },
    { en: "monkey", id: "monyet" }, { en: "elephant", id: "gajah" }, { en: "tiger", id: "harimau" },
    { en: "lion", id: "singa" }, { en: "bear", id: "beruang" }, { en: "snake", id: "ular" },
    { en: "frog", id: "katak" }, { en: "ant", id: "semut" }
  ],
  "Colors": [
    { en: "red", id: "merah" }, { en: "blue", id: "biru" }, { en: "yellow", id: "kuning" },
    { en: "green", id: "hijau" }, { en: "black", id: "hitam" }, { en: "white", id: "putih" },
    { en: "brown", id: "cokelat" }, { en: "pink", id: "merah muda" }, { en: "purple", id: "ungu" },
    { en: "orange", id: "jingga" }, { en: "gray", id: "abu-abu" }
  ],
  "Numbers 1-20": [
    { en: "one", id: "satu" }, { en: "two", id: "dua" }, { en: "three", id: "tiga" },
    { en: "four", id: "empat" }, { en: "five", id: "lima" }, { en: "six", id: "enam" },
    { en: "seven", id: "tujuh" }, { en: "eight", id: "delapan" }, { en: "nine", id: "sembilan" },
    { en: "ten", id: "sepuluh" }, { en: "eleven", id: "sebelas" }, { en: "twelve", id: "dua belas" },
    { en: "thirteen", id: "tiga belas" }, { en: "fourteen", id: "empat belas" }, { en: "fifteen", id: "lima belas" },
    { en: "sixteen", id: "enam belas" }, { en: "seventeen", id: "tujuh belas" }, { en: "eighteen", id: "delapan belas" },
    { en: "nineteen", id: "sembilan belas" }, { en: "twenty", id: "dua puluh" }
  ],
  "Fruits": [
    { en: "apple", id: "apel" }, { en: "banana", id: "pisang" }, { en: "orange", id: "jeruk" },
    { en: "grape", id: "anggur" }, { en: "mango", id: "mangga" }, { en: "watermelon", id: "semangka" },
    { en: "papaya", id: "pepaya" }, { en: "melon", id: "melon" }, { en: "strawberry", id: "stroberi" },
    { en: "pineapple", id: "nanas" }, { en: "starfruit", id: "belimbing" }, { en: "guava", id: "jambu" }
  ],
  "Body parts": [
    { en: "head", id: "kepala" }, { en: "hair", id: "rambut" }, { en: "eye", id: "mata" },
    { en: "ear", id: "telinga" }, { en: "nose", id: "hidung" }, { en: "mouth", id: "mulut" },
    { en: "tooth", id: "gigi" }, { en: "tongue", id: "lidah" }, { en: "face", id: "wajah" },
    { en: "neck", id: "leher" }, { en: "shoulder", id: "bahu" }, { en: "hand", id: "tangan" },
    { en: "finger", id: "jari" }, { en: "arm", id: "lengan" }, { en: "stomach", id: "perut" },
    { en: "leg", id: "kaki" }, { en: "foot", id: "telapak kaki" }, { en: "toe", id: "jari kaki" },
    { en: "knee", id: "lutut" }, { en: "back", id: "punggung" }
  ],
  "Family": [
    { en: "father", id: "ayah" }, { en: "mother", id: "ibu" }, { en: "brother", id: "saudara laki-laki" },
    { en: "sister", id: "saudara perempuan" }, { en: "grandfather", id: "kakek" }, { en: "grandmother", id: "nenek" },
    { en: "uncle", id: "paman" }, { en: "aunt", id: "bibi" }, { en: "cousin", id: "sepupu" },
    { en: "son", id: "anak laki-laki" }, { en: "daughter", id: "anak perempuan" }, { en: "baby", id: "bayi" },
    { en: "parents", id: "orang tua" }, { en: "family", id: "keluarga" }
  ],
  "Shapes": [
    { en: "circle", id: "lingkaran" }, { en: "square", id: "persegi" }, { en: "triangle", id: "segitiga" },
    { en: "rectangle", id: "persegi panjang" }, { en: "star", id: "bintang" }, { en: "heart", id: "hati" },
    { en: "oval", id: "lonjong" }, { en: "diamond", id: "belah ketupat" }, { en: "cross", id: "silang" },
    { en: "crescent", id: "bulan sabit" }, { en: "cube", id: "kubus" }, { en: "cone", id: "kerucut" }
  ],
  "Classroom objects": [
    { en: "book", id: "buku" }, { en: "pen", id: "pulpen" }, { en: "pencil", id: "pensil" },
    { en: "eraser", id: "penghapus" }, { en: "ruler", id: "penggaris" }, { en: "bag", id: "tas" },
    { en: "desk", id: "meja belajar" }, { en: "chair", id: "kursi" }, { en: "table", id: "meja" },
    { en: "board", id: "papan tulis" }, { en: "door", id: "pintu" }, { en: "window", id: "jendela" },
    { en: "clock", id: "jam dinding" }, { en: "map", id: "peta" }, { en: "picture", id: "gambar" },
    { en: "broom", id: "sapu" }, { en: "dustbin", id: "tempat sampah" }, { en: "chalk", id: "kapur" },
    { en: "marker", id: "spidol" }, { en: "crayon", id: "krayon" }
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

export function generateQuestions(): string {
  let output = "KELAS 1\n\n";

  for (const [topic, words] of Object.entries(topics)) {
    output += `Materi: ${topic}\n\n`;
    const generatedQuestions = new Set<string>();
    let qNumber = 1;
    let attempts = 0;

    let wordIndex = 0;
    const shuffledWords = shuffle(words);

    while (qNumber <= 50) {
      const targetWord = shuffledWords[wordIndex % shuffledWords.length];
      wordIndex++;
      
      const type = Math.floor(Math.random() * 5);
      
      let questionText = "";
      let options: string[] = [];
      let correctAnswer = "";

      const distractors = shuffle(words.filter(w => w.en !== targetWord.en)).slice(0, 3);

      if (type === 0) {
        let category = topic.toLowerCase();
        if (category === "animals") category = "animal";
        if (category === "colors") category = "color";
        if (category === "fruits") category = "fruit";
        if (category === "shapes") category = "shape";
        if (category === "numbers 1-20") category = "number";
        if (category === "body parts") category = "body part";
        if (category === "classroom objects") category = "object";
        
        questionText = `What ${category} is this? [Gambar: ${targetWord.id}]`;
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      } else if (type === 1) {
        if (Math.random() > 0.5) {
          questionText = `Which one is "${targetWord.id}"?`;
          options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
          correctAnswer = capitalize(targetWord.en);
        } else {
          questionText = `What is the meaning of "${targetWord.en}"?`;
          options = [capitalize(targetWord.id), ...distractors.map(d => capitalize(d.id))];
          correctAnswer = capitalize(targetWord.id);
        }
      } else if (type === 2) {
        let article = "a";
        if (/^[aeiou]/i.test(targetWord.en)) article = "an";
        if (topic === "Colors" || topic === "Numbers 1-20" || topic === "Body parts" || topic === "Family") article = "";
        
        if (topic === "Body parts") {
          questionText = `Complete the sentence: This is my ___ (${targetWord.id}).`;
        } else if (topic === "Family") {
          questionText = `Complete the sentence: He/She is my ___ (${targetWord.id}).`;
        } else if (article) {
           questionText = `Complete the sentence: This is ${article} ___ (${targetWord.id}).`;
        } else {
           questionText = `Complete the sentence: It is ___ (${targetWord.id}).`;
        }
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      } else if (type === 3) {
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
      } else if (type === 4) {
        questionText = `The English word for "${targetWord.id}" is ...`;
        options = [capitalize(targetWord.en), ...distractors.map(d => capitalize(d.en))];
        correctAnswer = capitalize(targetWord.en);
      }

      const uniqueKey = `${questionText} | ${options.join(',')}`;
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
      const correctIndex = shuffledOptions.indexOf(correctAnswer);
      const labels = ["A", "B", "C", "D"];

      output += `Soal ${qNumber}\n`;
      output += `Question: ${questionText}\n`;
      output += `Options:\n`;
      shuffledOptions.forEach((opt, idx) => {
        output += `${labels[idx]}. ${opt}\n`;
      });
      output += `\nAnswer: ${labels[correctIndex]}\n\n`;

      qNumber++;
    }
  }

  return output.trim();
}
