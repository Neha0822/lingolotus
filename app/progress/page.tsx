'use client'

import { BADGES, REWARDS, useApp, type BadgeId, type RewardId } from '@/lib/store'
import { LotusButton, PageTitle, RoyalCard } from '@/components/lotus/ui'
import { cn } from '@/lib/utils'

function lastDays(n: number) {
  return Array.from({ length: n }, (_, i) => new Date(Date.now() - (n - 1 - i) * 86400000).toISOString().slice(0, 10))
}

export default function ProgressPage() {
  const app = useApp()
  const days = lastDays(7)
  const scores = app.quizScores.slice(-7)

  const stats = [
    { label: 'Points', value: app.points, emoji: '🪙' },
    { label: 'Streak', value: `${app.streak}d`, emoji: '🔥' },
    { label: 'Words', value: app.wordsLearned.length, emoji: '📗' },
    { label: 'Stars', value: app.stars, emoji: '⭐' },
  ]

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="My Progress / আমার অগ্রগতি" emoji="📊" back="/" />
      <div className="grid grid-cols-4 gap-2">
        {stats.map((s) => (
          <RoyalCard key={s.label} className="flex flex-col items-center gap-0.5 p-2 text-center">
            <span className="text-2xl" aria-hidden>{s.emoji}</span>
            <span className="text-xl font-bold text-primary">{s.value}</span>
            <span className="text-[11px] font-semibold text-muted-foreground">{s.label}</span>
          </RoyalCard>
        ))}
      </div>

      <RoyalCard className="flex flex-col gap-3">
        <h2 className="font-serif text-lg text-primary">🏆 Quiz Scores</h2>
        {scores.length === 0 ? (
          <p className="text-sm text-muted-foreground">Ekta quiz khelo, graph ekhane dekhabe!</p>
        ) : (
          <div className="flex h-40 items-end gap-2" role="img" aria-label={`Last quiz scores: ${scores.map((s) => s.score).join(', ')} out of 10`}>
            {scores.map((s, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs font-bold">{s.score}</span>
                <div className="w-full rounded-t-lg border-2 border-primary bg-primary" style={{ height: `${Math.max(6, s.score * 12)}px` }} />
                <span className="text-[10px] text-muted-foreground">{s.date.slice(5)}</span>
              </div>
            ))}
          </div>
        )}
      </RoyalCard>

      <RoyalCard className="flex flex-col gap-3">
        <h2 className="font-serif text-lg text-primary">🔥 Streak — last 7 days</h2>
        <div className="flex justify-between gap-1">
          {days.map((d) => {
            const on = app.activeDays.includes(d)
            return (
              <div key={d} className="flex flex-col items-center gap-1">
                <span className={cn('flex size-10 items-center justify-center rounded-full border-2 border-primary text-lg', on ? 'bg-primary' : 'bg-card')} aria-label={`${d}: ${on ? 'active' : 'missed'}`}>
                  {on ? '⭐' : ''}
                </span>
                <span className="text-[10px] text-muted-foreground">{new Date(d).toLocaleDateString('en', { weekday: 'short' })}</span>
              </div>
            )
          })}
        </div>
        <p className="text-sm">📖 Reading streak: <strong>{app.readingStreak}</strong> days</p>
      </RoyalCard>

      <RoyalCard className="flex flex-col gap-3">
        <h2 className="font-serif text-lg text-primary">🏅 Badges ({app.badges.length}/{Object.keys(BADGES).length})</h2>
        <ul className="grid grid-cols-3 gap-2">
          {(Object.keys(BADGES) as BadgeId[]).map((id) => {
            const b = BADGES[id]
            const has = app.badges.includes(id)
            return (
              <li key={id} className={cn('flex flex-col items-center gap-1 rounded-xl border-2 border-primary p-2 text-center', has ? 'bg-secondary' : 'bg-card opacity-50 grayscale')}>
                <span className="text-3xl" aria-hidden>{b.emoji}</span>
                <span className="text-xs font-bold">{b.label}</span>
                <span className="text-[10px] text-muted-foreground">{b.hint}</span>
              </li>
            )
          })}
        </ul>
      </RoyalCard>

      <RoyalCard className="flex flex-col gap-3">
        <h2 className="font-serif text-lg text-primary">🎁 Rewards Shop</h2>
        {(Object.keys(REWARDS) as RewardId[]).map((id) => {
          const r = REWARDS[id]
          const owned = app[id]
          return (
            <div key={id} className="flex items-center gap-3">
              <span className="text-3xl" aria-hidden>{r.emoji}</span>
              <div className="flex-1">
                <p className="font-semibold">{r.label}</p>
                <p className="text-xs text-muted-foreground">{r.cost} points</p>
              </div>
              <LotusButton size="sm" tone={owned ? 'ghost' : 'red'} disabled={owned || app.points < r.cost} onClick={() => app.redeem(id)}>
                {owned ? '✅ Active' : 'Redeem'}
              </LotusButton>
            </div>
          )
        })}
      </RoyalCard>
    </div>
  )
}
