'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { LEGENDS } from '@/lib/data/lines'
import { speak, stopSpeaking } from '@/lib/speech'
import { NehaSays, PageTitle, RoyalCard } from '@/components/lotus/ui'

export default function LegendsPage() {
  const [playing, setPlaying] = useState<string | null>(null)
  const play = (key: string, text: string, lang: string) => {
    if (playing === key) {
      stopSpeaking()
      setPlaying(null)
      return
    }
    setPlaying(key)
    speak(text, lang, () => setPlaying(null))
  }
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Learn with Legends" subtitle="Famous words from great personalities — clips read aloud by Neha" emoji="🎬" back="/" />
      <NehaSays size="sm">Bikhyato manushder kotha shune English shekho! Play tipe shuno, tarpor Bangla mane poro. 🌸</NehaSays>
      {LEGENDS.map((p) => (
        <RoyalCard key={p.id} className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-14 items-center justify-center rounded-full border-2 border-primary bg-secondary text-3xl" aria-hidden>{p.emoji}</span>
            <div>
              <h2 className="font-serif text-xl text-primary">{p.name}</h2>
              <p className="text-xs text-muted-foreground">{p.role}</p>
            </div>
          </div>
          <ul className="flex flex-col gap-2">
            {p.clips.map((c, i) => {
              const key = `${p.id}-${i}`
              return (
                <li key={key} className="flex gap-3 rounded-xl border border-primary/40 bg-background p-3">
                  <button
                    onClick={() => play(key, c.text, p.lang)}
                    aria-label={playing === key ? 'Pause clip' : `Play clip: ${c.text}`}
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                  >
                    {playing === key ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
                  </button>
                  <div className="flex flex-col gap-1">
                    <p className="font-serif text-lg leading-snug">“{c.text}”</p>
                    <p className="text-sm">🇮🇳 {c.bn}</p>
                    <p className="text-xs text-muted-foreground">🎞️ {c.source}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </RoyalCard>
      ))}
    </div>
  )
}
