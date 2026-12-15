import type { Level } from '@/lib/store'
import type { LangCode } from '@/lib/speech'

export type Word = {
  id: string
  emoji: string
  category: string
  level: Level
  en: string
  bn: string
  bnR: string
  hi: string
  hiR: string
  ko: string
  ja: string
  es: string
  fr: string
  zh: string
}

type Row = [string, string, string, string, string, string, string, string, string, string, string]

export const CATEGORIES = [
  { id: 'numbers', label: 'Numbers / সংখ্যা', emoji: '🔢', level: 'beginner' },
  { id: 'colors', label: 'Colors / রং', emoji: '🎨', level: 'beginner' },
  { id: 'food', label: 'Food / খাবার', emoji: '🍛', level: 'beginner' },
  { id: 'family', label: 'Family / পরিবার', emoji: '👨‍👩‍👧', level: 'beginner' },
  { id: 'animals', label: 'Animals / পশুপাখি', emoji: '🐯', level: 'beginner' },
  { id: 'daily', label: 'Daily Life / রোজকার জীবন', emoji: '🏠', level: 'beginner' },
  { id: 'feelings', label: 'Feelings / অনুভূতি', emoji: '😊', level: 'intermediate' },
  { id: 'places', label: 'Places / জায়গা', emoji: '🏙️', level: 'intermediate' },
  { id: 'actions', label: 'Actions / কাজ', emoji: '🏃', level: 'intermediate' },
  { id: 'nature', label: 'Nature / প্রকৃতি', emoji: '🌿', level: 'intermediate' },
  { id: 'ideas', label: 'Big Ideas / ভাবনা', emoji: '💡', level: 'advanced' },
  { id: 'work', label: 'Work & Society / সমাজ', emoji: '🏛️', level: 'advanced' },
] as const

