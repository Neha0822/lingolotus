export type Novel = {
  id: string
  tab: 'bangla' | 'hindi' | 'english'
  title: string
  original: string
  author: string
  year: string
  emoji: string
  coverTone: 'red' | 'lavender' | 'cream'
  authorIntro: string
  summary: string[]
  sampleTitle: string
  sampleNote: string
  sample: string
  sampleLang: 'bn' | 'hi' | 'en'
}

export const NOVELS: Novel[] = [
  {
    id: 'gora',
    tab: 'bangla',
    title: 'Gora',
    original: 'গোরা',
    author: 'Rabindranath Tagore',
    year: '1910',
    emoji: '🪔',
    coverTone: 'red',
    authorIntro: 'রবীন্দ্রনাথ ঠাকুর (১৮৬১–১৯৪১) — কবিগুরু, প্রথম এশীয় নোবেল জয়ী। গান, কবিতা, উপন্যাস, ছোটগল্প সবকিছুতেই তিনি অমর।',
    summary: [
      'গোরা একজন তেজি যুবক, যে নিজের দেশ আর ধর্ম নিয়ে খুব গর্বিত।',
      'তার বন্ধু বিনয় এক ব্রাহ্ম পরিবারের সঙ্গে বন্ধুত্ব করে।',
      'সেই পরিবারের মেয়ে সুচরিতার সঙ্গে গোরার নানা তর্ক হয়।',
      'একদিন গোরা জানতে পারে তার জন্মের এক গোপন সত্য।',
      'শেষে গোরা বোঝে — মানুষই আসল, ভারত সবার।',
    ],
    sampleTitle: 'Chapter 1 — শ্রাবণের সকাল',
    sampleNote: 'Simple retelling for learners',
    sample:
      'শ্রাবণ মাসের সকাল। মেঘ কেটে গিয়ে কলকাতার আকাশে ঝকঝকে রোদ উঠেছে। বিনয় তার বাসার দোতলার বারান্দায় দাঁড়িয়ে রাস্তার লোকজন দেখছিল। হঠাৎ সে দেখল, একটি গাড়ি উল্টে পড়েছে, আর এক বৃদ্ধ ভদ্রলোক ও তাঁর মেয়ে বিপদে পড়েছেন। বিনয় দৌড়ে নেমে গেল সাহায্য করতে। সেই দিন থেকেই শুরু হলো এক নতুন বন্ধুত্বের গল্প।',
    sampleLang: 'bn',
  },
  {
    id: 'ghare-baire',
    tab: 'bangla',
    title: 'Ghare Baire',
    original: 'ঘরে বাইরে',
    author: 'Rabindranath Tagore',
    year: '1916',
    emoji: '🏡',
    coverTone: 'lavender',
    authorIntro: 'রবীন্দ্রনাথ ঠাকুর স্বদেশী আন্দোলনের সময়ের মানুষের মনের টানাপোড়েন এই উপন্যাসে লিখেছেন।',
    summary: [
      'নিখিলেশ একজন শান্ত, ভালো মনের জমিদার।',
      'তার স্ত্রী বিমলা প্রথমবার ঘরের বাইরের পৃথিবী দেখে।',
      'স্বদেশী নেতা সন্দীপ তার কথায় বিমলাকে মুগ্ধ করে।',
      'বিমলা ধীরে ধীরে বোঝে কে সত্যি দেশকে ভালোবাসে।',
      'গল্পটা শেখায় — ভালোবাসা আর দেশপ্রেমে সত্যই সবচেয়ে বড়।',
    ],
    sampleTitle: 'বিমলার কথা',
    sampleNote: 'Simple retelling for learners',
    sample:
      'আমার নাম বিমলা। ছোটবেলায় মা আমাকে শিখিয়েছিলেন স্বামীর সেবাই মেয়েদের ধর্ম। আমার স্বামী নিখিলেশ কিন্তু বলতেন, "বিমলা, তুমি ঘরের বাইরে এসো, পৃথিবীটা দেখো।" আমি ভয় পেতাম। তারপর একদিন সত্যিই আমি ঘর থেকে বাইরের বৈঠকখানায় পা রাখলাম। সেখানেই আমার জীবনের নতুন অধ্যায় শুরু হলো।',
    sampleLang: 'bn',
  },
  {
    id: 'anandamath',
    tab: 'bangla',
    title: 'Anandamath',
    original: 'আনন্দমঠ',
    author: 'Bankim Chandra Chattopadhyay',
    year: '1882',
    emoji: '🚩',
    coverTone: 'cream',
    authorIntro: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায় (১৮৩৮–১৮৯৪) — বাংলা উপন্যাসের জনক। "বন্দে মাতরম্" গানটি তাঁরই লেখা, এই আনন্দমঠ উপন্যাসেই।',
    summary: [
      'বাংলায় ভয়ংকর দুর্ভিক্ষ, মানুষ খেতে পাচ্ছে না।',
      'মহেন্দ্র ও কল্যাণী গ্রাম ছেড়ে পালাতে বাধ্য হয়।',
      'বনের মধ্যে সন্তানদল নামে এক সন্ন্যাসী দলের দেখা মেলে।',
      'তারা দেশমাতাকে মা রূপে পুজো করে আর গায় "বন্দে মাতরম্"।',
      'গল্পটা দেশপ্রেম আর ত্যাগের এক অমর কাহিনি।',
    ],
    sampleTitle: 'পদচিহ্ন গ্রাম',
    sampleNote: 'Simple retelling for learners',
    sample:
      'পদচিহ্ন গ্রামে সেই বছর বৃষ্টি হয়নি। মাঠে ধান নেই, ঘরে চাল নেই। মহেন্দ্র সিংহ ছিলেন গ্রামের ধনী মানুষ, কিন্তু টাকা দিয়েও খাবার মেলে না। একদিন তিনি স্ত্রী কল্যাণী আর ছোট মেয়েকে নিয়ে শহরের দিকে রওনা দিলেন। পথে ঘন জঙ্গল, আর সেই জঙ্গলেই লুকিয়ে ছিল এক রহস্যময় মঠ।',
    sampleLang: 'bn',
  },
  {
    id: 'devdas',
    tab: 'bangla',
    title: 'Devdas',
    original: 'দেবদাস',
    author: 'Sarat Chandra Chattopadhyay',
    year: '1917',
    emoji: '🪷',
    coverTone: 'red',
    authorIntro: 'শরৎচন্দ্র চট্টোপাধ্যায় (১৮৭৬–১৯৩৮) — "অপরাজেয় কথাশিল্পী"। সাধারণ মানুষের সুখ-দুঃখ নিয়ে লিখে তিনি সবার প্রিয় হয়েছিলেন।',
    summary: [
      'দেবদাস আর পার্বতী ছোটবেলার খেলার সাথী।',
      'বড় হয়ে তারা একে অপরকে ভালোবাসে।',
      'কিন্তু পরিবারের অমতে তাদের বিয়ে হয় না।',
      'দুঃখে দেবদাস নিজের জীবনকে অবহেলা করতে থাকে।',
      'গল্পটা শেখায় — সময়মতো মনের কথা বলা কত জরুরি।',
    ],
    sampleTitle: 'তালসোনাপুরের পাঠশালা',
    sampleNote: 'Simple retelling for learners',
    sample:
      'বৈশাখের দুপুর। তালসোনাপুর গ্রামের পাঠশালায় গুরুমশাই ঝিমোচ্ছেন। দুষ্টু দেবদাস চুপিচুপি স্লেট নিয়ে পালিয়ে গেল। পিছন পিছন ছুটল ছোট্ট পার্বতী। আমবাগানে বসে দুজনে কাঁচা আম খেল আর হাসতে হাসতে গড়িয়ে পড়ল। তখন কে জানত, এই বন্ধুত্বই একদিন এক অমর গল্প হয়ে উঠবে।',
    sampleLang: 'bn',
  },
  {
    id: 'godaan',
    tab: 'hindi',
    title: 'Godaan',
    original: 'गोदान',
    author: 'Munshi Premchand',
    year: '1936',
    emoji: '🐄',
    coverTone: 'lavender',
    authorIntro: 'মুন্সি প্রেমচাঁদ (১৮৮০–১৯৩৬) — হিন্দি ও উর্দু সাহিত্যের "উপন্যাস সম্রাট"। গ্রামের গরিব চাষির জীবন তিনি সবচেয়ে ভালো লিখেছেন।',
    summary: [
      'হোরি একজন গরিব কিন্তু সৎ চাষি।',
      'তার সবচেয়ে বড় স্বপ্ন — একটা গরু কেনা।',
      'ধার, জমিদার আর মহাজনের চাপে সে কষ্ট পায়।',
      'তবুও সে কখনো তার সততা ছাড়ে না।',
      'গল্পটা ভারতের কৃষকের লড়াইয়ের সত্যি ছবি।',
    ],
    sampleTitle: 'होरी का सपना',
    sampleNote: 'Simple retelling for learners',
    sample:
      'होरी अपने खेत की ओर जा रहा था। सुबह की ठंडी हवा चल रही थी। उसके मन में एक ही सपना था — घर के दरवाज़े पर एक सुंदर गाय बंधी हो। पत्नी धनिया ने कहा, "पहले कर्ज़ तो चुका दो।" होरी मुस्कराया और बोला, "भगवान सब ठीक करेगा।" उसकी आँखों में उम्मीद की चमक थी।',
    sampleLang: 'hi',
  },
  {
    id: 'nirmala',
    tab: 'hindi',
    title: 'Nirmala',
    original: 'निर्मला',
    author: 'Munshi Premchand',
    year: '1927',
    emoji: '🌺',
    coverTone: 'red',
    authorIntro: 'প্রেমচাঁদ এই উপন্যাসে সমাজের কুপ্রথা — পণপ্রথা ও বাল্যবিবাহের বিরুদ্ধে কলম ধরেছিলেন।',
    summary: [
      'নির্মলা পনেরো বছরের একটি মিষ্টি মেয়ে।',
      'পণের জন্য তার বিয়ে হয় অনেক বড় বয়সের মানুষের সঙ্গে।',
      'নতুন সংসারে সে অনেক ভুল বোঝাবুঝির শিকার হয়।',
      'তবুও সে সবার প্রতি দয়ালু থাকে।',
      'গল্পটা শেখায় — পণপ্রথা সমাজের জন্য কত ক্ষতিকর।',
    ],
    sampleTitle: 'निर्मला का बचपन',
    sampleNote: 'Simple retelling for learners',
    sample:
      'निर्मला अपनी छोटी बहन कृष्णा के साथ आँगन में गुड़ियों का खेल खेल रही थी। माँ ने पुकारा, "निर्मला, अब तुम बड़ी हो गई हो।" निर्मला चुप हो गई। उसे समझ नहीं आया कि बड़ा होना इतना भारी क्यों लगता है। उस रात उसने आसमान के तारों को देखा और चुपचाप एक सपना बुना।',
    sampleLang: 'hi',
  },
  {
    id: 'kabir',
    tab: 'hindi',
    title: 'Kabir ke Dohe',
    original: 'कबीर के दोहे',
    author: 'Sant Kabir',
    year: '15th century',
    emoji: '🪶',
    coverTone: 'cream',
    authorIntro: 'সন্ত কবীর (১৫শ শতাব্দী) — একজন তাঁতি ও কবি। ছোট ছোট দোহায় তিনি ভালোবাসা, সত্য আর মানবতার কথা বলেছেন।',
    summary: [
      'কবীরের দোহা মাত্র দুই লাইনের কবিতা।',
      'প্রতিটি দোহায় জীবনের এক বড় শিক্ষা থাকে।',
      'তিনি জাতপাত আর ভণ্ডামির বিরুদ্ধে বলেছেন।',
      'ভালোবাসা আর সময়ের দাম তাঁর প্রিয় বিষয়।',
      'আজও ভারতের স্কুলে কবীরের দোহা পড়ানো হয়।',
    ],
    sampleTitle: 'चुने हुए दोहे',
    sampleNote: 'Original public-domain verses',
    sample:
      'काल करे सो आज कर, आज करे सो अब।\nपल में परलय होएगी, बहुरि करेगा कब॥\n\nबुरा जो देखन मैं चला, बुरा न मिलिया कोय।\nजो दिल खोजा आपना, मुझसा बुरा न कोय॥\n\nधीरे-धीरे रे मना, धीरे सब कुछ होय।\nमाली सींचे सौ घड़ा, ऋतु आए फल होय॥',
    sampleLang: 'hi',
  },
  {
    id: 'romeo-juliet',
    tab: 'english',
    title: 'Romeo and Juliet',
    original: 'Romeo and Juliet',
    author: 'William Shakespeare',
    year: '1597',
    emoji: '🌹',
    coverTone: 'red',
    authorIntro: 'উইলিয়াম শেক্সপিয়র (১৫৬৪–১৬১৬) — ইংরেজি ভাষার সর্বশ্রেষ্ঠ নাট্যকার। তাঁর লেখা অনেক শব্দ আজও আমরা রোজ ব্যবহার করি।',
    summary: [
      'ভেরোনা শহরে দুই পরিবারের মধ্যে পুরনো শত্রুতা।',
      'রোমিও আর জুলিয়েট দুই পরিবারের সন্তান।',
      'এক উৎসবে দেখা হয়ে তারা একে অপরকে ভালোবেসে ফেলে।',
      'গোপনে বিয়ে করলেও ভুল বোঝাবুঝিতে ঘটে দুঃখের ঘটনা।',
      'শেষে দুই পরিবার বোঝে — শত্রুতা কেবল দুঃখই আনে।',
    ],
    sampleTitle: 'The Prologue',
    sampleNote: 'Original public-domain text',
    sample:
      'Two households, both alike in dignity,\nIn fair Verona, where we lay our scene,\nFrom ancient grudge break to new mutiny,\nWhere civil blood makes civil hands unclean.\nFrom forth the fatal loins of these two foes\nA pair of star-cross’d lovers take their life.',
    sampleLang: 'en',
  },
  {
    id: 'oliver-twist',
    tab: 'english',
    title: 'Oliver Twist',
    original: 'Oliver Twist',
    author: 'Charles Dickens',
    year: '1838',
    emoji: '🎩',
    coverTone: 'lavender',
    authorIntro: 'চার্লস ডিকেন্স (১৮১২–১৮৭০) — ভিক্টোরিয়ান ইংল্যান্ডের সবচেয়ে জনপ্রিয় লেখক। গরিব শিশুদের কষ্ট নিয়ে তিনি সাহসের সঙ্গে লিখেছেন।',
    summary: [
      'অলিভার একটি অনাথ ছেলে, জন্ম এক ওয়ার্কহাউসে।',
      'খিদের জ্বালায় সে বলে — "Please, sir, I want some more."',
      'লন্ডনে গিয়ে সে এক চোরের দলের হাতে পড়ে।',
      'তবুও অলিভার সবসময় ভালো আর সৎ থাকে।',
      'শেষে সে এক দয়ালু পরিবার আর নিজের পরিচয় খুঁজে পায়।',
    ],
    sampleTitle: 'Chapter I — Treats of the place where Oliver Twist was born',
    sampleNote: 'Original public-domain text (opening)',
    sample:
      'Among other public buildings in a certain town, which for many reasons it will be prudent to refrain from mentioning, and to which I will assign no fictitious name, there is one anciently common to most towns, great or small: to wit, a workhouse; and in this workhouse was born the item of mortality whose name is prefixed to the head of this chapter.',
    sampleLang: 'en',
  },
]

