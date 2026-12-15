'use client'

import { useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { WORDS } from '@/lib/data/vocabulary'
import { useApp } from '@/lib/store'
import { LANGS } from '@/lib/speech'
import { LotusButton, PageTitle, SpeakButton } from '@/components/lotus/ui'
import { cn } from '@/lib/utils'

const clean = (s: string) => s.split(' (')[0]

export default function FlashcardsPage() {
  const app = useApp()
  const deck = useMemo(() => [...WORDS.filter((w) => w.level === app.level)].sort(() => Math.random() - 0.5), [app.level])
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const startX = useRef<number | null>(null)
  const [dx, setDx] = useState(0)
  const w = deck[((i % deck.length) + deck.length) % deck.length]
  const target = app.targetLang
  const tName = LANGS.find((l) => l.code === target)!

  const go = (d: number) => {
    if (d > 0) app.learnWord(w.id)
    setFlipped(false)
    setDx(0)
    setI((x) => x + d)
  }

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Flashcards" subtitle="Tap to flip · swipe left for next word (endless deck)" emoji="🃏" />
      <p className="text-center text-sm font-semibold text-muted-foreground">
        Card {i + 1} · {app.wordsLearned.length} words learned
      </p>
      <div className="mx-auto w-full max-w-sm [perspective:1000px]">
        <button
          type="button"
          onClick={() => Math.abs(dx) < 5 && setFlipped((f) => !f)}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerMove={(e) => startX.current !== null && setDx(e.clientX - startX.current)}
          onPointerUp={() => {
            if (dx < -60) go(1)
            else if (dx > 60) go(-1)
            else setDx(0)
            startX.current = null
          }}
          aria-label={flipped ? `Back: ${w[target]}. Tap to flip.` : 'Front: picture. Tap to flip.'}
          className="relative block aspect-[3/4] w-full touch-pan-y select-none transition-transform duration-500 [transform-style:preserve-3d]"
          style={{ transform: `translateX(${dx}px) rotate(${dx / 20}deg) rotateY(${flipped ? 180 : 0}deg)` }}
        >
          <div className="royal-card absolute inset-0 flex flex-col items-center justify-center gap-4 [backface-visibility:hidden]">
            <span className="text-9xl" aria-hidden>{w.emoji}</span>
            <span className="text-sm font-semibold text-muted-foreground">Bolo to, eta ki? 🤔</span>
          </div>
          <div className="royal-card absolute inset-0 flex flex-col items-center justify-center gap-2 bg-secondary p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span className="text-5xl" aria-hidden>{w.emoji}</span>
            <span className="font-serif text-4xl text-primary">{w[target]}</span>
            <span className="text-sm text-muted-foreground">{tName.flag} {tName.name}</span>
            <span className="text-lg">{w.bn} · {w.en} · {w.hi}</span>
          </div>
        </button>
      </div>
      <div className="flex items-center justify-center gap-3">
        <LotusButton onClick={() => go(-1)} aria-label="Previous card">
          <ChevronLeft className="size-5" aria-hidden />
        </LotusButton>
        <SpeakButton text={clean(w[target])} lang={target} label="Audio" className={cn('px-4 py-2.5')} />
        <LotusButton tone="red" onClick={() => go(1)} aria-label="Next card">
          <ChevronRight className="size-5" aria-hidden />
        </LotusButton>
      </div>
    </div>
  )
}
