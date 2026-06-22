/** Chuyển số 1–36 sang số La Mã — dùng định danh lá bài trên "atlas". */
export function toRoman(n: number): string {
  const table: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ]
  let out = ''
  let value = n
  for (const [num, sym] of table) {
    while (value >= num) {
      out += sym
      value -= num
    }
  }
  return out
}