export const GOLPO = [
  {
    id: 'tuntuni',
    title: 'টুনটুনি আর রাজার গল্প',
    emoji: '🐦',
    source: 'Folk tale retold (after Upendrakishore Ray Chowdhury)',
    text: 'এক ছোট্ট টুনটুনি রাজার বাগানে একটা চকচকে টাকা পেল। সে গান গাইল, "রাজার ঘরে যে ধন আছে, টুনির ঘরেও সে ধন আছে!" রাজা রেগে টাকাটা কেড়ে নিলেন। টুনটুনি গাইল, "রাজা বড় ধনে কাতর, টুনির ধন নিলো!" লজ্জা পেয়ে রাজা টাকা ফেরত দিলেন। টুনটুনি গাইল, "রাজা ভয় পেয়েছে!" সবাই হেসে উঠল।',
    moral: 'ছোট হলেও সাহস আর বুদ্ধি থাকলে বড়কেও হারানো যায়।',
  },
  {
    id: 'shiyal',
    title: 'শিয়াল পণ্ডিত',
    emoji: '🦊',
    source: 'Folk tale retold',
    text: 'এক কুমির তার সাতটা ছানাকে পড়াশোনা শেখাতে শিয়াল পণ্ডিতের কাছে দিল। চালাক শিয়াল রোজ একটা করে ছানা খেয়ে ফেলত, আর মা কুমির দেখতে এলে একটা ছানাকেই বারবার দেখাত। শেষে কুমির বুঝে গেল। কিন্তু ততক্ষণে শিয়াল পালিয়ে গেছে!',
    moral: 'অন্ধভাবে কাউকে বিশ্বাস কোরো না, নিজের চোখে যাচাই করো।',
  },
  {
    id: 'kak',
    title: 'তৃষ্ণার্ত কাক',
    emoji: '🐦‍⬛',
    source: 'Aesop fable retold',
    text: 'এক গরমের দুপুরে একটা কাকের খুব জল তেষ্টা পেল। সে একটা কলসি দেখল, কিন্তু জল একদম নিচে। কাক ভাবল, তারপর একটা একটা করে নুড়ি পাথর কলসিতে ফেলতে লাগল। জল ধীরে ধীরে উপরে উঠে এল। কাক মনের সুখে জল খেয়ে উড়ে গেল।',
    moral: 'ধৈর্য আর বুদ্ধি থাকলে সব সমস্যার সমাধান হয়।',
  },
]

export const LOKOGAAN = [
  {
    id: 'lalon',
    title: 'খাঁচার ভিতর অচিন পাখি',
    by: 'Lalon Fakir (Baul, 19th century)',
    lyrics: 'খাঁচার ভিতর অচিন পাখি\nকমনে আসে যায়।\nধরতে পারলে মনবেড়ি\nদিতাম পাখির পায়॥',
    meaning: 'আমাদের শরীর একটা খাঁচা, আর মন বা আত্মা এক অচেনা পাখি। লালন বলছেন — সেই পাখিকে চেনা খুব কঠিন।',
  },
  {
    id: 'chand-mama',
    title: 'আয় আয় চাঁদ মামা',
    by: 'Traditional Bengali chhora (lullaby)',
    lyrics: 'আয় আয় চাঁদ মামা\nটিপ দিয়ে যা,\nচাঁদের কপালে চাঁদ\nটিপ দিয়ে যা॥',
    meaning: 'মা শিশুকে কোলে নিয়ে চাঁদ মামাকে ডাকছেন, যেন সে এসে খোকার কপালে টিপ দিয়ে যায়।',
  },
]
