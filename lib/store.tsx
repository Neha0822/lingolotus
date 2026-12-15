'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { LangCode } from './speech'
import { type UiLang, translate, type UiKey } from './i18n'

export type Level = 'beginner' | 'intermediate' | 'advanced'
export const MAX_HEARTS = 6

export type BadgeId = 'first-word' | 'word-10' | 'word-50' | 'quiz-master' | 'streak-3' | 'tracer' | 'bookworm' | 'chatter' | 'speaker'

export const BADGES: Record<BadgeId, { label: string; emoji: string; hint: string }> = {
  'first-word': { label: 'Prothom Shobdo', emoji: '🌱', hint: 'Learn your first word' },
  'word-10': { label: 'Shobdo Sathi', emoji: '📗', hint: 'Learn 10 words' },
  'word-50': { label: 'Shobdo Raja', emoji: '👑', hint: 'Learn 50 words' },
  'quiz-master': { label: 'Quiz Master', emoji: '🏆', hint: 'Score 8+ in a quiz' },
  'streak-3': { label: 'Agun Streak', emoji: '🔥', hint: '3 day streak' },
  tracer: { label: 'Lekhok', emoji: '✍️', hint: 'Earn 5 tracing stars' },
  bookworm: { label: 'Boipoka', emoji: '📚', hint: 'Read 10 mins in Golpo Ghar' },
  chatter: { label: 'Golpo Baj', emoji: '💬', hint: 'Chat with Neha' },
  speaker: { label: 'Mishti Gola', emoji: '🎤', hint: 'Pass a pronunciation check' },
}

export const REWARDS = {
  unlimitedHearts: { label: 'Unlimited Hearts', emoji: '💖', cost: 200 },
  unlimitedTime: { label: 'Unlimited Test Time', emoji: '⏳', cost: 150 },
} as const
export type RewardId = keyof typeof REWARDS

type State = {
  points: number
  stars: number
  tracingStars: number
  hearts: number
  heartsDate: string
  streak: number
  lastActive: string
  activeDays: string[]
  wordsLearned: string[]
  badges: BadgeId[]
  level: Level
  uiLang: UiLang
  targetLang: LangCode
  unlimitedHearts: boolean
  unlimitedTime: boolean
  readingSecondsToday: number
  readingDate: string
  readingStreak: number
  readingLastGoalDate: string
  quizScores: { date: string; score: number }[]
  downloaded: string[]
}

const today = () => new Date().toISOString().slice(0, 10)
const yesterday = () => new Date(Date.now() - 86400000).toISOString().slice(0, 10)

const INITIAL: State = {
  points: 0,
  stars: 0,
  tracingStars: 0,
  hearts: MAX_HEARTS,
  heartsDate: '',
  streak: 0,
  lastActive: '',
  activeDays: [],
  wordsLearned: [],
  badges: [],
  level: 'beginner',
  uiLang: 'bn',
  targetLang: 'en',
  unlimitedHearts: false,
  unlimitedTime: false,
  readingSecondsToday: 0,
  readingDate: '',
  readingStreak: 0,
  readingLastGoalDate: '',
  quizScores: [],
  downloaded: ['alphabet-bn', 'vocab-numbers'],
}

const KEY = 'lingolotus-v1'

type Ctx = State & {
  hydrated: boolean
  t: (k: UiKey) => string
  addPoints: (n: number) => void
  addStar: (n?: number) => void
  addTracingStar: () => void
  loseHeart: () => number
  refillHearts: () => void
  markActive: () => void
  learnWord: (key: string) => void
  awardBadge: (id: BadgeId) => void
  setLevel: (l: Level) => void
  setUiLang: (l: UiLang) => void
  setTargetLang: (l: LangCode) => void
  redeem: (r: RewardId) => boolean
  addReadingSeconds: (s: number) => void
  recordQuiz: (score: number) => void
  toggleDownload: (id: string) => void
}

