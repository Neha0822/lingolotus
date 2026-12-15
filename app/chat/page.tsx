'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Send, Volume2 } from 'lucide-react'
import { nehaReply } from '@/lib/neha-bot'
import { speak, type LangCode } from '@/lib/speech'
import { useApp } from '@/lib/store'
import { PageTitle } from '@/components/lotus/ui'
import { cn } from '@/lib/utils'

type Msg = { from: 'me' | 'neha'; text: string; speak?: { text: string; lang: LangCode } }

const SUGGESTIONS = ['Neha, "Ami school e jai" English e ki hobe?', 'Cat Korean e ki?', 'He go to school', 'Ekta probad bolo']

export default function ChatPage() {
  const app = useApp()
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'neha', text: 'Nomoskar! 🙏 Ami Neha, tomar AI teacher. Bangla, Hindi, English ba je kono bhasha niye prosno koro!' },
  ])
  const [input, setInput] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs])

  const send = (text: string) => {
    if (!text.trim()) return
    const reply = nehaReply(text, app.targetLang)
    setMsgs((m) => [...m, { from: 'me', text }, { from: 'neha', ...reply }])
    setInput('')
    app.awardBadge('chatter')
    app.addPoints(2)
    if (reply.speak) speak(reply.speak.text, reply.speak.lang)
  }

  return (
    <div className="flex flex-col gap-3">
      <PageTitle title="Neha Chat" subtitle="Ask Neha to translate, explain or correct you" emoji="👩‍🏫" />
      <div className="royal-card flex h-[55dvh] flex-col gap-3 overflow-y-auto p-3" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={cn('flex items-end gap-2', m.from === 'me' && 'flex-row-reverse')}>
            {m.from === 'neha' && (
              <Image src="/images/neha.png" alt="" width={36} height={48} className="size-9 shrink-0 rounded-full border-2 border-primary bg-secondary object-cover object-top" />
            )}
            <div
              className={cn(
                'max-w-[80%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm leading-relaxed',
                m.from === 'me' ? 'rounded-br-sm bg-primary text-primary-foreground' : 'rounded-bl-sm border-2 border-primary bg-secondary',
              )}
            >
              {m.text}
              {m.speak && (
                <button
                  onClick={() => speak(m.speak!.text, m.speak!.lang)}
                  className="mt-1 flex items-center gap-1 text-xs font-semibold text-primary"
                >
                  <Volume2 className="size-3.5" aria-hidden /> Shuno
                </button>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4">
        {SUGGESTIONS.map((s) => (
          <button key={s} onClick={() => send(s)} className="shrink-0 rounded-full border-2 border-primary bg-card px-3 py-1 text-xs font-semibold">
            {s}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="flex gap-2"
      >
        <label htmlFor="chat-input" className="sr-only">Message Neha</label>
        <input
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.nativeEvent.isComposing || e.keyCode === 229)) e.preventDefault()
          }}
          placeholder="Neha ke likho…"
          className="flex-1 rounded-full border-2 border-primary bg-card px-4 py-2.5 outline-none focus:ring-2 focus:ring-secondary"
        />
        <button type="submit" aria-label="Send" className="flex size-11 items-center justify-center rounded-full border-2 border-primary bg-primary text-primary-foreground">
          <Send className="size-5" aria-hidden />
        </button>
      </form>
    </div>
  )
}
