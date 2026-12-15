'use client'

import { useMemo, useState } from 'react'
import { WORDS } from '@/lib/data/vocabulary'
import { useApp } from '@/lib/store'
import { speak } from '@/lib/speech'
import { HeartsBar, LotusButton, OutOfHearts, PageTitle, RoyalCard } from '@/components/lotus/ui'
import { cn } from '@/lib/utils'

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)
const clean = (s: string) => s.split(' (')[0]

export default function MatchingPage() {
  const app = useApp()
  const [round, setRound] = useState(0)
  const set = useMemo(() => shuffle(WORDS.filter((w) => w.level === app.level)).slice(0, 5), [app.level, round])
  const words = useMemo(() => shuffle(set), [set])
  const [pic, setPic] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [wrong, setWrong] = useState<string | null>(null)

  const target = app.targetLang

  const pickWord = (id: string) => {
    if (!pic || matched.includes(id)) return
    if (id === pic) {
      setMatched((m) => [...m, id])
      app.learnWord(id)
      const w = set.find((x) => x.id === id)!
      speak(clean(w[target]), target)
      if (matched.length + 1 === set.length) app.addPoints(20)
    } else {
      setWrong(id)
      app.loseHeart()
      setTimeout(() => setWrong(null), 600)
    }
    setPic(null)
  }

  const next = () => {
    setRound((r) => r + 1)
    setMatched([])
    setPic(null)
  }

  if (!app.unlimitedHearts && app.hearts <= 0) return <OutOfHearts onRefill={app.refillHearts} />
  const done = matched.length === set.length

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Chobi r sathe sobdo milao" subtitle="Tap a picture, then tap its word" emoji="🧠" />
      <div className="flex justify-end">
        <HeartsBar />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-2" aria-label="Pictures">
          {set.map((w) => (
            <button
              key={w.id}
              onClick={() => setPic(w.id)}
              disabled={matched.includes(w.id)}
              aria-pressed={pic === w.id}
              aria-label={`Picture ${w.en}`}
              className={cn(
                'flex h-16 items-center justify-center rounded-xl border-2 border-primary text-4xl transition',
                matched.includes(w.id) ? 'bg-secondary opacity-40' : pic === w.id ? 'bg-primary ring-4 ring-secondary' : 'bg-card',
              )}
            >
              {w.emoji}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2" aria-label="Words">
          {words.map((w) => (
            <button
              key={w.id}
              onClick={() => pickWord(w.id)}
              disabled={matched.includes(w.id)}
              className={cn(
                'flex h-16 items-center justify-center rounded-xl border-2 border-primary px-2 text-center font-semibold transition',
                matched.includes(w.id) ? 'bg-secondary opacity-40' : 'bg-card hover:bg-secondary',
                wrong === w.id && 'animate-pulse bg-muted',
              )}
            >
              {w[target]}
            </button>
          ))}
        </div>
      </div>
      {done && (
        <RoyalCard className="flex flex-col items-center gap-2 text-center">
          <p className="font-serif text-2xl text-primary">🎉 Khub Valo! +20 ⭐</p>
          <LotusButton tone="red" onClick={next}>Next round →</LotusButton>
        </RoyalCard>
      )}
    </div>
  )
}
