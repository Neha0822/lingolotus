export const GRAMMAR_LESSONS = [
  {
    id: 'kaal',
    title: 'Kaal / কাল (Tense)',
    emoji: '⏳',
    intro: 'Kaal mane somoy. Kaj ta ekhon hocche, age hoyeche, na pore hobe — sheta bole kaal.',
    rows: [
      { label: 'Present (বর্তমান)', bn: 'আমি ভাত খাই', bnR: 'Ami bhat khai', en: 'I eat rice', hi: 'मैं चावल खाता हूँ' },
      { label: 'Past (অতীত)', bn: 'আমি ভাত খেয়েছিলাম', bnR: 'Ami bhat kheyechhilam', en: 'I ate rice', hi: 'मैंने चावल खाया' },
      { label: 'Future (ভবিষ্যৎ)', bn: 'আমি ভাত খাব', bnR: 'Ami bhat khabo', en: 'I will eat rice', hi: 'मैं चावल खाऊँगा' },
    ],
  },
  {
    id: 'bachan',
    title: 'Bachan / বচন (Number)',
    emoji: '👥',
    intro: 'Ek-bachan = ekjon/ekta. Bahu-bachan = onek. Bangla te "-gulo", "-ra" jog kore bahubachan hoy.',
    rows: [
      { label: 'Singular', bn: 'ছেলেটি', bnR: 'chheleti', en: 'the boy', hi: 'लड़का' },
      { label: 'Plural', bn: 'ছেলেরা', bnR: 'chhelera', en: 'the boys', hi: 'लड़के' },
      { label: 'Singular', bn: 'বইটা', bnR: 'boita', en: 'the book', hi: 'किताब' },
      { label: 'Plural', bn: 'বইগুলো', bnR: 'boigulo', en: 'the books', hi: 'किताबें' },
    ],
  },
  {
    id: 'pattern',
    title: 'Sentence Pattern / বাক্য গঠন',
    emoji: '🧩',
    intro: 'Bangla: Kortta + Kormo + Kriya (Ami bhat khai). English: Subject + Verb + Object (I eat rice). Kriya ta jaiga bodlay!',
    rows: [
      { label: 'Bangla order', bn: 'আমি স্কুলে যাই', bnR: 'Ami school e jai', en: 'I go to school', hi: 'मैं स्कूल जाता हूँ' },
      { label: 'Bangla order', bn: 'সে বই পড়ে', bnR: 'Se boi pore', en: 'He reads a book', hi: 'वह किताब पढ़ता है' },
    ],
  },
]

export const SENTENCE_EXERCISES = [
  { prompt: 'Ami bhat khai', answer: ['I', 'eat', 'rice'], extra: ['ate', 'water'] },
  { prompt: 'Ami school e jai', answer: ['I', 'go', 'to', 'school'], extra: ['went', 'home'] },
  { prompt: 'Se boi pore', answer: ['He', 'reads', 'a', 'book'], extra: ['read', 'pen'] },
  { prompt: 'Amra gaan gai', answer: ['We', 'sing', 'songs'], extra: ['sang', 'dance'] },
  { prompt: 'Ma ranna korchhe', answer: ['Mother', 'is', 'cooking'], extra: ['was', 'eating'] },
  { prompt: 'Ami kal Kolkata jabo', answer: ['I', 'will', 'go', 'to', 'Kolkata', 'tomorrow'], extra: ['went', 'yesterday'] },
  { prompt: 'Tumi kemon acho?', answer: ['How', 'are', 'you?'], extra: ['is', 'where'] },
  { prompt: 'Baba office e gechhen', answer: ['Father', 'has', 'gone', 'to', 'office'], extra: ['go', 'school'] },
]

export type Phrase = { bn: string; bnR: string; en: string; hi: string; emoji: string }

