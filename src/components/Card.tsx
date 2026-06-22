import { motion } from 'framer-motion'
import { CompassRose } from '@/components/CompassRose'
import { toRoman } from '@/lib/roman'
import type { LenormandCard } from '@/types/card'

interface CardProps {
  card: LenormandCard
  /** Đã lật ngửa chưa. Khi false hiển thị mặt sau. */
  revealed: boolean
  /** Số thứ tự lá trong trải bài (vd "Lá 1") — tùy chọn. */
  orderLabel?: string
  /** Bấm vào lá bài (ví dụ để lật). */
  onClick?: () => void
}

/**
 * Một lá bài Lenormand như một phiến atlas: viền khắc, số La Mã định danh,
 * mặt sau là hoa la bàn sao. Lật 3D khi rút.
 */
export function Card({ card, revealed, orderLabel, onClick }: CardProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      {orderLabel && <span className="eyebrow">{orderLabel}</span>}
      <motion.button
        type="button"
        className="card-flip h-[270px] w-[184px] border-none bg-transparent p-0 max-[520px]:h-[224px] max-[520px]:w-[152px]"
        onClick={onClick}
        aria-label={revealed ? card.nameVi : 'Lá bài úp — bấm để lật'}
        aria-pressed={revealed}
        whileHover={onClick ? { y: -8 } : undefined}
        whileTap={onClick ? { scale: 0.97 } : undefined}
      >
        <motion.div
          className="card-flip__inner"
          initial={false}
          animate={{ rotateY: revealed ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Mặt sau — la bàn sao trên nền mực */}
          <div className="card-face flex items-center justify-center rounded-card border border-line-strong bg-ink p-3 text-brass-soft shadow-plate">
            <div className="flex h-full w-full items-center justify-center rounded-[2px] border border-brass-soft/30">
              <CompassRose className="h-28 w-28 text-brass-soft" />
            </div>
          </div>

          {/* Mặt trước — phiến mục lục */}
          <div className="card-face card-face--front flex flex-col items-center justify-center rounded-card border border-line bg-paper-raised p-4 shadow-plate">
            {/* Số La Mã + số thường ở hai góc trên, như chú thích bản đồ */}
            <span className="numeral absolute left-3 top-2.5 text-sm text-brass">
              {toRoman(card.id)}
            </span>
            <span className="absolute right-3 top-2.5 text-[0.7rem] font-medium text-ink-soft">
              {card.id}/36
            </span>

            <span className="mt-1 text-[3.4rem] leading-none" aria-hidden>
              {card.emoji}
            </span>
            <span className="mt-3 font-display text-[1.35rem] font-medium leading-tight">
              {card.nameVi}
            </span>
            <span className="mt-0.5 text-xs italic text-ink-soft">{card.name}</span>

            <span className="mt-3 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold tracking-wide text-brass">
              <span className="h-px w-4 bg-line-strong" />
              {card.playingCard}
              <span className="h-px w-4 bg-line-strong" />
            </span>
          </div>
        </motion.div>
      </motion.button>
    </div>
  )
}
