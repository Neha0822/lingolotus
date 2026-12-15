'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { WORDS, type Word } from '@/lib/data/vocabulary'
import { LANGS, speak, type LangCode } from '@/lib/speech'
import { useApp } from '@/lib/store'
import { Feedback, HeartsBar, LotusButton, NehaSays, OutOfHearts, RoyalCard, SpeakButton } from '@/components/lotus/ui'
import { cn } from '@/lib/utils'

const SECONDS = 15

function shuffle<T>(a: T[]) {
  return [...a].sort(() => Math.random() - 0.5)
}

const clean = (s: string) => s.split(' (')[0]

function buildQuestions(level: string, count: number) {
  const pool = WORDS.filter((w) => w.level === level)
  const picks = shuffle(pool).slice(0, count)
  return picks.map((answer) => ({
    answer,
    options: shuffle([answer, ...shuffle(pool.filter((w) => w.id !== answer.id)).slice(0, 3)]),
  }))
}

export function QuizRunner({ count, timed, title }: { count: number; timed: boolean; title: string }) {
  const app = useApp()
  const [seed, setSeed] = useState(0)
  const questions = useMemo(() => buildQuestions(app.level, count), [app.level, count, seed])
  const [i, setI] = useState(0)
  const [chosen, setChosen] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(SECONDS)
  const [done, setDone] = useState(false)
  const useTimer = timed && !app.unlimitedTime

  const target: LangCode = app.targetLang
  const promptLang: LangCode = target === 'bn' ? 'en' : 'bn'
  const q = questions[i]

  useEffect(() => {
    if (!useTimer || chosen || done) return
    if (time <= 0) {
      setChosen('__timeout')
      app.loseHeart()
      return
    }
    const id = setTimeout(() => setTime((t) => t - 1), 1000)
    return () => clearTimeout(id)
  }, [time, useTimer, chosen, done, app])

  const choose = (w: Word) => {
    if (chosen) return
    setChosen(w.id)
    if (w.id === q.answer.id) {
      setScore((s) => s + 1)
      speak(clean(w[target]), target)
    } else app.loseHeart()
  }

  const next = () => {
    if (i + 1 >= questions.length) {
      setDone(true)
      app.recordQuiz(score)
      app.learnWord(q.answer.id)
      return
    }
    app.learnWord(q.answer.id)
    setI(i + 1)
    setChosen(null)
    setTime(SECONDS)
  }

  const restart = () => {
    setSeed((s) => s + 1)
    setI(0)
    setChosen(null)
    setScore(0)
    setTime(SECONDS)
    setDone(false)
  }

  if (done)
    return (
      <RoyalCard className="flex flex-col items-center gap-3 text-center">
        <span className="text-6xl" aria-hidden>{score >= count * 0.8 ? '🏆' : score >= count / 2 ? '🌟' : '🌱'}</span>
        <h2 className="font-serif text-2xl text-primary">
          {score} / {count}
        </h2>
        <p className="text-lg font-semibold">{score >= count * 0.8 ? 'Khub Valo! Darun!' : 'Bhalo hoyeche! Aro practice koro.'}</p>
        <p className="text-sm text-muted-foreground">+{score * 10} points earned</p>
        <div className="flex gap-2">
          <LotusButton tone="red" onClick={restart}>Abar khelo</LotusButton>
          <Link href="/progress" className="inline-flex items-center rounded-full border-2 border-primary bg-secondary px-5 py-2.5 font-semibold">
            My Progress
          </Link>
        </div>
      </RoyalCard>
    )

  if (!app.unlimitedHearts && app.hearts <= 0) return <OutOfHearts onRefill={app.refillHearts} />
  if (!q) return null

  const targetName = LANGS.find((l) => l.code === target)!.name
  const correct = chosen === q.answer.id

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold">
          {title} · {i + 1}/{questions.length}
        </span>
        <HeartsBar />
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary" aria-hidden>
        <div className="h-full bg-primary transition-all" style={{ width: `${(i / questions.length) * 100}%` }} />
      </div>
      {timed && (
        <p className={cn('text-center text-sm font-semibold', useTimer && time <= 5 ? 'text-primary' : 'text-muted-foreground')} role="timer">
          {useTimer ? `⏱️ ${time}s` : '⏳ Unlimited time reward active'}
        </p>
      )}

      <RoyalCard className="flex flex-col items-center gap-2 text-center">
        <span className="text-6xl" aria-hidden>{q.answer.emoji}</span>
        <p className="font-serif text-3xl text-primary">{clean(q.answer[promptLang])}</p>
        <SpeakButton text={clean(q.answer[promptLang])} lang={promptLang} label="Shuno" />
        <p className="text-sm text-muted-foreground">{targetName} e ki hobe?</p>
      </RoyalCard>

      <div className="grid grid-cols-2 gap-3">
        {q.options.map((o) => {
          const isAns = o.id === q.answer.id
          return (
            <button
              key={o.id}
              onClick={() => choose(o)}
              disabled={!!chosen}
              className={cn(
                'rounded-xl border-2 border-primary px-3 py-4 text-lg font-semibold transition',
                !chosen && 'bg-card hover:bg-secondary',
                chosen && isAns && 'bg-primary text-primary-foreground',
                chosen && chosen === o.id && !isAns && 'bg-muted line-through opacity-70',
                chosen && chosen !== o.id && !isAns && 'bg-card opacity-60',
              )}
            >
              {o[target]}
            </button>
          )
        })}
      </div>

      {chosen && (
        <>
          <Feedback ok={correct} show />
          {!correct && (
            <NehaSays size="sm">
              {chosen === '__timeout' ? 'Somoy shesh! ' : ''}Thik uttor: <strong>{q.answer[target]}</strong>
            </NehaSays>
          )}
          <LotusButton tone="red" size="lg" onClick={next}>
            {i + 1 >= questions.length ? 'Result dekho' : 'Next →'}
          </LotusButton>
        </>
      )}
    </div>
  )
}
