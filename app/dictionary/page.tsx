'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { WORDS } from '@/lib/data/vocabulary'
import { LANGS, normalize } from '@/lib/speech'
import { PageTitle, RoyalCard, SpeakButton } from '@/components/lotus/ui'

const clean = (s: string) => s.split(' (')[0]

export default function DictionaryPage() {
  const [q, setQ] = useState('')
  const dq = useDeferredValue(q)
  const results = useMemo(() => {
    const n = normalize(dq)
    if (!n) return WORDS.slice(0, 30)
    return WORDS.filter((w) => [w.en, w.bn, w.bnR, w.hi, w.hiR, w.ko, w.ja, w.es, w.fr, w.zh].some((f) => normalize(f).includes(n)))
  }, [dq])

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Dictionary / অভিধান" subtitle={`Search ${WORDS.length}+ words in any of 8 languages`} emoji="📖" back="/" />
      <label className="flex items-center gap-2 rounded-full border-2 border-primary bg-card px-4 py-2.5">
        <Search className="size-5 text-primary" aria-hidden />
        <span className="sr-only">Search the dictionary</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type: apple, আম, पानी, 고양이…"
          className="flex-1 bg-transparent outline-none"
        />
      </label>
      <p className="text-sm text-muted-foreground" aria-live="polite">{results.length} results</p>
      <ul className="flex flex-col gap-3">
        {results.map((w) => (
          <RoyalCard key={w.id} className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="text-4xl" aria-hidden>{w.emoji}</span>
              <div>
                <p className="font-serif text-2xl text-primary">{w.en}</p>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{w.category} · {w.level}</p>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
              {LANGS.map((l) => (
                <div key={l.code} className="flex items-center justify-between gap-1 rounded-lg bg-secondary/60 px-2 py-1">
                  <dt className="sr-only">{l.name}</dt>
                  <dd className="truncate">{l.flag} {w[l.code]}</dd>
                  <SpeakButton text={clean(w[l.code])} lang={l.code} className="shrink-0 border-0 bg-transparent p-1 shadow-none" />
                </div>
              ))}
            </dl>
          </RoyalCard>
        ))}
      </ul>
    </div>
  )
}
