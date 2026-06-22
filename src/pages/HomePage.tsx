import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toRoman } from '@/lib/roman'

const SPREADS = [
  {
    to: '/daily',
    n: 1,
    title: 'Lá hôm nay',
    desc: 'Một lá rút lúc bình minh, định hướng năng lượng cho ngày của bạn.',
    cta: 'Rút một lá',
  },
  {
    to: '/three',
    n: 2,
    title: 'Trải 3 lá',
    desc: 'Ba lá đọc liền mạch từ trái sang phải, ghép thành một câu chuyện.',
    cta: 'Trải bài',
  },
  {
    to: '/deck',
    n: 3,
    title: 'Bộ 36 lá',
    desc: 'Tra cứu ý nghĩa cả bộ — mỗi lá là một vật thể, một điềm báo.',
    cta: 'Mở mục lục',
  },
]

export function HomePage() {
  return (
    <div>
      {/* ---------- Hero: thesis ---------- */}
      <section className="relative mx-auto max-w-[760px] pt-6 text-center">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Lat. 36° · Một bầu trời gồm những vật thể quen thuộc
        </motion.p>

        <motion.h1
          className="mt-5 font-display text-[clamp(2.3rem,6vw,4rem)] font-normal leading-[1.05] tracking-[-0.02em]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          Đọc điềm báo qua{' '}
          <span className="italic text-brass">ngôi nhà, con thuyền</span> và lưỡi
          hái.
        </motion.h1>

        <motion.p
          className="mx-auto mt-5 max-w-[520px] text-[1.05rem] text-ink-soft"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.18 }}
        >
          Lenormand không nói bằng biểu tượng huyền bí, mà bằng những vật thể đời
          thường. Tĩnh tâm, giữ câu hỏi trong đầu, rồi chọn một cách trải bài.
        </motion.p>

        {/* Vòng cung thiên văn — signature */}
        <motion.svg
          className="mx-auto mt-10 h-16 w-full max-w-[560px] text-line-strong"
          viewBox="0 0 560 64"
          fill="none"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <path d="M0 50 Q280 -8 560 50" stroke="currentColor" strokeWidth="1" />
          {[60, 160, 280, 400, 500].map((x, i) => {
            // điểm nằm trên cung parabol y = 50 - (đỉnh)·(1-(2t-1)²)
            const t = x / 560
            const y = 50 - 58 * (1 - (2 * t - 1) ** 2)
            const big = i === 2
            return (
              <g key={x}>
                <circle
                  cx={x}
                  cy={y}
                  r={big ? 3.5 : 2}
                  className="fill-brass"
                />
                {big && (
                  <circle
                    cx={x}
                    cy={y}
                    r="7"
                    className="stroke-brass"
                    strokeWidth="0.75"
                    fill="none"
                    opacity="0.6"
                  />
                )}
              </g>
            )
          })}
        </motion.svg>
      </section>

      {/* ---------- Mục lục: ba cách trải ---------- */}
      <section className="mt-16">
        <div className="mb-6 flex items-center gap-4">
          <span className="eyebrow whitespace-nowrap">Mục lục các cách trải</span>
          <hr className="rule-engraved w-full" />
        </div>

        <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
          {SPREADS.map((spread, i) => (
            <motion.div
              key={spread.to}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 * i }}
            >
              <Link
                to={spread.to}
                className="group flex h-full flex-col bg-paper-raised p-7 transition-colors hover:bg-paper"
              >
                <span className="numeral text-2xl text-brass">
                  {toRoman(spread.n)}
                </span>
                <h2 className="mt-3 font-display text-[1.5rem] font-medium leading-tight">
                  {spread.title}
                </h2>
                <p className="mt-2 flex-1 text-[0.95rem] text-ink-soft">
                  {spread.desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-brass">
                  {spread.cta}
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
