import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Card } from '@/components/Card'
import { CardMeaning } from '@/components/CardMeaning'
import { CompassRose } from '@/components/CompassRose'
import { drawThree } from '@/lib/draw'
import type { DrawnCard } from '@/types/card'

export function ThreeCardPage() {
  const [cards, setCards] = useState<DrawnCard[]>([])
  const [revealed, setRevealed] = useState<Set<number>>(new Set())

  const allRevealed = cards.length === 3 && revealed.size === 3

  function handleDraw() {
    setRevealed(new Set())
    setCards(drawThree())
    ;[0, 1, 2].forEach((i) => {
      window.setTimeout(() => {
        setRevealed((prev) => new Set(prev).add(i))
      }, 320 + i * 360)
    })
  }

  function toggle(index: number) {
    setRevealed((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <div className="flex flex-col items-center text-center">
      <header className="max-w-[600px]">
        <p className="eyebrow">Chòm sao · Ba điểm</p>
        <h1 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.7rem)] font-normal leading-tight tracking-tight">
          Trải 3 lá
        </h1>
        <p className="mt-3 text-ink-soft">
          Ba lá nối nhau thành một đường — đọc liền mạch từ{' '}
          <span className="text-brass">trái sang phải</span> như một câu chuyện,
          không phải quá khứ, hiện tại, tương lai.
        </p>
      </header>

      {/* Hàng lá, có đường nối chòm sao chạy phía sau */}
      <div className="relative my-10 w-full">
        {cards.length > 0 && (
          <ConstellationLine count={3} active={allRevealed} />
        )}
        <div className="relative flex min-h-[300px] flex-wrap items-center justify-center gap-7">
          {cards.length > 0
            ? cards.map((drawn, i) => (
                <Card
                  key={drawn.card.id}
                  card={drawn.card}
                  revealed={revealed.has(i)}
                  orderLabel={`Điểm ${i + 1}`}
                  onClick={() => toggle(i)}
                />
              ))
            : [0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex h-[270px] w-[184px] flex-col items-center justify-center gap-3 rounded-card border border-dashed border-line-strong text-ink-soft"
                >
                  <CompassRose className="h-14 w-14 text-line-strong" />
                  <p className="text-sm">Điểm {i + 1}</p>
                </div>
              ))}
        </div>
      </div>

      <button type="button" className="btn-ink" onClick={handleDraw}>
        {cards.length > 0 ? 'Trải lại' : 'Trải bài'}
        <span aria-hidden>✦</span>
      </button>

      {/* Mạch đọc liền mạch khi đã lật đủ */}
      <AnimatePresence>
        {allRevealed && (
          <motion.p
            className="mt-9 max-w-[600px] font-display text-[1.15rem] italic leading-relaxed"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.25 }}
          >
            “
            {cards.map((drawn, i) => (
              <span key={drawn.card.id}>
                {drawn.card.nameVi}
                {i < cards.length - 1 ? (
                  <span className="not-italic text-brass"> — </span>
                ) : (
                  '”'
                )}
              </span>
            ))}
            <span className="mt-2 block text-sm not-italic text-ink-soft">
              Thử ghép ba ý này thành một câu nói về tình huống của bạn.
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-12 grid w-full gap-5 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
        <AnimatePresence>
          {cards.map((drawn, i) =>
            revealed.has(i) ? (
              <CardMeaning
                key={drawn.card.id}
                card={drawn.card}
                orderLabel={`Điểm ${i + 1}`}
              />
            ) : null,
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/**
 * Đường nối chòm sao — hairline cong + chấm sao chạy ngang phía sau hàng lá.
 * `active` làm đường sáng lên (brass) khi đã lật đủ.
 */
function ConstellationLine({ count, active }: { count: number; active: boolean }) {
  const points = Array.from({ length: count }, (_, i) => ((i + 0.5) / count) * 100)
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 h-24 w-full -translate-y-1/2"
      viewBox="0 0 100 24"
      preserveAspectRatio="none"
      aria-hidden
    >
      <motion.path
        d={`M${points[0]} 12 ${points
          .slice(1)
          .map((x) => `L${x} 12`)
          .join(' ')}`}
        fill="none"
        className={active ? 'stroke-brass' : 'stroke-line-strong'}
        strokeWidth="0.4"
        strokeDasharray="1.5 1.5"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />
      {points.map((x) => (
        <circle
          key={x}
          cx={x}
          cy="12"
          r="0.7"
          className={active ? 'fill-brass' : 'fill-line-strong'}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}
