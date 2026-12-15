'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { FAMOUS_LINES, dailyLine, type FamousLine } from '@/lib/data/lines'
import { NehaSays, PageTitle, SpeakButton, Tabs } from '@/components/lotus/ui'
import { cn } from '@/lib/utils'

function LineCard({ l }: { l: FamousLine }) {
  const [copied, setCopied] = useState(false)
  return (
    <li
      className={cn(
        'royal-card flex flex-col gap-3 p-4',
        l.tone === 'red' && 'bg-primary text-primary-foreground',
        l.tone === 'lavender' && 'bg-secondary',
      )}
    >
      <p className="font-serif text-2xl leading-snug text-balance">“{l.line}”</p>
      {l.roman && <p className="text-sm italic opacity-80">{l.roman}</p>}
      <p className="text-sm font-semibold">— {l.author}, <span className="italic">{l.work}</span></p>
      <div className={cn('flex flex-col gap-1 rounded-xl p-3 text-sm', l.tone === 'red' ? 'bg-primary-foreground/15' : 'bg-card')}>
        <p>💡 <strong>Mane:</strong> {l.meaning}</p>
        <p>🕰️ <strong>Kokhon bolbe:</strong> {l.whenToUse}</p>
      </div>
      <div className="flex gap-2">
        <SpeakButton text={l.line} lang={l.lang} label="Shuno" className="text-foreground" />
        <button
          onClick={() => {
            navigator.clipboard?.writeText(`"${l.line}" — ${l.author}`)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
          className="inline-flex items-center gap-1 rounded-full border-2 border-primary bg-card px-3 py-1.5 text-sm font-semibold text-foreground"
        >
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </li>
  )
}

export default function FamousLinesPage() {
  const [tab, setTab] = useState<FamousLine['tab']>('bangla')
  const today = dailyLine()
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Famous Lines" subtitle="Mone rakhar moto line ✨" emoji="✨" back="/" />
      <NehaSays size="sm">Aajker line: “{today.line}” — {today.author}</NehaSays>
      <Tabs
        tabs={[
          { id: 'bangla', label: 'বাংলা' },
          { id: 'hindi', label: 'हिन्दी' },
          { id: 'english', label: 'English' },
        ]}
        value={tab}
        onChange={setTab}
      />
      <ul className="flex flex-col gap-3">
        {FAMOUS_LINES.filter((l) => l.tab === tab).map((l) => <LineCard key={l.id} l={l} />)}
      </ul>
    </div>
  )
}
