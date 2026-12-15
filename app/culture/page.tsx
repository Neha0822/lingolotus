'use client'

import { useState } from 'react'
import { GOLPO, LOKOGAAN } from '@/lib/data/novels'
import { PROBAD } from '@/lib/data/lessons'
import { PageTitle, RoyalCard, SpeakButton, Tabs } from '@/components/lotus/ui'

export default function CulturePage() {
  const [tab, setTab] = useState<'golpo' | 'gaan' | 'probad'>('golpo')
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Golpo, Gaan & Probad" subtitle="Bangla stories, folk songs and proverbs" emoji="🪕" />
      <Tabs
        tabs={[
          { id: 'golpo', label: '📖 Golpo' },
          { id: 'gaan', label: '🎶 Lokogaan' },
          { id: 'probad', label: '📜 Probad' },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'golpo' &&
        GOLPO.map((g) => (
          <RoyalCard key={g.id} className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-xl text-primary"><span aria-hidden>{g.emoji}</span> {g.title}</h2>
              <SpeakButton text={g.text} lang="bn" label="Neha porbe" />
            </div>
            <p className="text-xs text-muted-foreground">{g.source}</p>
            <p className="font-serif text-lg leading-relaxed">{g.text}</p>
            <p className="rounded-xl bg-secondary px-3 py-2 text-sm">💡 Shikkha: {g.moral}</p>
          </RoyalCard>
        ))}
      {tab === 'gaan' &&
        LOKOGAAN.map((g) => (
          <RoyalCard key={g.id} className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-xl text-primary">🎶 {g.title}</h2>
              <SpeakButton text={g.lyrics} lang="bn" label="Shuno" />
            </div>
            <p className="text-xs text-muted-foreground">{g.by}</p>
            <p className="whitespace-pre-line text-center font-serif text-xl leading-loose">{g.lyrics}</p>
            <p className="rounded-xl bg-secondary px-3 py-2 text-sm">💡 {g.meaning}</p>
          </RoyalCard>
        ))}
      {tab === 'probad' &&
        PROBAD.map((p) => (
          <RoyalCard key={p.bn} className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <p className="font-serif text-xl text-primary">{p.bn}</p>
              <SpeakButton text={p.bn} lang="bn" />
            </div>
            <p className="text-sm italic text-muted-foreground">{p.bnR}</p>
            <p className="text-sm">🇬🇧 {p.en}</p>
          </RoyalCard>
        ))}
    </div>
  )
}
