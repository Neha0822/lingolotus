import { WORDS, type Word } from '@/lib/data/vocabulary'
import { LANGS, normalize, type LangCode } from '@/lib/speech'

export type BotReply = { text: string; speak?: { text: string; lang: LangCode } }

const SENTENCES: Record<string, string> = {
  'ami school e jai': 'I go to school.',
  'ami iskul e jai': 'I go to school.',
  'ami vaat khai': 'I eat rice.',
  'ami bhat khai': 'I eat rice.',
  'ami tomake valobashi': 'I love you.',
  'ami tomake bhalobashi': 'I love you.',
  'tomar naam ki': 'What is your name?',
  'amar naam neha': 'My name is Neha.',
  'tumi kemon acho': 'How are you?',
  'ami bhalo achi': 'I am fine.',
  'ami valo achi': 'I am fine.',
  'eta koto daam': 'How much is this?',
  'ami boi pori': 'I read a book.',
  'ami jol khabo': 'I will drink water.',
  'amar khide peyeche': 'I am hungry.',
  'ami bari jabo': 'I will go home.',
  'shubho sokal': 'Good morning.',
  'dhonnobad': 'Thank you.',
  'kal dekha hobe': 'See you tomorrow.',
  'ami bangla shikhchi': 'I am learning Bengali.',
}

const LEXICON: Record<string, string> = {
  ami: 'I', tumi: 'you', apni: 'you (respectful)', se: 'he/she', amra: 'we', ora: 'they',
  amar: 'my', tomar: 'your', school: 'school', iskul: 'school', jai: 'go', jabo: 'will go', gelam: 'went',
  khai: 'eat', khabo: 'will eat', khelam: 'ate', vaat: 'rice', bhat: 'rice', jol: 'water', pani: 'water',
  boi: 'book', pori: 'read', bari: 'home', ma: 'mother', baba: 'father', bhalo: 'good', valo: 'good',
  sundor: 'beautiful', boro: 'big', choto: 'small', aaj: 'today', kal: 'tomorrow/yesterday', ki: 'what',
  keno: 'why', kothay: 'where', kokhon: 'when', na: 'no/not', ha: 'yes', haan: 'yes', e: 'to/in',
}

const GRAMMAR_FIXES: { re: RegExp; fix: string; why: string }[] = [
  { re: /\bi goes\b/i, fix: 'I go', why: '"I" er sathe verb e -s lage na.' },
  { re: /\b(he|she|it) (go|eat|play|read|come|like|want)\b/i, fix: '$1 $2s', why: 'He/She/It er sathe verb e -s/-es lage (He goes).' },
  { re: /\bi is\b/i, fix: 'I am', why: '"I" er sathe "am" boshe.' },
  { re: /\b(you|we|they) is\b/i, fix: '$1 are', why: 'You/We/They er sathe "are" boshe.' },
  { re: /\b(he|she|it) are\b/i, fix: '$1 is', why: 'He/She/It er sathe "is" boshe.' },
  { re: /\bi am go\b/i, fix: 'I am going', why: 'Present continuous e verb + ing hoy.' },
  { re: /\bi eat rice yesterday\b/i, fix: 'I ate rice yesterday', why: 'Yesterday = past, tai "ate".' },
  { re: /\bgo to home\b/i, fix: 'go home', why: '"home" er age "to" lage na.' },
  { re: /\ba apple\b/i, fix: 'an apple', why: 'Vowel sound er age "an" boshe.' },
]

const LANG_ALIASES: [RegExp, LangCode][] = [
  [/english|ingreji|ইংরেজি|अंग्रेज़ी/i, 'en'],
  [/bangla|bengali|বাংলা|बांग्ला/i, 'bn'],
  [/hindi|হিন্দি|हिंदी|हिन्दी/i, 'hi'],
  [/korean|korea|কোরিয়ান|कोरियाई/i, 'ko'],
  [/japanese|japan|জাপানি|जापानी/i, 'ja'],
  [/spanish|স্প্যানিশ/i, 'es'],
  [/french|ফরাসি/i, 'fr'],
  [/chinese|china|চীনা/i, 'zh'],
]

const clean = (s: string) => s.split(' (')[0]

function detectLang(input: string): LangCode | null {
  for (const [re, code] of LANG_ALIASES) if (re.test(input)) return code
  return null
}

function findWord(q: string): Word | undefined {
  const n = normalize(q)
  if (!n) return undefined
  return WORDS.find((w) =>
    [w.en, w.bn, w.bnR, w.hi, w.hiR, w.ko, w.ja, w.es, w.fr, w.zh].some((f) => normalize(clean(f)) === n),
  )
}

