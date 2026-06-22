/**
 * Kiểu dữ liệu cho một lá bài Lenormand.
 *
 * Bộ bài Lenormand chuẩn gồm 36 lá, mỗi lá đánh số 1–36 và gắn với một
 * lá bài Tây (playingCard) — vốn dùng để bói theo lối cổ.
 */
export interface LenormandCard {
  /** Số thứ tự trong bộ bài (1–36). */
  id: number
  /** Tên lá bài (tiếng Anh, theo chuẩn quốc tế). */
  name: string
  /** Tên lá bài (tiếng Việt). */
  nameVi: string
  /** Biểu tượng emoji đại diện — dùng tạm khi chưa có ảnh thật. */
  emoji: string
  /** Lá bài Tây tương ứng, ví dụ "9♥". */
  playingCard: string
  /** Từ khoá ngắn gọn (tiếng Việt) — hiển thị nhanh. */
  keywords: string[]
  /** Ý nghĩa khi lá bài mang tính tích cực / xuôi chiều. */
  upright: string
  /** Ý nghĩa khi lá bài rơi vào vị trí thử thách / ngược chiều. */
  shadow: string
}

/** Một lá đã được rút trong một lượt trải bài. */
export interface DrawnCard {
  card: LenormandCard
}

/** Các kiểu trải bài được hỗ trợ. */
export type SpreadType = 'single' | 'three'
