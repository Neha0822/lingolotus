'use client'

import Link from 'next/link'
import { MODULE_GROUPS } from '@/lib/data/modules'
import { useApp } from '@/lib/store'

export function ModuleGrid() {
  const { t } = useApp()
  return (
    <>
      {MODULE_GROUPS.map((g) => (
        <section key={g.key} className="flex flex-col gap-2">
          <h2 className="font-serif text-xl text-primary">{t(g.key)}</h2>
          <div className="grid grid-cols-2 gap-3">
            {g.items.map((m) => (
              <Link key={m.href} href={m.href} className="royal-card flex flex-col gap-1 p-3 transition hover:-translate-y-0.5">
                <span className="text-3xl" aria-hidden>{m.emoji}</span>
                <span className="font-semibold leading-tight">{m.title}</span>
                <span className="text-xs leading-snug text-muted-foreground">{m.sub}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