export const PHRASES: Record<string, { label: string; emoji: string; items: Phrase[] }> = {
  bazar: {
    label: 'Bazar / বাজার',
    emoji: '🛒',
    items: [
      { emoji: '💰', bn: 'এটা কত দাম?', bnR: 'Eta koto daam?', en: 'How much is this?', hi: 'यह कितने का है?' },
      { emoji: '🙏', bn: 'একটু কম করুন', bnR: 'Ektu kom korun', en: 'Please reduce the price a little', hi: 'थोड़ा कम कीजिए' },
      { emoji: '⚖️', bn: 'এক কেজি আলু দিন', bnR: 'Ek kg alu din', en: 'Give me one kilo of potatoes', hi: 'एक किलो आलू दीजिए' },
      { emoji: '🐟', bn: 'মাছটা টাটকা তো?', bnR: 'Machhta tatka to?', en: 'Is the fish fresh?', hi: 'मछली ताज़ी है ना?' },
      { emoji: '🧾', bn: 'মোট কত হলো?', bnR: 'Mot koto holo?', en: 'What is the total?', hi: 'कुल कितना हुआ?' },
    ],
  },
  travel: {
    label: 'Travel / ভ্রমণ',
    emoji: '🚆',
    items: [
      { emoji: '🗺️', bn: 'স্টেশন কোন দিকে?', bnR: 'Station kon dike?', en: 'Which way is the station?', hi: 'स्टेशन किस तरफ़ है?' },
      { emoji: '🎫', bn: 'একটা টিকিট দিন', bnR: 'Ekta ticket din', en: 'One ticket, please', hi: 'एक टिकट दीजिए' },
      { emoji: '🚕', bn: 'হাওড়া যাবেন?', bnR: 'Howrah jaben?', en: 'Will you go to Howrah?', hi: 'हावड़ा चलेंगे?' },
      { emoji: '🏨', bn: 'হোটেলটা কোথায়?', bnR: 'Hotelta kothay?', en: 'Where is the hotel?', hi: 'होटल कहाँ है?' },
      { emoji: '⏱️', bn: 'কতক্ষণ লাগবে?', bnR: 'Kotokkhon lagbe?', en: 'How long will it take?', hi: 'कितना समय लगेगा?' },
    ],
  },
  emergency: {
    label: 'Emergency / বিপদ',
    emoji: '🚨',
    items: [
      { emoji: '🆘', bn: 'বাঁচাও!', bnR: 'Banchao!', en: 'Help!', hi: 'बचाओ!' },
      { emoji: '👮', bn: 'পুলিশ ডাকুন', bnR: 'Police dakun', en: 'Call the police', hi: 'पुलिस बुलाइए' },
      { emoji: '🏥', bn: 'আমার ডাক্তার দরকার', bnR: 'Amar daktar dorkar', en: 'I need a doctor', hi: 'मुझे डॉक्टर चाहिए' },
      { emoji: '🧭', bn: 'আমি পথ হারিয়ে ফেলেছি', bnR: 'Ami poth hariye phelechhi', en: 'I am lost', hi: 'मैं रास्ता भटक गया हूँ' },
      { emoji: '🤕', bn: 'আমার ব্যথা করছে', bnR: 'Amar byatha korchhe', en: 'I am in pain', hi: 'मुझे दर्द हो रहा है' },
    ],
  },
  greetings: {
    label: 'Greetings / শুভেচ্ছা',
    emoji: '👋',
    items: [
      { emoji: '🙏', bn: 'নমস্কার', bnR: 'Nomoskar', en: 'Hello (respectful)', hi: 'नमस्ते' },
      { emoji: '😊', bn: 'তুমি কেমন আছো?', bnR: 'Tumi kemon acho?', en: 'How are you?', hi: 'तुम कैसे हो?' },
      { emoji: '👍', bn: 'আমি ভালো আছি', bnR: 'Ami bhalo achhi', en: 'I am fine', hi: 'मैं ठीक हूँ' },
      { emoji: '💐', bn: 'ধন্যবাদ', bnR: 'Dhonnobad', en: 'Thank you', hi: 'धन्यवाद' },
      { emoji: '🧑', bn: 'তোমার নাম কী?', bnR: 'Tomar naam ki?', en: 'What is your name?', hi: 'तुम्हारा नाम क्या है?' },
      { emoji: '👋', bn: 'আবার দেখা হবে', bnR: 'Abar dekha hobe', en: 'See you again', hi: 'फिर मिलेंगे' },
    ],
  },
}

