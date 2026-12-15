'use client'

import { useState } from 'react'
import { SCRIPTS, type ScriptId, type Letter } from '@/lib/data/alphabet'
import { PageTitle, RoyalCard, SpeakButton, Tabs } from '@/components/lotus/ui'
import { TracingPad } from '@/components/learn/tracing-pad'
import { speak } from '@/lib/speech'
import { cn } from '@/lib/utils'

export default function AlphabetPage() {
  const [script, setScript] = useState<ScriptId>('bn')
  const data = SCRIPTS[script]
  const [selected, setSelected] = useState<Letter>(data.consonants[0])

  const pick = (l: Letter) => {
    setSelected(l)
    speak(l.char, data.lang)
  }

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Alphabet & Script" subtitle="Tap a letter to hear it, then trace it to earn a star" emoji="🔤" />
      <Tabs
        tabs={[
          { id: 'bn', label: 'বাংলা' },
          { id: 'hi', label: 'हिन्दी' },
          { id: 'en', label: 'English' },
        ]}
        value={script}
        onChange={(v) => {
          setScript(v)
          setSelected(SCRIPTS[v].consonants[0])
        }}
      />

      <RoyalCard className="flex flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-4">
          <span className="font-serif text-7xl leading-none text-primary">{selected.char}</span>
          <div className="flex flex-col items-start gap-1 text-left">
            <span className="text-lg font-semibold">“{selected.roman}”</span>
            <span className="text-base">
              <span aria-hidden>{selected.emoji}</span> {selected.example}
            </span>
            <div className="flex gap-2">
              <SpeakButton text={selected.char} lang={data.lang} label="Letter" />
              <SpeakButton text={selected.example} lang={data.lang} label="Word" />
            </div>
          </div>
        </div>
        <TracingPad letter={selected.char} />
      </RoyalCard>

      {[
        { title: script === 'en' ? 'Vowels' : 'Swarabarna / Vowels', list: data.vowels },
        { title: script === 'en' ? 'Consonants' : 'Byanjanbarna / Consonants', list: data.consonants },
      ].map((group) => (
        <section key={group.title} className="flex flex-col gap-2">
          <h2 className="font-serif text-lg text-primary">{group.title}</h2>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
            {group.list.map((l) => (
              <button
                key={l.char + l.roman}
                onClick={() => pick(l)}
                aria-pressed={selected.char === l.char}
                aria-label={`${l.char}, ${l.roman}, as in ${l.example}`}
                className={cn(
                  'flex aspect-square flex-col items-center justify-center rounded-xl border-2 border-primary font-serif text-2xl transition',
                  selected.char === l.char ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-secondary',
                )}
              >
                {l.char}
                <span className="font-sans text-[10px] font-semibold opacity-80">{l.roman}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
