'use client'

import Link from 'next/link'
import { useState } from 'react'
import { NOVELS, type Novel } from '@/lib/data/novels'
import { useApp } from '@/lib/store'
import { PageTitle, RoyalCard, Tabs } from '@/components/lotus/ui'
import { BookCover } from '@/components/golpo/book-cover'

export default function GolpoGharPage() {
  const app = useApp()
  const [tab, setTab] = useState<Novel['tab']>('bangla')
  const mins = Math.floor((app.readingDate === new Date().toISOString().slice(0, 10) ? app.readingSecondsToday : 0) / 60)
  const pct = Math.min(100, (mins / 10) * 100)

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Golpo Ghar / গল্প ঘর" subtitle="Classic public-domain novel library" emoji="📚" back="/" />
      <RoyalCard className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>📖 Read for 10 mins daily</span>
          <span>🔥 {app.readingStreak} day streak</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-valuenow={mins} aria-valuemin={0} aria-valuemax={10} aria-label="Minutes read today">
          <div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-xs text-muted-foreground">{mins >= 10 ? 'Aajker goal complete! 🎉' : `Aaj ${mins}/10 minute pora hoyeche`}</p>
      </RoyalCard>
      <Tabs
        tabs={[
          { id: 'bangla', label: 'বাংলা' },
          { id: 'hindi', label: 'हिन्दी' },
          { id: 'english', label: 'English' },
        ]}
        value={tab}
        onChange={setTab}
      />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {NOVELS.filter((n) => n.tab === tab).map((n) => (
          <li key={n.id}>
            <Link href={`/golpo-ghar/${n.id}`} className="royal-card flex h-full flex-col gap-2 p-2 transition hover:-translate-y-0.5">
              <BookCover novel={n} />
              <div className="flex flex-col gap-1 px-1 pb-1">
                <span className="w-fit rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                  Famous Historical Novel
                </span>
                <p className="font-serif text-lg leading-tight">{n.title}</p>
                <p className="text-xs text-muted-foreground">{n.author} · {n.year}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
