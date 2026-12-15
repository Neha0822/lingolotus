export type FamousLine = {
  id: string
  tab: 'bangla' | 'hindi' | 'english'
  line: string
  roman?: string
  author: string
  work: string
  meaning: string
  whenToUse: string
  lang: 'bn' | 'hi' | 'en'
  tone: 'red' | 'lavender' | 'cream'
}

export const FAMOUS_LINES: FamousLine[] = [
  {
    id: 'ekla',
    tab: 'bangla',
    line: 'যদি তোর ডাক শুনে কেউ না আসে তবে একলা চলো রে',
    roman: 'Jodi tor dak shune keu na ashe tobe ekla cholo re',
    author: 'Rabindranath Tagore',
    work: 'Ekla Cholo Re (1905)',
    meaning: 'তোমার ডাকে কেউ সাড়া না দিলেও, একাই এগিয়ে চলো।',
    whenToUse: 'যখন কেউ পাশে নেই কিন্তু তুমি ঠিক পথে আছো।',
    lang: 'bn',
    tone: 'red',
  },
  {
    id: 'bidrohi',
    tab: 'bangla',
    line: 'বল বীর — বল উন্নত মম শির!',
    roman: 'Bolo bir — bolo unnoto momo shir!',
    author: 'Kazi Nazrul Islam',
    work: 'Bidrohi (1922)',
    meaning: 'হে বীর, বলো — আমার মাথা সবসময় উঁচু।',
    whenToUse: 'আত্মবিশ্বাস জাগাতে, অন্যায়ের সামনে মাথা নত না করতে।',
    lang: 'bn',
    tone: 'lavender',
  },
  {
    id: 'hashjaru',
    tab: 'bangla',
    line: 'ছিল হাঁস, ছিল সজারু, (ব্যাকরণ মানি না), হয়ে গেল "হাঁসজারু" কেমনে তা জানি না।',
    roman: 'Chhilo hans, chhilo sojaru, hoye gelo "hansjaru"',
    author: 'Sukumar Ray',
    work: 'Abol Tabol (1923)',
    meaning: 'হাঁস আর সজারু মিলে এক মজার নতুন প্রাণী — কল্পনার কোনো সীমা নেই!',
    whenToUse: 'যখন দুটো অদ্ভুত জিনিস মিলে মজার কিছু তৈরি হয়।',
    lang: 'bn',
    tone: 'cream',
  },
  {
    id: 'bande',
    tab: 'bangla',
    line: 'বন্দে মাতরম্ — সুজলাং সুফলাং মলয়জশীতলাম্',
    roman: 'Bande Mataram — sujalang sufalang malayaja-shitalam',
    author: 'Bankim Chandra Chattopadhyay',
    work: 'Anandamath (1882)',
    meaning: 'মা, তোমায় প্রণাম — তুমি জলে ভরা, ফলে ভরা, শীতল বাতাসে ঘেরা।',
    whenToUse: 'দেশের প্রতি ভালোবাসা ও শ্রদ্ধা জানাতে।',
    lang: 'bn',
    tone: 'red',
  },
  {
    id: 'kaal-kare',
    tab: 'hindi',
    line: 'काल करे सो आज कर, आज करे सो अब',
    roman: 'Kaal kare so aaj kar, aaj kare so ab',
    author: 'Sant Kabir',
    work: 'Kabir ke Dohe',
    meaning: 'কালকের কাজ আজ করো, আজকের কাজ এখনই করো।',
    whenToUse: 'যখন কেউ কাজ ফেলে রাখছে — পড়াশোনা বা হোমওয়ার্ক!',
    lang: 'hi',
    tone: 'lavender',
  },
  {
    id: 'bura',
    tab: 'hindi',
    line: 'बुरा जो देखन मैं चला, बुरा न मिलिया कोय',
    roman: 'Bura jo dekhan main chala, bura na miliya koy',
    author: 'Sant Kabir',
    work: 'Kabir ke Dohe',
    meaning: 'অন্যের খারাপ খুঁজতে গিয়ে দেখি, নিজের মধ্যেই খারাপ বেশি।',
    whenToUse: 'অন্যকে দোষ দেওয়ার আগে নিজেকে দেখার কথা মনে করাতে।',
    lang: 'hi',
    tone: 'cream',
  },
  {
    id: 'dheere',
    tab: 'hindi',
    line: 'धीरे-धीरे रे मना, धीरे सब कुछ होय',
    roman: 'Dheere dheere re mana, dheere sab kuchh hoy',
    author: 'Sant Kabir',
    work: 'Kabir ke Dohe',
    meaning: 'মন, ধৈর্য ধরো — সবকিছু ধীরে ধীরে নিজের সময়ে হয়।',
    whenToUse: 'নতুন ভাষা শেখার সময় যখন অধৈর্য লাগে!',
    lang: 'hi',
    tone: 'red',
  },
  {
    id: 'premchand',
    tab: 'hindi',
    line: 'आत्मसम्मान की रक्षा हमारा सबसे पहला धर्म है',
    roman: 'Aatmasamman ki raksha hamara sabse pehla dharm hai',
    author: 'Munshi Premchand',
    work: 'Attributed saying',
    meaning: 'নিজের আত্মসম্মান রক্ষা করাই আমাদের প্রথম কর্তব্য।',
    whenToUse: 'যখন নিজের মর্যাদার পক্ষে দাঁড়াতে হয়।',
    lang: 'hi',
    tone: 'lavender',
  },
  {
    id: 'to-be',
    tab: 'english',
    line: 'To be, or not to be, that is the question.',
    author: 'William Shakespeare',
    work: 'Hamlet (c. 1600)',
    meaning: 'বাঁচব, না বাঁচব না — সেটাই আসল প্রশ্ন। (বড় সিদ্ধান্তের দ্বিধা)',
    whenToUse: 'মজা করে, যখন দুটো জিনিসের মধ্যে বাছতে পারছ না।',
    lang: 'en',
    tone: 'red',
  },
  {
    id: 'stage',
    tab: 'english',
    line: "All the world's a stage, and all the men and women merely players.",
    author: 'William Shakespeare',
    work: 'As You Like It (1599)',
    meaning: 'পুরো পৃথিবীটা একটা মঞ্চ, আর আমরা সবাই অভিনেতা।',
    whenToUse: 'জীবনের নানা ভূমিকা নিয়ে কথা বলার সময়।',
    lang: 'en',
    tone: 'cream',
  },
  {
    id: 'best-of-times',
    tab: 'english',
    line: 'It was the best of times, it was the worst of times.',
    author: 'Charles Dickens',
    work: 'A Tale of Two Cities (1859)',
    meaning: 'সেটা ছিল সবচেয়ে ভালো সময়, আবার সবচেয়ে খারাপ সময়ও।',
    whenToUse: 'যখন একই সময়ে সুখ আর দুঃখ দুটোই আছে।',
    lang: 'en',
    tone: 'lavender',
  },
  {
    id: 'mind-without-fear',
    tab: 'english',
    line: 'Where the mind is without fear and the head is held high.',
    author: 'Rabindranath Tagore',
    work: 'Gitanjali (1912)',
    meaning: 'যেখানে মন ভয়শূন্য, আর মাথা উঁচু করে চলা যায়।',
    whenToUse: 'স্বাধীন, নির্ভয় চিন্তার কথা বলতে।',
    lang: 'en',
    tone: 'red',
  },
]

