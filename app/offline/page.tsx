'use client'

import { CheckCircle2, Download, Trash2 } from 'lucide-react'
import { useApp } from '@/lib/store'
import { PageTitle, RoyalCard } from '@/components/lotus/ui'

const PACKS = [
  { id: 'alphabet-bn', title: 'Bangla Bornomala', size: '2.1 MB', emoji: '🔤' },
  { id: 'alphabet-hi', title: 'Hindi Varnamala', size: '1.9 MB', emoji: '🕉️' },
  { id: 'vocab-numbers', title: 'Numbers / সংখ্যা', size: '0.8 MB', emoji: '🔢' },
  { id: 'vocab-food', title: 'Food / খাবার', size: '1.2 MB', emoji: '🍛' },
  { id: 'vocab-family', title: 'Family / পরিবার', size: '0.9 MB', emoji: '👨‍👩‍👧' },
  { id: 'phrases-bazar', title: 'Bazar phrases', size: '0.6 MB', emoji: '🛒' },
  { id: 'novel-gora', title: 'Gora — sample chapter', size: '1.4 MB', emoji: '📚' },
  { id: 'golpo', title: '3 Bangla Golpo', size: '1.1 MB', emoji: '🐦' },
]

export default function OfflinePage() {
  const app = useApp()
  const downloaded = PACKS.filter((p) => app.downloaded.includes(p.id))
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Offline Mode" subtitle="Offline e porar jonno Download (demo)" emoji="📥" />
      <RoyalCard className="flex flex-col gap-2">
        <h2 className="font-serif text-lg text-primary">✅ Downloaded ({downloaded.length})</h2>
        {downloaded.length === 0 && <p className="text-sm text-muted-foreground">Kichu download kora nei.</p>}
        <ul className="flex flex-wrap gap-2">
          {downloaded.map((p) => (
            <li key={p.id} className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold">{p.emoji} {p.title}</li>
          ))}
        </ul>
      </RoyalCard>
      <ul className="flex flex-col gap-2">
        {PACKS.map((p) => {
          const has = app.downloaded.includes(p.id)
          return (
            <li key={p.id} className="royal-card flex items-center gap-3 p-3">
              <span className="text-3xl" aria-hidden>{p.emoji}</span>
              <div className="flex-1">
                <p className="font-semibold">{p.title}</p>
                <p className="text-xs text-muted-foreground">{p.size}</p>
              </div>
              <button
                onClick={() => app.toggleDownload(p.id)}
                className="inline-flex items-center gap-1 rounded-full border-2 border-primary bg-secondary px-3 py-1.5 text-sm font-semibold"
              >
                {has ? <><CheckCircle2 className="size-4 text-primary" aria-hidden /> Saved <Trash2 className="size-3.5" aria-label="remove" /></> : <><Download className="size-4" aria-hidden /> Download</>}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
