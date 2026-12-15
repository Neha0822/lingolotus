'use client'

import Link from 'next/link'
import { useApp } from '@/lib/store'
import type { UiLang } from '@/lib/i18n'
import { HeartsBar } from '@/components/lotus/ui'

const UI_LANGS: { id: UiLang; label: string }[] = [
  { id: 'bn', label: 'বাং' },
  { id: 'en', label: 'EN' },
  { id: 'hi', label: 'हि' },
]

export function AppHeader() {
  const { points, streak, uiLang, setUiLang } = useApp()
  return (
    <header className="sticky top-0 z-30 border-b-2 border-primary bg-background/95 backdrop-blur">
      <div className="flex items-center justify-between gap-2 px-4 py-2">
        <Link href="/" className="font-serif text-xl text-primary">
          🪷 LingoLotus
        </Link>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex items-center gap-0.5" aria-label={`${streak} day streak`}>
            🔥{streak}
          </span>
          <span className="flex items-center gap-0.5" aria-label={`${points} points`}>
            ⭐{points}
          </span>
          <label className="sr-only" htmlFor="ui-lang">
            App language
          </label>
          <select
            id="ui-lang"
            value={uiLang}
            onChange={(e) => setUiLang(e.target.value as UiLang)}
            className="rounded-full border-2 border-primary bg-secondary px-2 py-1 text-sm font-semibold"
          >
            {UI_LANGS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex justify-center pb-1.5">
        <HeartsBar />
      </div>
    </header>
  )
}
