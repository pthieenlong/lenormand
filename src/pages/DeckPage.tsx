import { useState } from 'react'
import { LENORMAND_CARDS } from '@/data/cards'
import { toRoman } from '@/lib/roman'
import type { LenormandCard } from '@/types/card'

export function DeckPage() {
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const filtered: LenormandCard[] = q
    ? LENORMAND_CARDS.filter(
        (c) =>
          c.nameVi.toLowerCase().includes(q) ||
          c.name.toLowerCase().includes(q) ||
          c.keywords.some((k) => k.toLowerCase().includes(q)),
      )
    : LENORMAND_CARDS

  return (
    <div>
      <header className="max-w-[600px]">
        <p className="eyebrow">Mục lục · 36 điểm báo</p>
        <h1 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.7rem)] font-normal leading-tight tracking-tight">
          Bộ bài Lenormand
        </h1>
        <p className="mt-3 text-ink-soft">
          Mỗi lá là một vật thể đời thường mang một điềm báo. Gõ tên lá hoặc từ
          khóa để dò nhanh trong atlas.
        </p>
      </header>

      <div className="mt-8 flex items-center gap-4">
        <input
          type="search"
          className="w-full max-w-[420px] rounded-card border border-line bg-paper-raised px-4 py-2.5 text-[0.95rem] text-ink shadow-plate placeholder:text-ink-soft focus:border-brass"
          placeholder="Tìm: tình yêu, may mắn, Con thuyền…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Tìm lá bài"
        />
        <span className="hidden whitespace-nowrap text-sm text-ink-soft sm:inline">
          {filtered.length} / 36 lá
        </span>
      </div>

      <div className="mt-7 overflow-hidden rounded-card border border-line">
        {filtered.map((card, i) => (
          <article
            key={card.id}
            className={`group flex items-start gap-5 bg-paper-raised px-5 py-4 transition-colors hover:bg-paper ${
              i > 0 ? 'border-t border-line' : ''
            }`}
          >
            <span className="numeral w-10 shrink-0 pt-0.5 text-right text-lg text-brass">
              {toRoman(card.id)}
            </span>
            <span className="shrink-0 text-3xl leading-none" aria-hidden>
              {card.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <h2 className="font-display text-lg font-medium leading-tight">
                  {card.nameVi}
                </h2>
                <span className="text-xs italic text-ink-soft">
                  {card.name} · {card.playingCard}
                </span>
              </div>
              <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-soft">
                {card.upright}
              </p>
              <ul className="mt-1.5 flex flex-wrap gap-x-2.5 text-[0.78rem] text-brass">
                {card.keywords.map((kw, k) => (
                  <li key={kw} className="flex items-center gap-2.5">
                    {k > 0 && <span className="text-line-strong">·</span>}
                    {kw}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <p className="bg-paper-raised px-5 py-10 text-center text-ink-soft">
            Không tìm thấy lá nào khớp “{query}”. Thử một từ khóa khác.
          </p>
        )}
      </div>
    </div>
  )
}
