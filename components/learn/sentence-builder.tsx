'use client'

import { useMemo, useState } from 'react'
import { SENTENCE_EXERCISES } from '@/lib/data/lessons'
import { useApp } from '@/lib/store'
import { speak } from '@/lib/speech'
import { Feedback, LotusButton, OutOfHearts, RoyalCard } from '@/components/lotus/ui'

type Tile = { id: string; word: string }

function shuffle<T>(a: T[]) {
  return [...a].sort(() => Math.random() - 0.5)
}

export function SentenceBuilder() {
  const app = useApp()
  const [idx, setIdx] = useState(0)
  const ex = SENTENCE_EXERCISES[idx % SENTENCE_EXERCISES.length]
  const initial = useMemo<Tile[]>(
    () => shuffle([...ex.answer, ...ex.extra].map((w, i) => ({ id: `${idx}-${i}`, word: w }))),
    [ex, idx],
  )
  const [bank, setBank] = useState<Tile[]>(initial)
  const [placed, setPlaced] = useState<Tile[]>([])
  const [result, setResult] = useState<boolean | null>(null)
  const [dragId, setDragId] = useState<string | null>(null)

  const reset = (next: number) => {
    const e = SENTENCE_EXERCISES[next % SENTENCE_EXERCISES.length]
    setIdx(next)
    setBank(shuffle([...e.answer, ...e.extra].map((w, i) => ({ id: `${next}-${i}`, word: w }))))
    setPlaced([])
    setResult(null)
  }

  const place = (t: Tile) => {
    setBank((b) => b.filter((x) => x.id !== t.id))
    setPlaced((p) => [...p, t])
    setResult(null)
  }
  const unplace = (t: Tile) => {
    setPlaced((p) => p.filter((x) => x.id !== t.id))
    setBank((b) => [...b, t])
    setResult(null)
  }

  const check = () => {
    const ok = placed.map((t) => t.word).join(' ') === ex.answer.join(' ')
    setResult(ok)
    if (ok) {
      app.addPoints(10)
      speak(ex.answer.join(' '), 'en')
    } else app.loseHeart()
  }

  if (!app.unlimitedHearts && app.hearts <= 0) return <OutOfHearts onRefill={app.refillHearts} />

  return (
    <RoyalCard className="flex flex-col gap-3">
      <h2 className="font-serif text-xl text-primary">🧩 Sentence Banao</h2>
      <p className="text-sm text-muted-foreground">Drag or tap the words to translate into English:</p>
      <p className="rounded-xl bg-secondary px-3 py-2 font-serif text-xl">“{ex.prompt}”</p>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => {
          const t = bank.find((x) => x.id === dragId)
          if (t) place(t)
        }}
        className="flex min-h-14 flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-primary bg-background p-2"
        aria-label="Your sentence"
      >
        {placed.length === 0 && <span className="text-sm text-muted-foreground">Ekhane shobdo rakho…</span>}
        {placed.map((t) => (
          <button
            key={t.id}
            onClick={() => unplace(t)}
            className="rounded-lg border-2 border-primary bg-primary px-3 py-1.5 font-semibold text-primary-foreground"
          >
            {t.word}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2" aria-label="Word bank">
        {bank.map((t) => (
          <button
            key={t.id}
            draggable
            onDragStart={() => setDragId(t.id)}
            onClick={() => place(t)}
            className="cursor-grab rounded-lg border-2 border-primary bg-card px-3 py-1.5 font-semibold active:cursor-grabbing"
          >
            {t.word}
          </button>
        ))}
      </div>

      <Feedback ok={!!result} show={result !== null} />
      <div className="flex gap-2">
        {result ? (
          <LotusButton tone="red" onClick={() => reset(idx + 1)} className="flex-1">
            Next →
          </LotusButton>
        ) : (
          <LotusButton tone="red" onClick={check} disabled={!placed.length} className="flex-1">
            Check
          </LotusButton>
        )}
        <LotusButton onClick={() => reset(idx)}>Reset</LotusButton>
      </div>
    </RoyalCard>
  )
}