export const IDIOMS = [
  { en: 'Break the ice', meaning: 'Prothom kotha bole poribesh halka kora', example: 'Neha told a joke to break the ice.' },
  { en: 'Piece of cake', meaning: 'Khub sohoj kaj', example: 'This quiz is a piece of cake!' },
  { en: 'Once in a blue moon', meaning: 'Khub kom, kalebhodre', example: 'I eat ice cream once in a blue moon.' },
  { en: 'Hit the books', meaning: 'Mon diye porashona kora', example: 'Exams are coming, time to hit the books.' },
  { en: 'Under the weather', meaning: 'Shorir ta bhalo nei', example: "I'm feeling under the weather today." },
  { en: 'Spill the beans', meaning: 'Gopon kotha fash kore dewa', example: 'Who spilled the beans about the party?' },
  { en: 'Cost an arm and a leg', meaning: 'Khub daami', example: 'That saree cost an arm and a leg!' },
  { en: 'Better late than never', meaning: 'Na korar cheye deri kore kora bhalo', example: 'You started learning — better late than never!' },
]

export const PROBAD = [
  { bn: 'অল্প বিদ্যা ভয়ংকরী', bnR: 'Olpo bidya bhoyonkori', en: 'A little learning is a dangerous thing' },
  { bn: 'যত গর্জে তত বর্ষে না', bnR: 'Joto gorje toto borshe na', en: 'Barking dogs seldom bite' },
  { bn: 'নাচতে না জানলে উঠোন বাঁকা', bnR: 'Nachte na janle uthon banka', en: 'A bad workman blames his tools' },
  { bn: 'দশের লাঠি একের বোঝা', bnR: 'Dosher lathi eker bojha', en: 'Many hands make light work' },
  { bn: 'চোর পালালে বুদ্ধি বাড়ে', bnR: 'Chor palale buddhi bare', en: 'Wisdom after the event' },
  { bn: 'ঘরের শত্রু বিভীষণ', bnR: 'Ghorer shotru Bibhishon', en: 'An enemy within the house' },
  { bn: 'বিন্দু বিন্দু জলে সিন্ধু', bnR: 'Bindu bindu jole sindhu', en: 'Little drops of water make the mighty ocean' },
  { bn: 'যেমন কর্ম তেমন ফল', bnR: 'Jemon kormo temon phol', en: 'As you sow, so shall you reap' },
]

export const DIALECTS = [
  { meaning: 'What are you doing?', kolkata: 'কী করছ? (Ki korchho?)', malda: 'কী করছিস রে? (Ki korchhis re?)', bangladesh: 'কী করতেছ? (Ki kortechho?)' },
  { meaning: 'I will go', kolkata: 'আমি যাব (Ami jabo)', malda: 'মুই যামু (Mui jamu)', bangladesh: 'আমি যামু (Ami jamu)' },
  { meaning: 'Water', kolkata: 'জল (Jol)', malda: 'জল / পানি (Jol / Pani)', bangladesh: 'পানি (Pani)' },
  { meaning: 'Where are you going?', kolkata: 'কোথায় যাচ্ছ? (Kothay jachchho?)', malda: 'কুণ্ঠে যাছিস? (Kunthe jachhis?)', bangladesh: 'কই যাও? (Koi jao?)' },
  { meaning: 'Eat', kolkata: 'খাও (Khao)', malda: 'খা রে (Kha re)', bangladesh: 'খান / খাইয়া লন (Khan / Khaiya lon)' },
  { meaning: 'Yes', kolkata: 'হ্যাঁ (Hyan)', malda: 'হুঁ (Hun)', bangladesh: 'হ / জি (Ho / Ji)' },
  { meaning: 'Boy', kolkata: 'ছেলে (Chhele)', malda: 'ছ্যালা (Chhyala)', bangladesh: 'পোলা (Pola)' },
  { meaning: 'Very good', kolkata: 'খুব ভালো (Khub bhalo)', malda: 'বেশ ভালো (Besh bhalo)', bangladesh: 'অনেক ভালা (Onek bhala)' },
]
