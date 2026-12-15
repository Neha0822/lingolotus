import type { Novel } from '@/lib/data/novels'
import { cn } from '@/lib/utils'

export function BookCover({ novel, className }: { novel: Novel; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Cover of ${novel.title} by ${novel.author}`}
      className={cn(
        'relative flex aspect-[3/4] flex-col items-center justify-between overflow-hidden rounded-lg border-4 border-double p-3 text-center',
        novel.coverTone === 'red' && 'border-accent bg-primary text-primary-foreground',
        novel.coverTone === 'lavender' && 'border-primary bg-secondary text-secondary-foreground',
        novel.coverTone === 'cream' && 'border-primary bg-background text-foreground',
      )}
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">✦ Classic ✦</span>
      <div className="flex flex-col items-center gap-1">
        <span className="text-4xl" aria-hidden>{novel.emoji}</span>
        <span className="font-serif text-2xl leading-tight">{novel.original}</span>
      </div>
      <span className="text-[11px] font-semibold opacity-90">{novel.author}</span>
    </div>
  )
}
