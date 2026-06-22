import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Card } from '@/components/Card'
import { CardMeaning } from '@/components/CardMeaning'
import { CompassRose } from '@/components/CompassRose'
import { drawSingle } from '@/lib/draw'
import type { DrawnCard } from '@/types/card'

export function DailyPage() {
  const [drawn, setDrawn] = useState<DrawnCard | null>(null)
  const [revealed, setRevealed] = useState(false)

  function handleDraw() {
    setRevealed(false)
    setDrawn(drawSingle())
    window.setTimeout(() => setRevealed(true), 280)
  }

  return (
    <div className="flex flex-col items-center text-center">
      <header className="max-w-[560px]">
        <p className="eyebrow">Quan sát · Bình minh</p>
        <h1 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.7rem)] font-normal leading-tight tracking-tight">
          Lá bài hôm nay
        </h1>
        <p className="mt-3 text-ink-soft">
          Hít một hơi sâu, nghĩ về điều bạn muốn được soi sáng, rồi rút một lá.
        </p>
      </header>

      <div className="my-10 flex min-h-[300px] items-center justify-center">
        {drawn ? (
          <Card
            card={drawn.card}
            revealed={revealed}
            onClick={() => setRevealed((r) => !r)}
          />
        ) : (
          <div className="flex h-[270px] w-[184px] flex-col items-center justify-center gap-3 rounded-card border border-dashed border-line-strong text-ink-soft">
            <CompassRose className="h-16 w-16 text-line-strong" />
            <p className="text-sm">Lá bài đang chờ.</p>
          </div>
        )}
      </div>

      <button type="button" className="btn-ink" onClick={handleDraw}>
        {drawn ? 'Rút lá khác' : 'Rút bài'}
        <span aria-hidden>✦</span>
      </button>

      <div className="mt-12 w-full max-w-[580px]">
        <AnimatePresence mode="wait">
          {drawn && revealed && (
            <CardMeaning key={drawn.card.id} card={drawn.card} />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
