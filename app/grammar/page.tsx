import { GRAMMAR_LESSONS } from '@/lib/data/lessons'
import { PageTitle, RoyalCard, SpeakButton } from '@/components/lotus/ui'
import { SentenceBuilder } from '@/components/learn/sentence-builder'

export default function GrammarPage() {
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Grammar & Sentence" subtitle="Kaal, Bachan, and easy sentence making" emoji="🧩" />
      <SentenceBuilder />
      {GRAMMAR_LESSONS.map((g) => (
        <RoyalCard key={g.id} className="flex flex-col gap-3">
          <h2 className="font-serif text-xl text-primary">
            <span aria-hidden>{g.emoji}</span> {g.title}
          </h2>
          <p className="leading-relaxed text-muted-foreground">{g.intro}</p>
          <ul className="flex flex-col gap-2">
            {g.rows.map((r, i) => (
              <li key={i} className="rounded-xl border border-primary/40 bg-background p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">{r.label}</p>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-serif text-lg">{r.bn}</p>
                  <SpeakButton text={r.bn} lang="bn" />
                </div>
                <p className="text-sm italic text-muted-foreground">{r.bnR}</p>
                <p className="text-sm">🇬🇧 {r.en} · 🇮🇳 {r.hi}</p>
              </li>
            ))}
          </ul>
        </RoyalCard>
      ))}
    </div>
  )
}