const RAW: Record<string, Row[]> = {
  numbers: [
    ['1️⃣', 'one', 'এক', 'ek', 'एक', 'ek', '하나', '一 (いち)', 'uno', 'un', '一'],
    ['2️⃣', 'two', 'দুই', 'dui', 'दो', 'do', '둘', '二 (に)', 'dos', 'deux', '二'],
    ['3️⃣', 'three', 'তিন', 'tin', 'तीन', 'teen', '셋', '三 (さん)', 'tres', 'trois', '三'],
    ['4️⃣', 'four', 'চার', 'char', 'चार', 'chaar', '넷', '四 (よん)', 'cuatro', 'quatre', '四'],
    ['5️⃣', 'five', 'পাঁচ', 'panch', 'पाँच', 'paanch', '다섯', '五 (ご)', 'cinco', 'cinq', '五'],
    ['6️⃣', 'six', 'ছয়', 'chhoy', 'छह', 'chhah', '여섯', '六 (ろく)', 'seis', 'six', '六'],
    ['7️⃣', 'seven', 'সাত', 'saat', 'सात', 'saat', '일곱', '七 (なな)', 'siete', 'sept', '七'],
    ['8️⃣', 'eight', 'আট', 'aat', 'आठ', 'aath', '여덟', '八 (はち)', 'ocho', 'huit', '八'],
    ['9️⃣', 'nine', 'নয়', 'noy', 'नौ', 'nau', '아홉', '九 (きゅう)', 'nueve', 'neuf', '九'],
    ['🔟', 'ten', 'দশ', 'dosh', 'दस', 'das', '열', '十 (じゅう)', 'diez', 'dix', '十'],
  ],
  colors: [
    ['🔴', 'red', 'লাল', 'lal', 'लाल', 'laal', '빨간색', '赤 (あか)', 'rojo', 'rouge', '红色'],
    ['🔵', 'blue', 'নীল', 'neel', 'नीला', 'neela', '파란색', '青 (あお)', 'azul', 'bleu', '蓝色'],
    ['🟢', 'green', 'সবুজ', 'sobuj', 'हरा', 'hara', '초록색', '緑 (みどり)', 'verde', 'vert', '绿色'],
    ['🟡', 'yellow', 'হলুদ', 'holud', 'पीला', 'peela', '노란색', '黄色 (きいろ)', 'amarillo', 'jaune', '黄色'],
    ['⚪', 'white', 'সাদা', 'sada', 'सफ़ेद', 'safed', '흰색', '白 (しろ)', 'blanco', 'blanc', '白色'],
    ['⚫', 'black', 'কালো', 'kalo', 'काला', 'kaala', '검은색', '黒 (くろ)', 'negro', 'noir', '黑色'],
    ['🟠', 'orange', 'কমলা', 'komola', 'नारंगी', 'narangi', '주황색', 'オレンジ', 'naranja', 'orange', '橙色'],
    ['🟣', 'purple', 'বেগুনি', 'beguni', 'बैंगनी', 'baingani', '보라색', '紫 (むらさき)', 'morado', 'violet', '紫色'],
  ],
  food: [
    ['🍚', 'rice', 'ভাত', 'bhat', 'चावल', 'chaawal', '밥', 'ご飯 (ごはん)', 'arroz', 'riz', '米饭'],
    ['🐟', 'fish', 'মাছ', 'maachh', 'मछली', 'machhli', '생선', '魚 (さかな)', 'pescado', 'poisson', '鱼'],
    ['🥛', 'milk', 'দুধ', 'dudh', 'दूध', 'doodh', '우유', '牛乳 (ぎゅうにゅう)', 'leche', 'lait', '牛奶'],
    ['💧', 'water', 'জল', 'jol', 'पानी', 'paani', '물', '水 (みず)', 'agua', 'eau', '水'],
    ['🥭', 'mango', 'আম', 'aam', 'आम', 'aam', '망고', 'マンゴー', 'mango', 'mangue', '芒果'],
    ['🍌', 'banana', 'কলা', 'kola', 'केला', 'kela', '바나나', 'バナナ', 'plátano', 'banane', '香蕉'],
    ['🍬', 'sweet', 'মিষ্টি', 'mishti', 'मिठाई', 'mithai', '사탕', 'お菓子 (おかし)', 'dulce', 'bonbon', '糖果'],
    ['🍞', 'bread', 'রুটি', 'ruti', 'रोटी', 'roti', '빵', 'パン', 'pan', 'pain', '面包'],
    ['🥚', 'egg', 'ডিম', 'dim', 'अंडा', 'anda', '달걀', '卵 (たまご)', 'huevo', 'œuf', '鸡蛋'],
    ['🍵', 'tea', 'চা', 'cha', 'चाय', 'chaay', '차', 'お茶 (おちゃ)', 'té', 'thé', '茶'],
  ],
  family: [
    ['👩', 'mother', 'মা', 'maa', 'माँ', 'maa', '어머니', '母 (はは)', 'madre', 'mère', '母亲'],
    ['👨', 'father', 'বাবা', 'baba', 'पिता', 'pita', '아버지', '父 (ちち)', 'padre', 'père', '父亲'],
    ['👦', 'brother', 'ভাই', 'bhai', 'भाई', 'bhai', '형제', '兄弟 (きょうだい)', 'hermano', 'frère', '兄弟'],
    ['👧', 'sister', 'বোন', 'bon', 'बहन', 'behen', '자매', '姉妹 (しまい)', 'hermana', 'sœur', '姐妹'],
    ['👵', 'grandmother', 'ঠাকুমা', 'thakuma', 'दादी', 'daadi', '할머니', '祖母 (そぼ)', 'abuela', 'grand-mère', '祖母'],
    ['👴', 'grandfather', 'ঠাকুরদা', 'thakurda', 'दादा', 'daada', '할아버지', '祖父 (そふ)', 'abuelo', 'grand-père', '祖父'],
    ['👶', 'baby', 'খোকা', 'khoka', 'बच्चा', 'bachcha', '아기', '赤ちゃん (あかちゃん)', 'bebé', 'bébé', '婴儿'],
    ['🧑‍🤝‍🧑', 'friend', 'বন্ধু', 'bondhu', 'दोस्त', 'dost', '친구', '友達 (ともだち)', 'amigo', 'ami', '朋友'],
  ],
  animals: [
    ['🐯', 'tiger', 'বাঘ', 'bagh', 'बाघ', 'baagh', '호랑이', '虎 (とら)', 'tigre', 'tigre', '老虎'],
    ['🐱', 'cat', 'বিড়াল', 'biral', 'बिल्ली', 'billi', '고양이', '猫 (ねこ)', 'gato', 'chat', '猫'],
    ['🐶', 'dog', 'কুকুর', 'kukur', 'कुत्ता', 'kutta', '개', '犬 (いぬ)', 'perro', 'chien', '狗'],
    ['🐄', 'cow', 'গরু', 'goru', 'गाय', 'gaay', '소', '牛 (うし)', 'vaca', 'vache', '牛'],
    ['🐘', 'elephant', 'হাতি', 'hati', 'हाथी', 'haathi', '코끼리', '象 (ぞう)', 'elefante', 'éléphant', '大象'],
    ['🐦', 'bird', 'পাখি', 'pakhi', 'चिड़िया', 'chidiya', '새', '鳥 (とり)', 'pájaro', 'oiseau', '鸟'],
    ['🐒', 'monkey', 'বাঁদর', 'bandor', 'बंदर', 'bandar', '원숭이', '猿 (さる)', 'mono', 'singe', '猴子'],
    ['🐍', 'snake', 'সাপ', 'saap', 'साँप', 'saanp', '뱀', '蛇 (へび)', 'serpiente', 'serpent', '蛇'],
    ['🦚', 'peacock', 'ময়ূর', 'moyur', 'मोर', 'mor', '공작', '孔雀 (くじゃく)', 'pavo real', 'paon', '孔雀'],
    ['🐴', 'horse', 'ঘোড়া', 'ghora', 'घोड़ा', 'ghoda', '말', '馬 (うま)', 'caballo', 'cheval', '马'],
  ],
  daily: [
    ['🏠', 'house', 'বাড়ি', 'bari', 'घर', 'ghar', '집', '家 (いえ)', 'casa', 'maison', '房子'],
    ['🏫', 'school', 'স্কুল', 'school', 'स्कूल', 'school', '학교', '学校 (がっこう)', 'escuela', 'école', '学校'],
    ['📖', 'book', 'বই', 'boi', 'किताब', 'kitaab', '책', '本 (ほん)', 'libro', 'livre', '书'],
    ['✏️', 'pencil', 'পেন্সিল', 'pencil', 'पेंसिल', 'pencil', '연필', '鉛筆 (えんぴつ)', 'lápiz', 'crayon', '铅笔'],
    ['☀️', 'sun', 'সূর্য', 'surjo', 'सूरज', 'sooraj', '해', '太陽 (たいよう)', 'sol', 'soleil', '太阳'],
    ['🌙', 'moon', 'চাঁদ', 'chand', 'चाँद', 'chaand', '달', '月 (つき)', 'luna', 'lune', '月亮'],
    ['🚌', 'bus', 'বাস', 'bus', 'बस', 'bas', '버스', 'バス', 'autobús', 'bus', '公交车'],
    ['⏰', 'time', 'সময়', 'somoy', 'समय', 'samay', '시간', '時間 (じかん)', 'tiempo', 'temps', '时间'],
    ['🛏️', 'bed', 'বিছানা', 'bichhana', 'बिस्तर', 'bistar', '침대', 'ベッド', 'cama', 'lit', '床'],
    ['👕', 'clothes', 'জামা', 'jama', 'कपड़े', 'kapde', '옷', '服 (ふく)', 'ropa', 'vêtements', '衣服'],
  ],
  feelings: [
    ['😊', 'happy', 'খুশি', 'khushi', 'खुश', 'khush', '행복한', '嬉しい (うれしい)', 'feliz', 'heureux', '快乐'],
    ['😢', 'sad', 'দুঃখী', 'dukkhi', 'उदास', 'udaas', '슬픈', '悲しい (かなしい)', 'triste', 'triste', '难过'],
    ['😠', 'angry', 'রাগী', 'ragi', 'गुस्सा', 'gussa', '화난', '怒った (おこった)', 'enojado', 'fâché', '生气'],
    ['😨', 'afraid', 'ভীত', 'bhito', 'डरा हुआ', 'dara hua', '무서운', '怖い (こわい)', 'asustado', 'effrayé', '害怕'],
    ['😴', 'tired', 'ক্লান্ত', 'klanto', 'थका', 'thaka', '피곤한', '疲れた (つかれた)', 'cansado', 'fatigué', '累'],
    ['❤️', 'love', 'ভালোবাসা', 'bhalobasha', 'प्यार', 'pyaar', '사랑', '愛 (あい)', 'amor', 'amour', '爱'],
    ['😲', 'surprised', 'অবাক', 'obak', 'हैरान', 'hairaan', '놀란', '驚いた (おどろいた)', 'sorprendido', 'surpris', '惊讶'],
    ['😌', 'calm', 'শান্ত', 'shanto', 'शांत', 'shaant', '차분한', '落ち着いた (おちついた)', 'tranquilo', 'calme', '平静'],
  ],
  places: [
    ['🏪', 'market', 'বাজার', 'bajar', 'बाज़ार', 'bazaar', '시장', '市場 (いちば)', 'mercado', 'marché', '市场'],
    ['🏥', 'hospital', 'হাসপাতাল', 'haspatal', 'अस्पताल', 'aspataal', '병원', '病院 (びょういん)', 'hospital', 'hôpital', '医院'],
    ['🚉', 'station', 'স্টেশন', 'station', 'स्टेशन', 'station', '역', '駅 (えき)', 'estación', 'gare', '车站'],
    ['🛕', 'temple', 'মন্দির', 'mondir', 'मंदिर', 'mandir', '사원', '寺 (てら)', 'templo', 'temple', '寺庙'],
    ['🏞️', 'river', 'নদী', 'nodi', 'नदी', 'nadi', '강', '川 (かわ)', 'río', 'rivière', '河'],
    ['🏘️', 'village', 'গ্রাম', 'gram', 'गाँव', 'gaanv', '마을', '村 (むら)', 'pueblo', 'village', '村庄'],
    ['🌆', 'city', 'শহর', 'shohor', 'शहर', 'shahar', '도시', '都市 (とし)', 'ciudad', 'ville', '城市'],
    ['🏦', 'bank', 'ব্যাংক', 'byank', 'बैंक', 'bank', '은행', '銀行 (ぎんこう)', 'banco', 'banque', '银行'],
  ],
  actions: [
    ['🍽️', 'to eat', 'খাওয়া', 'khawa', 'खाना', 'khaana', '먹다', '食べる (たべる)', 'comer', 'manger', '吃'],
    ['🚶', 'to go', 'যাওয়া', 'jawa', 'जाना', 'jaana', '가다', '行く (いく)', 'ir', 'aller', '去'],
    ['📚', 'to read', 'পড়া', 'pora', 'पढ़ना', 'padhna', '읽다', '読む (よむ)', 'leer', 'lire', '读'],
    ['✍️', 'to write', 'লেখা', 'lekha', 'लिखना', 'likhna', '쓰다', '書く (かく)', 'escribir', 'écrire', '写'],
    ['🗣️', 'to speak', 'বলা', 'bola', 'बोलना', 'bolna', '말하다', '話す (はなす)', 'hablar', 'parler', '说'],
    ['🎵', 'to sing', 'গান গাওয়া', 'gaan gawa', 'गाना', 'gaana', '노래하다', '歌う (うたう)', 'cantar', 'chanter', '唱歌'],
    ['🏃', 'to run', 'দৌড়ানো', 'dourano', 'दौड़ना', 'daudna', '달리다', '走る (はしる)', 'correr', 'courir', '跑'],
    ['😴', 'to sleep', 'ঘুমানো', 'ghumano', 'सोना', 'sona', '자다', '寝る (ねる)', 'dormir', 'dormir', '睡觉'],
  ],
  nature: [
    ['🌧️', 'rain', 'বৃষ্টি', 'brishti', 'बारिश', 'baarish', '비', '雨 (あめ)', 'lluvia', 'pluie', '雨'],
    ['🌸', 'flower', 'ফুল', 'phul', 'फूल', 'phool', '꽃', '花 (はな)', 'flor', 'fleur', '花'],
    ['🌳', 'tree', 'গাছ', 'gachh', 'पेड़', 'ped', '나무', '木 (き)', 'árbol', 'arbre', '树'],
    ['⛰️', 'mountain', 'পাহাড়', 'pahar', 'पहाड़', 'pahaad', '산', '山 (やま)', 'montaña', 'montagne', '山'],
    ['🌊', 'sea', 'সমুদ্র', 'somudro', 'समुद्र', 'samudra', '바다', '海 (うみ)', 'mar', 'mer', '海'],
    ['⭐', 'star', 'তারা', 'tara', 'तारा', 'taara', '별', '星 (ほし)', 'estrella', 'étoile', '星星'],
    ['🪷', 'lotus', 'পদ্ম', 'poddo', 'कमल', 'kamal', '연꽃', '蓮 (はす)', 'loto', 'lotus', '莲花'],
    ['🌬️', 'wind', 'হাওয়া', 'hawa', 'हवा', 'hawa', '바람', '風 (かぜ)', 'viento', 'vent', '风'],
  ],
  ideas: [
    ['🕊️', 'freedom', 'স্বাধীনতা', 'swadhinota', 'आज़ादी', 'aazaadi', '자유', '自由 (じゆう)', 'libertad', 'liberté', '自由'],
    ['☮️', 'peace', 'শান্তি', 'shanti', 'शांति', 'shaanti', '평화', '平和 (へいわ)', 'paz', 'paix', '和平'],
    ['⚖️', 'justice', 'ন্যায়', 'nyay', 'न्याय', 'nyaay', '정의', '正義 (せいぎ)', 'justicia', 'justice', '正义'],
    ['🧠', 'knowledge', 'জ্ঞান', 'gyan', 'ज्ञान', 'gyaan', '지식', '知識 (ちしき)', 'conocimiento', 'savoir', '知识'],
    ['🌅', 'hope', 'আশা', 'asha', 'आशा', 'aasha', '희망', '希望 (きぼう)', 'esperanza', 'espoir', '希望'],
    ['💪', 'courage', 'সাহস', 'sahosh', 'साहस', 'saahas', '용기', '勇気 (ゆうき)', 'valor', 'courage', '勇气'],
    ['🤝', 'trust', 'বিশ্বাস', 'bishwas', 'विश्वास', 'vishvaas', '신뢰', '信頼 (しんらい)', 'confianza', 'confiance', '信任'],
    ['🎭', 'culture', 'সংস্কৃতি', 'sanskriti', 'संस्कृति', 'sanskriti', '문화', '文化 (ぶんか)', 'cultura', 'culture', '文化'],
    ['📜', 'history', 'ইতিহাস', 'itihash', 'इतिहास', 'itihaas', '역사', '歴史 (れきし)', 'historia', 'histoire', '历史'],
    ['🙏', 'gratitude', 'কৃতজ্ঞতা', 'kritoggota', 'आभार', 'aabhaar', '감사', '感謝 (かんしゃ)', 'gratitud', 'gratitude', '感恩'],
  ],
  work: [
    ['🏛️', 'government', 'সরকার', 'sorkar', 'सरकार', 'sarkaar', '정부', '政府 (せいふ)', 'gobierno', 'gouvernement', '政府'],
    ['🗳️', 'election', 'নির্বাচন', 'nirbachon', 'चुनाव', 'chunaav', '선거', '選挙 (せんきょ)', 'elección', 'élection', '选举'],
    ['💼', 'business', 'ব্যবসা', 'bebsha', 'व्यापार', 'vyaapaar', '사업', 'ビジネス', 'negocio', 'entreprise', '商业'],
    ['🔬', 'science', 'বিজ্ঞান', 'biggan', 'विज्ञान', 'vigyaan', '과학', '科学 (かがく)', 'ciencia', 'science', '科学'],
    ['💰', 'economy', 'অর্থনীতি', 'orthoniti', 'अर्थव्यवस्था', 'arthvyavastha', '경제', '経済 (けいざい)', 'economía', 'économie', '经济'],
    ['🌍', 'environment', 'পরিবেশ', 'poribesh', 'पर्यावरण', 'paryaavaran', '환경', '環境 (かんきょう)', 'medio ambiente', 'environnement', '环境'],
    ['🎓', 'education', 'শিক্ষা', 'shikkha', 'शिक्षा', 'shiksha', '교육', '教育 (きょういく)', 'educación', 'éducation', '教育'],
    ['📰', 'newspaper', 'খবরের কাগজ', 'khoborer kagoj', 'अख़बार', 'akhbaar', '신문', '新聞 (しんぶん)', 'periódico', 'journal', '报纸'],
  ],
}

export const WORDS: Word[] = Object.entries(RAW).flatMap(([category, rows]) => {
  const level = CATEGORIES.find((c) => c.id === category)?.level ?? 'beginner'
  return rows.map(([emoji, en, bn, bnR, hi, hiR, ko, ja, es, fr, zh]) => ({
    id: `${category}-${en.replace(/\s+/g, '-')}`,
    emoji,
    category,
    level,
    en,
    bn,
    bnR,
    hi,
    hiR,
    ko,
    ja,
    es,
    fr,
    zh,
  }))
})

export function wordIn(w: Word, lang: LangCode) {
  return w[lang]
}

export function romanOf(w: Word, lang: LangCode) {
  if (lang === 'bn') return w.bnR
  if (lang === 'hi') return w.hiR
  return ''
}
