/**
 * Hoa la bàn sao — hoa văn mặt sau lá bài, gợi atlas thiên văn.
 * Vẽ bằng SVG để nét sắc ở mọi kích thước.
 */
export function CompassRose({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden
      stroke="currentColor"
    >
      <circle cx="50" cy="50" r="34" strokeWidth="0.75" opacity="0.55" />
      <circle cx="50" cy="50" r="26" strokeWidth="0.5" opacity="0.35" />
      {/* 8 tia la bàn */}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4
        const long = i % 2 === 0
        const r = long ? 33 : 22
        return (
          <line
            key={i}
            x1={50}
            y1={50}
            x2={50 + Math.cos(a) * r}
            y2={50 + Math.sin(a) * r}
            strokeWidth={long ? 1 : 0.5}
            opacity={long ? 0.75 : 0.4}
          />
        )
      })}
      {/* Ngôi sao 4 cánh ở tâm */}
      <path
        d="M50 32 L53 47 L68 50 L53 53 L50 68 L47 53 L32 50 L47 47 Z"
        fill="currentColor"
        stroke="none"
        opacity="0.9"
      />
      {/* Chấm sao rải vành ngoài */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6 + 0.26
        return (
          <circle
            key={i}
            cx={50 + Math.cos(a) * 40}
            cy={50 + Math.sin(a) * 40}
            r={i % 3 === 0 ? 1.1 : 0.6}
            fill="currentColor"
            stroke="none"
            opacity="0.6"
          />
        )
      })}
    </svg>
  )
}
