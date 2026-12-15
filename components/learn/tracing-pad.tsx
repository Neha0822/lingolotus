'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Eraser } from 'lucide-react'
import { LotusButton } from '@/components/lotus/ui'
import { useApp } from '@/lib/store'

const SIZE = 300
const CELL = 6

function letterFont() {
  const fam = getComputedStyle(document.documentElement).getPropertyValue('--font-tiro').trim() || 'serif'
  return `${SIZE * 0.62}px ${fam}, serif`
}

export function TracingPad({ letter }: { letter: string }) {
  const guideRef = useRef<HTMLCanvasElement>(null)
  const drawRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const last = useRef<{ x: number; y: number } | null>(null)
  const [result, setResult] = useState<'idle' | 'ok' | 'retry'>('idle')
  const { addTracingStar, addPoints } = useApp()

  const paintGuide = useCallback(() => {
    const g = guideRef.current?.getContext('2d')
    if (!g) return
    g.clearRect(0, 0, SIZE, SIZE)
    g.font = letterFont()
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillStyle = 'rgba(198, 40, 40, 0.14)'
    g.fillText(letter, SIZE / 2, SIZE / 2 + 10)
    g.setLineDash([6, 6])
    g.strokeStyle = 'rgba(198, 40, 40, 0.45)'
    g.lineWidth = 2
    g.strokeText(letter, SIZE / 2, SIZE / 2 + 10)
  }, [letter])

  const clear = useCallback(() => {
    drawRef.current?.getContext('2d')?.clearRect(0, 0, SIZE, SIZE)
    setResult('idle')
  }, [])

  useEffect(() => {
    clear()
    paintGuide()
    document.fonts?.ready.then(paintGuide)
  }, [letter, paintGuide, clear])

  const pos = (e: React.PointerEvent) => {
    const r = drawRef.current!.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * SIZE, y: ((e.clientY - r.top) / r.height) * SIZE }
  }

  const onDown = (e: React.PointerEvent) => {
    drawing.current = true
    last.current = pos(e)
    drawRef.current?.setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!drawing.current) return
    const ctx = drawRef.current?.getContext('2d')
    if (!ctx || !last.current) return
    const p = pos(e)
    ctx.strokeStyle = '#C62828'
    ctx.lineWidth = 14
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(last.current.x, last.current.y)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    last.current = p
  }
  const onUp = () => {
    drawing.current = false
    last.current = null
  }

  const check = () => {
    const drawCtx = drawRef.current?.getContext('2d')
    if (!drawCtx) return
    const mask = document.createElement('canvas')
    mask.width = mask.height = SIZE
    const m = mask.getContext('2d')!
    m.font = letterFont()
    m.textAlign = 'center'
    m.textBaseline = 'middle'
    m.fillStyle = '#000'
    m.fillText(letter, SIZE / 2, SIZE / 2 + 10)
    const md = m.getImageData(0, 0, SIZE, SIZE).data
    const dd = drawCtx.getImageData(0, 0, SIZE, SIZE).data
    const n = SIZE / CELL
    const maskCells = new Uint8Array(n * n)
    const drawCells = new Uint8Array(n * n)
    for (let y = 0; y < SIZE; y += 2)
      for (let x = 0; x < SIZE; x += 2) {
        const i = (y * SIZE + x) * 4 + 3
        const c = Math.floor(y / CELL) * n + Math.floor(x / CELL)
        if (md[i] > 100) maskCells[c] = 1
        if (dd[i] > 100) drawCells[c] = 1
      }
    const near = (cells: Uint8Array, c: number, r = 2) => {
      const cx = c % n
      const cy = Math.floor(c / n)
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r; dx <= r; dx++) {
          const x = cx + dx
          const y = cy + dy
          if (x >= 0 && y >= 0 && x < n && y < n && cells[y * n + x]) return true
        }
      return false
    }
    let maskTotal = 0, covered = 0, drawTotal = 0, precise = 0
    for (let c = 0; c < n * n; c++) {
      if (maskCells[c]) {
        maskTotal++
        if (near(drawCells, c)) covered++
      }
      if (drawCells[c]) {
        drawTotal++
        if (near(maskCells, c)) precise++
      }
    }
    const coverage = maskTotal ? covered / maskTotal : 0
    const precision = drawTotal ? precise / drawTotal : 0
    if (drawTotal > 8 && coverage >= 0.55 && precision >= 0.7) {
      setResult('ok')
      addTracingStar()
      addPoints(10)
    } else setResult('retry')
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative aspect-square w-full max-w-72 rounded-2xl border-2 border-dashed border-primary bg-card">
        <canvas ref={guideRef} width={SIZE} height={SIZE} className="absolute inset-0 size-full" aria-hidden />
        <canvas
          ref={drawRef}
          width={SIZE}
          height={SIZE}
          className="absolute inset-0 size-full touch-none"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          aria-label={`Tracing area: draw the letter ${letter} with your finger`}
          role="img"
        />
      </div>
      <div className="flex gap-2">
        <LotusButton tone="ghost" size="sm" onClick={clear}>
          <Eraser className="size-4" aria-hidden /> Muche dao
        </LotusButton>
        <LotusButton tone="red" size="sm" onClick={check}>
          ✅ Check
        </LotusButton>
      </div>
      {result === 'ok' && (
        <p role="status" className="text-center text-lg font-bold text-primary animate-in zoom-in-50">
          ⭐ Khub Valo! You earned a star!
        </p>
      )}
      {result === 'retry' && (
        <p role="status" className="text-center font-semibold text-muted-foreground">
          🙈 Abar try koro! Follow the dotted line.
        </p>
      )}
    </div>
  )
}
