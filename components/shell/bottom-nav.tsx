'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, ChartColumn, House, MessageCircleHeart, GraduationCap } from 'lucide-react'
import { useApp } from '@/lib/store'
import { cn } from '@/lib/utils'

export function BottomNav() {
  const path = usePathname()
  const { t } = useApp()
  const items = [
    { href: '/', label: t('home'), Icon: House },
    { href: '/learn', label: t('learn'), Icon: GraduationCap },
    { href: '/golpo-ghar', label: t('golpoGhar'), Icon: BookOpen },
    { href: '/chat', label: t('chat'), Icon: MessageCircleHeart },
    { href: '/progress', label: t('progress'), Icon: ChartColumn },
  ]
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-2xl border-t-2 border-primary bg-card">
      <ul className="grid grid-cols-5">
        {items.map(({ href, label, Icon }) => {
          const active = href === '/' ? path === '/' : path.startsWith(href)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-1 py-2 text-xs font-semibold',
                  active ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <span className={cn('flex h-8 w-12 items-center justify-center rounded-full', active && 'bg-secondary')}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="truncate">{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