export function dailyLine() {
  const start = new Date(new Date().getFullYear(), 0, 0).getTime()
  const day = Math.floor((Date.now() - start) / 86400000)
  return FAMOUS_LINES[day % FAMOUS_LINES.length]
}

export const LEGENDS = [
  {
    id: 'tagore',
    name: 'Rabindranath Tagore',
    role: 'Poet · Nobel Laureate 1913',
    emoji: '🪶',
    lang: 'en' as const,
    clips: [
      { text: 'Let me not pray to be sheltered from dangers, but to be fearless in facing them.', bn: 'বিপদ থেকে বাঁচার প্রার্থনা নয়, বিপদের মুখে নির্ভয় থাকার প্রার্থনা করি।', source: 'Fruit-Gathering' },
      { text: 'Faith is the bird that feels the light when the dawn is still dark.', bn: 'বিশ্বাস সেই পাখি, যে ভোরের অন্ধকারেও আলো টের পায়।', source: 'Fireflies' },
    ],
  },
  {
    id: 'vivekananda',
    name: 'Swami Vivekananda',
    role: 'Monk · Thinker',
    emoji: '🧡',
    lang: 'en' as const,
    clips: [
      { text: 'Arise, awake, and stop not till the goal is reached.', bn: 'ওঠো, জাগো, লক্ষ্যে না পৌঁছানো পর্যন্ত থেমো না।', source: 'Lectures' },
      { text: 'Sisters and Brothers of America.', bn: 'আমেরিকার ভাই ও বোনেরা — শিকাগো ধর্মসভার বিখ্যাত শুরু।', source: 'Chicago, 1893' },
    ],
  },
  {
    id: 'gandhi',
    name: 'Mahatma Gandhi',
    role: 'Father of the Nation',
    emoji: '🕊️',
    lang: 'en' as const,
    clips: [
      { text: 'An eye for an eye only ends up making the whole world blind.', bn: 'চোখের বদলে চোখ নিলে পুরো পৃথিবী অন্ধ হয়ে যাবে।', source: 'Attributed' },
    ],
  },
  {
    id: 'lincoln',
    name: 'Abraham Lincoln',
    role: '16th US President',
    emoji: '🎩',
    lang: 'en' as const,
    clips: [
      { text: 'Government of the people, by the people, for the people, shall not perish from the earth.', bn: 'মানুষের, মানুষের দ্বারা, মানুষের জন্য সরকার — পৃথিবী থেকে মুছে যাবে না।', source: 'Gettysburg Address, 1863' },
    ],
  },
  {
    id: 'nazrul',
    name: 'Kazi Nazrul Islam',
    role: 'Bidrohi Kobi',
    emoji: '🔥',
    lang: 'bn' as const,
    clips: [{ text: 'বল বীর, বল উন্নত মম শির', bn: 'হে বীর, বলো — আমার মাথা উঁচু।', source: 'Bidrohi' }],
  },
  {
    id: 'kabir',
    name: 'Sant Kabir',
    role: 'Saint Poet',
    emoji: '🪷',
    lang: 'hi' as const,
    clips: [{ text: 'ऐसी वाणी बोलिए, मन का आपा खोय', bn: 'এমন মিষ্টি কথা বলো, যাতে মনের অহংকার চলে যায়।', source: 'Kabir ke Dohe' }],
  },
]
