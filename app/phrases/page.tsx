'use client'

import { useState } from 'react'
import { IDIOMS, PHRASES, PROBAD } from '@/lib/data/lessons'
import { PageTitle, RoyalCard, SpeakButton, Tabs } from '@/components/lotus/ui'

type Tab = keyof typeof PHRASES | 'idioms' | 'probad'

export default function PhrasesPage() {
  const [tab, setTab] = useState<Tab>('bazar')
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Phrases & Idioms" subtitle="Ready phrases for real life + English idioms + Bangla probad" emoji="💬" />
      <Tabs
        tabs={[
          ...Object.entries(PHRASES).map(([id, p]) => ({ id: id as Tab, label: `${p.emoji} ${p.label.split(' /')[0]}` })),
          { id: 'idioms', label: '🇬🇧 Idioms' },
          { id: 'probad', label: '📜 Probad' },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab in PHRASES && (
        <ul className="flex flex-col gap-3">
          {PHRASES[tab as keyof typeof PHRASES].items.map((p) => (
            <RoyalCard key={p.bnR} className="flex items-start gap-3">
              <span className="text-3xl" aria-hidden>{p.emoji}</span>
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-serif text-xl text-primary">{p.bn}</p>
                  <SpeakButton text={p.bn} lang="bn" />
                </div>
                <p className="text-sm italic text-muted-foreground">{p.bnR}</p>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span>🇬🇧 {p.en}</span>
                  <SpeakButton text={p.en} lang="en" className="px-2 py-1" />
                </div>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span>🇮🇳 {p.hi}</span>
                  <SpeakButton text={p.hi} lang="hi" className="px-2 py-1" />
                </div>
              </div>
            </RoyalCard>
          ))}
        </ul>
      )}

      {tab === 'idioms' && (
        <ul className="flex flex-col gap-3">
          {IDIOMS.map((i) => (
            <RoyalCard key={i.en} className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-serif text-xl text-primary">{i.en}</p>
                <SpeakButton text={i.en} lang="en" />
              </div>
              <p className="text-sm">💡 Mane: {i.meaning}</p>
              <p className="text-sm italic text-muted-foreground">“{i.example}”</p>
            </RoyalCard>
          ))}
        </ul>
      )}

      {tab === 'probad' && (
        <ul className="flex flex-col gap-3">
          {PROBAD.map((p) => (
            <RoyalCard key={p.bn} className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-serif text-xl text-primary">{p.bn}</p>
                <SpeakButton text={p.bn} lang="bn" />
              </div>
              <p className="text-sm italic text-muted-foreground">{p.bnR}</p>
              <p className="text-sm">🇬🇧 {p.en}</p>
            </RoyalCard>
          ))}
        </ul>
      )}
    </div>
  )
}
