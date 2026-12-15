'use client'

import Link from 'next/link'
import { Copy, Play } from 'lucide-react'
import { useState } from 'react'
import { useApp, type Level, MAX_HEARTS } from '@/lib/store'
import { LANGS, speak } from '@/lib/speech'
import { dailyLine } from '@/lib/data/lines'
import { ModuleGrid } from '@/components/lotus/module-grid'
import { HeartsBar, LotusButton, NehaSays, RoyalCard, SpeakButton } from '@/components/lotus/ui'
import { cn } from '@/lib/utils'

const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced']

export function HomeDashboard() {
  const app = useApp()
  const { t } = app
  const line = dailyLine()
  const [copied, setCopied] = useState(false)

  const week = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400000)
    const key = d.toISOString().slice(0, 10)
    return { key, label: d.toLocaleDateString('en-US', { weekday: 'narrow' }), done: app.activeDays.includes(key) }
  })

  return (
    <>
      <NehaSays>
        <p className="font-semibold">
          {'Hi! 👋 I\u2019m Neha! Let\u2019s learn the language u want.'}
        </p>
        <p className="text-sm text-muted-foreground">নমস্কার! চলো আজ নতুন কিছু শিখি।</p>
        <button
          type="button"
          onClick={() => speak("Hi! I'm Neha! Let's learn the language you want.", 'en')}
          className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-2 hover:underline"
        >
          <Play className="size-3.5" aria-hidden /> Neha-r kotha shuno
        </button>
      </NehaSays>

      <RoyalCard className="flex flex-col gap-3">
        <label htmlFor="target-lang" className="font-serif text-lg text-primary">
          {t('iWantToLearn')} 🌏
        </label>
        <div className="grid grid-cols-4 gap-2">
          {LANGS.map((l) => (
            <button
              key={l.code}
              id={l.code === 'en' ? 'target-lang' : undefined}
              onClick={() => app.setTargetLang(l.code)}
              aria-pressed={app.targetLang === l.code}
              className={cn(
                'flex flex-col items-center gap-0.5 rounded-xl border-2 border-primary px-1 py-2 text-xs font-semibold transition',
                app.targetLang === l.code ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-secondary',
              )}
            >
              <span className="text-xl" aria-hidden>{l.flag}</span>
              <span>{l.native}</span>
            </button>
          ))}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Your language: Bengali (default). Change the app language from the top-right menu (বাং / EN / हि).
        </p>
      </RoyalCard>

      <div className="grid grid-cols-2 gap-3">
        <RoyalCard className="flex flex-col gap-2">
          <h2 className="font-serif text-base text-primary">🔥 {t('dailyStreak')}</h2>
          <p className="text-2xl font-bold">
            {app.streak} <span className="text-sm font-medium text-muted-foreground">{t('days')}</span>
          </p>
          <ul className="flex justify-between" aria-label="This week">
            {week.map((d) => (
              <li key={d.key} className="flex flex-col items-center text-xs">
                <span className={cn('text-base', !d.done && 'opacity-25 grayscale')} aria-hidden>⭐</span>
                <span className="text-muted-foreground">{d.label}</span>
                <span className="sr-only">{d.done ? 'studied' : 'missed'}</span>
              </li>
            ))}
          </ul>
        </RoyalCard>
        <RoyalCard className="flex flex-col gap-2">
          <h2 className="font-serif text-base text-primary">❤️ {t('hearts')}</h2>
          <HeartsBar className="flex-wrap" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            {app.unlimitedHearts
              ? 'Unlimited hearts reward active!'
              : `${MAX_HEARTS} hearts per day. Wrong answer = -1 heart.`}
          </p>
          <Link href="/progress#rewards" className="text-xs font-semibold text-primary underline">
            🎁 Rewards: unlimited hearts & time
          </Link>
        </RoyalCard>
      </div>

      <RoyalCard className="flex flex-col gap-3">
        <h2 className="font-serif text-lg text-primary">{t('level')}</h2>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={t('level')}>
          {LEVELS.map((l) => (
            <button
              key={l}
              role="radio"
              aria-checked={app.level === l}
              onClick={() => app.setLevel(l)}
              className={cn(
                'rounded-full border-2 border-primary px-2 py-2 text-sm font-semibold',
                app.level === l ? 'bg-primary text-primary-foreground' : 'bg-secondary',
              )}
            >
              {t(l)}
            </button>
          ))}
        </div>
        <Link
          href="/lesson"
          className="flex items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-6 py-3.5 text-lg font-semibold text-primary-foreground shadow-[0_3px_0_#7f1515]"
        >
          📖 {t('todayLesson')} →
        </Link>
      </RoyalCard>

      <section aria-labelledby="daily-line" className="royal-card flex flex-col gap-2 bg-secondary p-4">
        <h2 id="daily-line" className="font-serif text-lg text-primary">
          ✨ {t('dailyLine')}
        </h2>
        <p className="text-xs font-semibold text-muted-foreground">Neha-r pochhonder line aajke:</p>
        <blockquote className="font-serif text-xl leading-relaxed text-pretty">“{line.line}”</blockquote>
        {line.roman && <p className="text-sm italic text-muted-foreground">{line.roman}</p>}
        <p className="text-sm">
          — {line.author}, <em>{line.work}</em>
        </p>
        <p className="text-sm leading-relaxed">💡 {line.meaning}</p>
        <div className="flex flex-wrap gap-2">
          <SpeakButton text={line.line} lang={line.lang} label="Shuno" />
          <LotusButton
            size="sm"
            onClick={async () => {
              await navigator.clipboard?.writeText(`${line.line} — ${line.author}`)
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            }}
          >
            <Copy className="size-4" aria-hidden /> {copied ? 'Copied!' : 'Copy'}
          </LotusButton>
          <Link href="/famous-lines" className="ml-auto self-center text-sm font-semibold text-primary underline">
            More lines →
          </Link>
        </div>
      </section>

      <ModuleGrid />
    </>
  )
}
