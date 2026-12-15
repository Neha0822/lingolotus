import type { UiKey } from '@/lib/i18n'

export const MODULE_GROUPS: { key: UiKey; items: { href: string; title: string; sub: string; emoji: string }[] }[] = [
  {
    key: 'core',
    items: [
      { href: '/alphabet', title: 'Alphabet & Script', sub: 'অ আ ক খ · अ आ · A B C + tracing', emoji: '🔤' },
      { href: '/vocabulary', title: 'Vocabulary', sub: '12 categories · 8 languages', emoji: '📗' },
      { href: '/grammar', title: 'Grammar & Sentence', sub: 'Kaal, Bachan, drag & drop', emoji: '🧩' },
      { href: '/phrases', title: 'Phrases & Idioms', sub: 'Bazar, Travel, Emergency, Probad', emoji: '💬' },
    ],
  },
  {
    key: 'play',
    items: [
      { href: '/pronunciation', title: 'Pronunciation Check', sub: 'Shuno, bolo, Khub Valo!', emoji: '🎤' },
      { href: '/quiz', title: '10 Question Quiz', sub: 'Timed test · points · badges', emoji: '🏆' },
      { href: '/matching', title: 'Matching Game', sub: 'Chobi r sathe sobdo milao', emoji: '🧠' },
      { href: '/flashcards', title: 'Flashcards', sub: 'Flip & swipe to learn', emoji: '🃏' },
      { href: '/chat', title: 'Neha Chat', sub: 'Ask Neha anything', emoji: '👩‍🏫' },
    ],
  },
  {
    key: 'culture',
    items: [
      { href: '/dialects', title: 'Dialects', sub: 'Malda · Kolkata · Bangladesh', emoji: '🗺️' },
      { href: '/culture', title: 'Golpo, Gaan & Probad', sub: 'Stories, folk songs, proverbs', emoji: '🪕' },
      { href: '/offline', title: 'Offline Mode', sub: 'Offline e porar jonno Download', emoji: '📥' },
    ],
  },
  {
    key: 'library',
    items: [
      { href: '/golpo-ghar', title: 'Golpo Ghar', sub: 'Classic novel library', emoji: '📚' },
      { href: '/famous-lines', title: 'Famous Lines', sub: 'Mone rakhar moto line', emoji: '✨' },
      { href: '/dictionary', title: 'Dictionary', sub: 'Search words in 8 languages', emoji: '📖' },
      { href: '/legends', title: 'Learn with Legends', sub: 'Famous voices, read by Neha', emoji: '🎬' },
    ],
  },
]
