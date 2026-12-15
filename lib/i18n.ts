export type UiLang = 'bn' | 'en' | 'hi'

const STRINGS = {
  home: { bn: 'হোম', en: 'Home', hi: 'होम' },
  learn: { bn: 'শিখি', en: 'Learn', hi: 'सीखें' },
  golpoGhar: { bn: 'গল্প ঘর', en: 'Golpo Ghar', hi: 'कहानी घर' },
  chat: { bn: 'নেহা চ্যাট', en: 'Neha Chat', hi: 'नेहा चैट' },
  progress: { bn: 'অগ্রগতি', en: 'Progress', hi: 'प्रगति' },
  todayLesson: { bn: 'আজকের পাঠ', en: "Today's Lesson", hi: 'आज का पाठ' },
  level: { bn: 'স্তর', en: 'Level', hi: 'स्तर' },
  beginner: { bn: 'শুরু', en: 'Beginner', hi: 'शुरुआती' },
  intermediate: { bn: 'মাঝারি', en: 'Intermediate', hi: 'मध्यम' },
  advanced: { bn: 'উন্নত', en: 'Advanced', hi: 'उन्नत' },
  dailyStreak: { bn: 'দৈনিক স্ট্রিক', en: 'Daily Streak', hi: 'दैनिक स्ट्रीक' },
  days: { bn: 'দিন', en: 'days', hi: 'दिन' },
  dailyLine: { bn: 'আজকের বিখ্যাত লাইন', en: 'Daily Famous Line', hi: 'आज की प्रसिद्ध पंक्ति' },
  iWantToLearn: { bn: 'আমি শিখতে চাই', en: 'I want to learn', hi: 'मैं सीखना चाहता हूँ' },
  modules: { bn: 'সব পাঠ', en: 'All Modules', hi: 'सभी पाठ' },
  core: { bn: 'মূল শিক্ষা', en: 'Core Learning', hi: 'मूल शिक्षा' },
  play: { bn: 'খেলা ও অনুশীলন', en: 'Play & Practice', hi: 'खेल और अभ्यास' },
  culture: { bn: 'সংস্কৃতি', en: 'Culture & Practical', hi: 'संस्कृति' },
  library: { bn: 'লাইব্রেরি', en: 'Library & More', hi: 'पुस्तकालय' },
  hearts: { bn: 'হার্ট', en: 'Hearts', hi: 'दिल' },
  points: { bn: 'পয়েন্ট', en: 'Points', hi: 'अंक' },
  khubValo: { bn: 'খুব ভালো!', en: 'Khub Valo! Great job!', hi: 'बहुत बढ़िया!' },
  abarTry: { bn: 'আবার চেষ্টা করো!', en: 'Abar try koro! Try again!', hi: 'फिर कोशिश करो!' },
  outOfHearts: { bn: 'হার্ট শেষ!', en: 'Out of hearts!', hi: 'दिल खत्म!' },
  next: { bn: 'পরেরটা', en: 'Next', hi: 'अगला' },
  check: { bn: 'দেখো ঠিক কিনা', en: 'Check', hi: 'जाँचें' },
  famousLines: { bn: 'মনে রাখার মতো লাইন', en: 'Famous Lines', hi: 'प्रसिद्ध पंक्तियाँ' },
} as const

export type UiKey = keyof typeof STRINGS

export function translate(lang: UiLang, key: UiKey) {
  return STRINGS[key][lang]
}
