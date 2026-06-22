import { LENORMAND_CARDS } from '@/data/cards'
import type { DrawnCard, LenormandCard } from '@/types/card'

/**
 * Xáo trộn một mảng theo thuật toán Fisher–Yates (không đột biến mảng gốc).
 */
export function shuffle<T>(input: readonly T[]): T[] {
  const arr = [...input]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Rút `count` lá bài khác nhau từ bộ bài (không trùng lặp).
 */
export function drawCards(count: number): LenormandCard[] {
  if (count < 1 || count > LENORMAND_CARDS.length) {
    throw new Error(`Số lá rút phải nằm trong khoảng 1–${LENORMAND_CARDS.length}.`)
  }
  return shuffle(LENORMAND_CARDS).slice(0, count)
}

/** Rút 1 lá — dùng cho "Lá bài hôm nay". */
export function drawSingle(): DrawnCard {
  return { card: drawCards(1)[0] }
}

/**
 * Rút trải 3 lá.
 *
 * Trong Lenormand, 3 lá được đọc liền mạch từ trái sang phải thành một câu
 * chuyện/cụm ý — KHÔNG gán vai trò Quá khứ/Hiện tại/Tương lai như Tarot.
 */
export function drawThree(): DrawnCard[] {
  return drawCards(3).map((card) => ({ card }))
}