const AppCtx = createContext<Ctx | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(INITIAL)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) {
        const saved = { ...INITIAL, ...JSON.parse(raw) } as State
        if (saved.heartsDate !== today()) {
          saved.hearts = MAX_HEARTS
          saved.heartsDate = today()
        }
        if (saved.lastActive && saved.lastActive !== today() && saved.lastActive !== yesterday()) saved.streak = 0
        setState(saved)
      }
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(state))
  }, [state, hydrated])

  const update = useCallback((fn: (s: State) => State) => setState((s) => withAutoBadges(fn(s))), [])

  const markActive = useCallback(
    () =>
      update((s) => {
        const d = today()
        if (s.lastActive === d) return s
        const streak = s.lastActive === yesterday() ? s.streak + 1 : 1
        return { ...s, lastActive: d, streak, activeDays: [...s.activeDays.filter((x) => x !== d), d].slice(-60) }
      }),
    [update],
  )

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      hydrated,
      t: (k) => translate(state.uiLang, k),
      addPoints: (n) => {
        markActive()
        update((s) => ({ ...s, points: s.points + n }))
      },
      addStar: (n = 1) => update((s) => ({ ...s, stars: s.stars + n })),
      addTracingStar: () => update((s) => ({ ...s, stars: s.stars + 1, tracingStars: s.tracingStars + 1 })),
      loseHeart: () => {
        if (state.unlimitedHearts) return MAX_HEARTS
        const next = Math.max(0, state.hearts - 1)
        update((s) => ({ ...s, hearts: Math.max(0, s.hearts - 1) }))
        return next
      },
      refillHearts: () => update((s) => ({ ...s, hearts: MAX_HEARTS })),
      markActive,
      learnWord: (key) => {
        markActive()
        update((s) => (s.wordsLearned.includes(key) ? s : { ...s, wordsLearned: [...s.wordsLearned, key], points: s.points + 5 }))
      },
      awardBadge: (id) => update((s) => (s.badges.includes(id) ? s : { ...s, badges: [...s.badges, id] })),
      setLevel: (level) => update((s) => ({ ...s, level })),
      setUiLang: (uiLang) => update((s) => ({ ...s, uiLang })),
      setTargetLang: (targetLang) => update((s) => ({ ...s, targetLang })),
      redeem: (r) => {
        const reward = REWARDS[r]
        if (state.points < reward.cost || state[r]) return false
        update((s) => ({ ...s, points: s.points - reward.cost, [r]: true }))
        return true
      },
      addReadingSeconds: (sec) =>
        update((s) => {
          const d = today()
          const base = s.readingDate === d ? s.readingSecondsToday : 0
          const total = base + sec
          let { readingStreak, readingLastGoalDate } = s
          if (total >= 600 && readingLastGoalDate !== d) {
            readingStreak = readingLastGoalDate === yesterday() ? readingStreak + 1 : 1
            readingLastGoalDate = d
          }
          return { ...s, readingDate: d, readingSecondsToday: total, readingStreak, readingLastGoalDate }
        }),
      recordQuiz: (score) => {
        markActive()
        update((s) => ({ ...s, quizScores: [...s.quizScores, { date: today(), score }].slice(-14), points: s.points + score * 10 }))
      },
      toggleDownload: (id) =>
        update((s) => ({
          ...s,
          downloaded: s.downloaded.includes(id) ? s.downloaded.filter((x) => x !== id) : [...s.downloaded, id],
        })),
    }),
    [state, hydrated, update, markActive],
  )

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}

function withAutoBadges(s: State): State {
  const add: BadgeId[] = []
  const has = (b: BadgeId) => s.badges.includes(b)
  if (s.wordsLearned.length >= 1 && !has('first-word')) add.push('first-word')
  if (s.wordsLearned.length >= 10 && !has('word-10')) add.push('word-10')
  if (s.wordsLearned.length >= 50 && !has('word-50')) add.push('word-50')
  if (s.streak >= 3 && !has('streak-3')) add.push('streak-3')
  if (s.tracingStars >= 5 && !has('tracer')) add.push('tracer')
  if (s.quizScores.some((q) => q.score >= 8) && !has('quiz-master')) add.push('quiz-master')
  if (s.readingLastGoalDate && !has('bookworm')) add.push('bookworm')
  return add.length ? { ...s, badges: [...s.badges, ...add] } : s
}

export function useApp() {
  const ctx = useContext(AppCtx)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
