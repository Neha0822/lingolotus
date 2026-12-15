'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { CATEGORIES, WORDS, romanOf } from '@/lib/data/vocabulary'
import { LANGS } from '@/lib/speech'
import { useApp, type Level } from '@/lib/store'
import { PageTitle, SpeakButton, Tabs } from '@/components/lotus/ui'
import { cn } from '@/lib/utils'

export default function VocabularyPage() {
  const app = useApp()
  const [level, setLevel] = useState<Level>(app.level)
  const cats = CATEGORIES.filter((c) => c.level === level)
  const [cat, setCat] = useState<string>(cats[0].id)
  const activeCat = cats.some((c) => c.id === cat) ? cat : cats[0].id
  const words = WORDS.filter((w) => w.category === activeCat)
  const target = LANGS.find((l) => l.code === app.targetLang)!
  const showTarget = !['bn', 'hi', 'en'].includes(app.targetLang)

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Vocabulary / শব্দভাণ্ডার" subtitle={`${WORDS.length}+ words in 8 languages · tap 🔊 to hear`} emoji="📗" />
      <Tabs
        tabs={[
          { id: 'beginner', label: app.t('beginner') },
          { id: 'intermediate', label: app.t('intermediate') },
          { id: 'advanced', label: app.t('advanced') },
        ]}
        value={level}
        onChange={(l) => setLevel(l)}
      />
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {cats.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            aria-pressed={activeCat === c.id}
            className={cn(
              'shrink-0 rounded-full border-2 border-primary px-3 py-1.5 text-sm font-semibold',
              activeCat === c.id ? 'bg-primary text-primary-foreground' : 'bg-secondary',
            )}
          >
            <span aria-hidden>{c.emoji}</span> {c.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {words.map((w) => {
          const learned = app.wordsLearned.includes(w.id)
          return (
            <li key={w.id} className="royal-card flex gap-3 p-3">
              <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-secondary text-5xl" aria-hidden>
                {w.emoji}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-serif text-2xl leading-none text-primary">{w.bn}</p>
                  <SpeakButton text={w.bn} lang="bn" />
                </div>
                <p className="text-xs italic text-muted-foreground">{w.bnR}</p>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span>🇮🇳 {w.hi} <span className="text-muted-foreground">({w.hiR})</span></span>
                  <SpeakButton text={w.hi} lang="hi" className="px-2 py-1" />
                </div>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span>🇬🇧 {w.en}</span>
                  <SpeakButton text={w.en} lang="en" className="px-2 py-1" />
                </div>
                {showTarget && (
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span>{target.flag} {w[app.targetLang]} {romanOf(w, app.targetLang)}</span>
                    <SpeakButton text={w[app.targetLang].split(' (')[0]} lang={app.targetLang} className="px-2 py-1" />
                  </div>
                )}
                <button
                  onClick={() => app.learnWord(w.id)}
                  disabled={learned}
                  className={cn(
                    'mt-1 inline-flex items-center justify-center gap-1 self-start rounded-full border-2 border-primary px-3 py-1 text-xs font-semibold',
                    learned ? 'bg-primary text-primary-foreground' : 'bg-secondary',
                  )}
                >
                  {learned ? <><Check className="size-3.5" aria-hidden /> Shikhechi</> : '+ Mark learned (+5⭐)'}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
