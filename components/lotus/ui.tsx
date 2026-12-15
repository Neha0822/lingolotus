'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Heart as HeartIcon, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { speak, type LangCode } from '@/lib/speech'
import { MAX_HEARTS, useApp } from '@/lib/store'

export function RoyalCard({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('royal-card p-4', className)} {...props}>
      {children}
    </div>
  )
}

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'lavender' | 'red' | 'ghost'; size?: 'sm' | 'md' | 'lg' }

export function LotusButton({ tone = 'lavender', size = 'md', className, ...props }: BtnProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary font-semibold transition active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        tone === 'lavender' && 'bg-secondary text-secondary-foreground shadow-[0_3px_0_var(--primary)] hover:brightness-95',
        tone === 'red' && 'bg-primary text-primary-foreground shadow-[0_3px_0_#7f1515] hover:brightness-110',
        tone === 'ghost' && 'border-transparent bg-transparent text-primary hover:bg-secondary/60',
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-5 py-2.5 text-base',
        size === 'lg' && 'px-6 py-3.5 text-lg',
        className,
      )}
      {...props}
    />
  )
}

export function AlponaStrip({ className }: { className?: string }) {
  return <div aria-hidden className={cn('alpona-strip w-full', className)} />
}

export function PageTitle({ title, subtitle, emoji, back = '/learn' }: { title: string; subtitle?: string; emoji?: string; back?: string | null }) {
  return (
    <header className="mb-4 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        {back && (
          <Link
            href={back}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card text-primary"
            aria-label="Go back"
          >
            <ArrowLeft className="size-5" />
          </Link>
        )}
        <div className="min-w-0">
          <h1 className="font-serif text-2xl leading-tight text-primary text-balance">
            {emoji && <span className="mr-2" aria-hidden>{emoji}</span>}
            {title}
          </h1>
          {subtitle && <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{subtitle}</p>}
        </div>
      </div>
      <AlponaStrip />
    </header>
  )
}

export function SpeakButton({ text, lang, label, className }: { text: string; lang: LangCode | string; label?: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        speak(text, lang)
      }}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-1 rounded-full border-2 border-primary bg-secondary px-2.5 py-1.5 text-sm font-semibold text-secondary-foreground hover:brightness-95',
        className,
      )}
      aria-label={label ?? `Play audio: ${text}`}
    >
      <Volume2 className="size-4" aria-hidden />
      {label && <span>{label}</span>}
    </button>
  )
}

export function HeartsBar({ className }: { className?: string }) {
  const { hearts, unlimitedHearts } = useApp()
  if (unlimitedHearts)
    return (
      <div className={cn('flex items-center gap-1 text-sm font-semibold text-primary', className)} aria-label="Unlimited hearts">
        💖 <span>∞</span>
      </div>
    )
  return (
    <div className={cn('flex items-center gap-0.5', className)} role="img" aria-label={`${hearts} of ${MAX_HEARTS} hearts left`}>
      {Array.from({ length: MAX_HEARTS }).map((_, i) => (
  <HeartIcon key={i} aria-hidden className={cn('size-4 text-primary transition', i < hearts ? 'fill-primary' : 'fill-transparent opacity-30')} />
      ))}
    </div>
  )
}

export function NehaSays({ children, size = 'md', className }: { children: React.ReactNode; size?: 'sm' | 'md'; className?: string }) {
  return (
    <div className={cn('flex items-end gap-3', className)}>
      <Image
        src="/images/neha.png"
        alt="Neha, the AI teacher in a white saree with red border"
        width={size === 'sm' ? 56 : 88}
        height={size === 'sm' ? 75 : 117}
        className="shrink-0 drop-shadow-sm"
      />
      <div className="relative mb-2 flex-1 rounded-2xl rounded-bl-none border-2 border-primary bg-card px-4 py-3 text-base leading-relaxed">
        {children}
      </div>
    </div>
  )
}

export function OutOfHearts({ onRefill }: { onRefill: () => void }) {
  return (
    <RoyalCard className="flex flex-col items-center gap-3 text-center">
      <span className="text-5xl" aria-hidden>💔</span>
      <h2 className="font-serif text-xl text-primary">Hearts shesh! Out of hearts</h2>
      <p className="leading-relaxed text-muted-foreground">
        Neha bolche: Chinta koro na! Practice kore abar 6 ta heart nao, ba Progress page e points diye Unlimited Hearts kino.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <LotusButton onClick={onRefill}>🌸 Practice kore refill</LotusButton>
        <Link href="/progress" className="inline-flex items-center rounded-full border-2 border-primary bg-primary px-5 py-2.5 font-semibold text-primary-foreground">
          💖 Rewards
        </Link>
      </div>
    </RoyalCard>
  )
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="tablist" className="mb-4 flex gap-1 overflow-x-auto rounded-full border-2 border-primary bg-card p-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={value === t.id}
          onClick={() => onChange(t.id)}
          className={cn(
            'flex-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition',
            value === t.id ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-secondary',
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export function Feedback({ ok, show }: { ok: boolean; show: boolean }) {
  const { t } = useApp()
  if (!show) return null
  return (
    <div
      role="status"
      className={cn(
        'rounded-xl border-2 px-4 py-2 text-center font-semibold animate-in zoom-in-95',
        ok ? 'border-primary bg-secondary text-foreground' : 'border-primary bg-card text-primary',
      )}
    >
      {ok ? `🌟 ${t('khubValo')}` : `🙈 ${t('abarTry')}`}
    </div>
  )
}
