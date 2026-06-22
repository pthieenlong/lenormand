import { motion } from 'framer-motion'
import { toRoman } from '@/lib/roman'
import type { LenormandCard } from '@/types/card'

interface CardMeaningProps {
  card: LenormandCard
  orderLabel?: string
}

/** Phiến chú giải một lá — như một mục trong atlas. */
export function CardMeaning({ card, orderLabel }: CardMeaningProps) {
  return (
    <motion.div
      className="w-full rounded-card border border-line bg-paper-raised p-6 text-left shadow-plate"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25 }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="numeral text-xl text-brass">{toRoman(card.id)}</span>
        <span className="eyebrow">{orderLabel ?? `${card.id} / 36`}</span>
      </div>

      <h3 className="mt-2 font-display text-[1.55rem] font-medium leading-tight">
        {card.nameVi}
      </h3>
      <p className="text-sm italic text-ink-soft">
        {card.name} · {card.playingCard}
      </p>

      <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-[0.82rem] text-ink-soft">
        {card.keywords.map((kw, i) => (
          <li key={kw} className="flex items-center gap-3">
            {i > 0 && <span className="text-brass-soft">·</span>}
            {kw}
          </li>
        ))}
      </ul>

      <hr className="rule-engraved my-4" />

      <p className="text-[0.97rem] leading-relaxed">{card.upright}</p>

      <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">
        <span className="eyebrow mr-1.5">Bóng tối</span>
        {card.shadow}
      </p>
    </motion.div>
  )
}
