'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import type { Novel } from '@/lib/data/novels'
import { speak, stopSpeaking } from '@/lib/speech'
import { useApp } from '@/lib/store'
import { LotusButton, PageTitle, RoyalCard } from '@/components/lotus/ui'
import { BookCover } from './book-cover'

export function NovelReader({ novel }: { novel: Novel }) {
  const { addReadingSeconds, markActive } = useApp()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    markActive()
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') addReadingSeconds(10)
    }, 10000)
    return () => {
      clearInterval(id)
      stopSpeaking()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggle = () => {
    if (playing) {
      stopSpeaking()
      setPlaying(false)
    } else {
      setPlaying(true)
      speak(novel.sample, novel.sampleLang, () => setPlaying(false))
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title={novel.title} subtitle={`${novel.author} · ${novel.year}`} emoji={novel.emoji} back="/golpo-ghar" />
      <div className="flex gap-4">
        <BookCover novel={novel} className="w-32 shrink-0" />
        <div className="flex flex-col gap-2">
          <span className="w-fit rounded-full bg-secondary px-2 py-0.5 text-xs font-bold text-primary">🏅 Famous Historical Novel</span>
          <p className="text-sm leading-relaxed">{novel.authorIntro}</p>
        </div>
      </div>

      <RoyalCard className="flex flex-col gap-2">
        <h2 className="font-serif text-xl text-primary">📝 Sohoj Bangla te Sarangsho</h2>
        <ol className="flex list-decimal flex-col gap-1 pl-5 font-serif text-lg leading-relaxed">
          {novel.summary.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </RoyalCard>

      <RoyalCard className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-xl text-primary">📖 {novel.sampleTitle}</h2>
          <LotusButton tone="red" size="sm" onClick={toggle} aria-pressed={playing}>
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            {playing ? 'Thamo' : 'Neha porbe'}
          </LotusButton>
        </div>
        <p className="text-xs text-muted-foreground">{novel.sampleNote}</p>
        <p className="whitespace-pre-line font-serif text-lg leading-loose first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-5xl first-letter:text-primary">
          {novel.sample}
        </p>
      </RoyalCard>
      <p className="text-center text-xs text-muted-foreground">⏱️ Pora time count hocche — 10 minute porle streak barbe!</p>
    </div>
  )
}