function quoted(input: string) {
  const m = input.match(/["'“”‘’](.+?)["'“”‘’]/)
  return m?.[1]
}

export function nehaReply(input: string, target: LangCode): BotReply {
  const raw = input.trim()
  const n = normalize(raw.replace(/^neha[, ]*/i, ''))
  if (!n) return { text: 'Kichu lekho na! Ami tomar jonno opekkha korchi 🌸' }

  if (/^(hi|hello|hey|namaskar|nomoskar|নমস্কার|হাই)\b/.test(n))
    return { text: 'Nomoskar! 🙏 Ami Neha. Amake jiggesh koro: "Ami school e jai" English e ki hobe? Ba "apple Korean e ki?" Ba English sentence likho, ami bhul thik kore debo! ✨' }

  if (/(thank|dhonnobad|ধন্যবাদ)/.test(n)) return { text: 'Tomake o dhonnobad! 😊 Roj ektu ektu shekho, Khub Valo hobe.' }

  if (/(help|ki korte paro|কি করতে পারো)/.test(n))
    return {
      text: 'Ami parbo:\n1️⃣ Bangla sentence English e translate korte — "Ami vaat khai English e ki hobe?"\n2️⃣ Shobdo 8 bhashay bolte — "Cat Japanese e ki?"\n3️⃣ English grammar thik korte — "He go to school"\n4️⃣ Probad ba famous line bolte — "ekta probad bolo"',
    }

  if (/(probad|proverb|প্রবাদ)/.test(n))
    return { text: '📜 "Ek haate tali baje na" — One hand cannot clap. Mane: jhogra hole dujoner-i dosh thake.' }

  const wantLang = detectLang(raw) ?? target
  const subject = quoted(raw) ?? raw.replace(/neha[,]?/i, '').replace(/(english|bangla|bengali|hindi|korean|japanese|spanish|french|chinese)\s*(e|te|me|in)?\s*(ki|kya)?\s*(hobe|bolbo|bole|hai|is|ta)?\s*\??/gi, '').replace(/what is|ki hobe|kya hai|ke ki bole|in/gi, '').trim()
  const subj = normalize(subject)

  const sentence = SENTENCES[subj]
  if (sentence) {
    return {
      text: `✅ "${subject}" = "${sentence}"\n\nShobdo dhore dhore: ${subj
        .split(' ')
        .map((w) => `${w} → ${LEXICON[w] ?? '…'}`)
        .join(', ')}\n\nKhub Valo prosno! 🌸`,
      speak: { text: sentence, lang: 'en' },
    }
  }

  const word = findWord(subj) ?? findWord(subj.split(' ').pop() ?? '')
  if (word) {
    const tName = LANGS.find((l) => l.code === wantLang)!
    const all = LANGS.map((l) => `${l.flag} ${l.name}: ${word[l.code]}`).join('\n')
    return {
      text: `${word.emoji} "${subject || word.en}" ${tName.name} e: ${word[wantLang]}\n\nSob bhashay:\n${all}`,
      speak: { text: clean(word[wantLang]), lang: wantLang },
    }
  }

  for (const g of GRAMMAR_FIXES) {
    if (g.re.test(raw)) {
      const fixed = raw.replace(g.re, g.fix)
      return {
        text: `Ektu thik kori 🙂\n❌ ${raw}\n✅ ${fixed}\n\nKeno? ${g.why}`,
        speak: { text: fixed, lang: 'en' },
      }
    }
  }

  const words = subj.split(' ')
  const known = words.filter((w) => LEXICON[w])
  if (known.length >= 2) {
    return {
      text: `Ami shobdo gulo bujhlam: ${words.map((w) => `${w} → ${LEXICON[w] ?? '?'}`).join(', ')}\n\nEgulo diye sentence banao: Subject + Verb + Object (Ami vaat khai → I eat rice). 🌸`,
    }
  }

  if (/^[a-z ,.'!?]+$/i.test(raw) && raw.split(' ').length >= 3)
    return { text: `Darun! "${raw}" — ei English sentence ta thik ache bole mone hocche ✅ Aro ekta likho!`, speak: { text: raw, lang: 'en' } }

  return {
    text: 'Hmm, eta ami ekhono shikhini 🙈 Try koro: "Ami school e jai English e ki hobe?" ba "Dog Korean e ki?"',
  }
}
