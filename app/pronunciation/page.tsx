'use client'

import { useMemo, useState } from 'react'
import { Mic, MicOff } from 'lucide-react'
import { WORDS } from '@/lib/data/vocabulary'
import { bcpFor, getRecognition, similarity, speak } from '@/lib/speech'
import { useApp } from '@/lib/store'
import { LotusButton, NehaSays, PageTitle, RoyalCard, SpeakButton } from '@/components/lotus/ui'

const clean = (s: string) => s.split(' (')[0]

export default function PronunciationPage() {
  const app = useApp()
  const target = app.targetLang
  const list = useMemo(() => WORDS.filter((w) => w.level === app.level).slice(0, 40), [app.level])
  const [i, setI] = useState(0)
  const [listening, setListening] = useState(false)
  const [heard, setHeard] = useState('')
  const [result, setResult] = useState<'ok' | 'retry' | null>(null)
  const [error, setError] = useState('')
  const w = list[i % list.length]
  const phrase = clean(w[target])

  const listen = () => {
    const Rec = getRecognition()
    if (!Rec) {
      setError('Ei browser e mic support nei. Chrome ba Edge try koro.')
      return
    }
    setError('')
    setHeard('')
    setResult(null)
    const rec = new Rec()
    rec.lang = bcpFor(target)
    rec.interimResults = false
    rec.maxAlternatives = 3
    rec.onresult = (e) => {
      const said = e.results[0][0].transcript
      setHeard(said)
      const ok = similarity(said, phrase) >= 0.6
      setResult(ok ? 'ok' : 'retry')
      if (ok) {
        app.addPoints(10)
        app.addStar()
        app.awardBadge('speaker')
        speak('Khub bhalo!', 'bn')
      }
    }
    rec.onerror = (e) => setError(e.error === 'not-allowed' ? 'Mic permission dao please 🎤' : 'Shunte pelam na, abar bolo.')
    rec.onend = () => setListening(false)
    setListening(true)
    rec.start()
  }

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Pronunciation Check" subtitle="1. Shuno  2. Mic tipe bolo  3. Neha bolbe!" emoji="🎤" />
      <RoyalCard className="flex flex-col items-center gap-3 text-center">
        <span className="text-6xl" aria-hidden>{w.emoji}</span>
        <p className="font-serif text-4xl text-primary">{phrase}</p>
        <p className="text-sm text-muted-foreground">{w.bn} · {w.en}</p>
        <SpeakButton text={phrase} lang={target} label="Native audio" />
        <button
          onClick={listen}
          disabled={listening}
          aria-label={listening ? 'Listening' : 'Tap and speak'}
          className="mt-2 flex size-24 items-center justify-center rounded-full border-4 border-primary bg-primary text-primary-foreground shadow-[0_4px_0_#7f1515] disabled:animate-pulse"
        >
          {listening ? <MicOff className="size-10" aria-hidden /> : <Mic className="size-10" aria-hidden />}
        </button>
        <p className="text-sm font-semibold">{listening ? 'Shunchi… bolo!' : 'Tap kore bolo'}</p>
        {heard && <p className="text-sm">Tumi bolle: “{heard}”</p>}
        {error && <p role="alert" className="text-sm font-semibold text-primary">{error}</p>}
      </RoyalCard>
      {result === 'ok' && <NehaSays><span className="text-xl font-bold text-primary">Khub Valo! 🎉</span> +10 points, +1 ⭐</NehaSays>}
      {result === 'retry' && <NehaSays><span className="text-xl font-bold">Abar try koro! 💪</span> Age audio ta shuno, tarpor dhire dhire bolo.</NehaSays>}
      <LotusButton
        tone="red"
        onClick={() => {
          setI(i + 1)
          setResult(null)
          setHeard('')
        }}
      >
        Next word →
      </LotusButton>
    </div>
  )
}
