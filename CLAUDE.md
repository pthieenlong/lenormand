# CLAUDE.md

Hướng dẫn cho Claude Code khi làm việc trong repo này.

## Dự án

Ứng dụng web **bói bài Lenormand** — frontend thuần, không backend. Người dùng
rút bài và đọc ý nghĩa. Trọng tâm là **trải nghiệm người dùng** (UX) và animation
mượt mà. Chủ dự án tự code tay, nên ưu tiên code rõ ràng, dễ đọc hơn là "thông minh".

Ngôn ngữ giao diện và comment: **tiếng Việt**.

## Tech stack

- **React 19** + **TypeScript** (strict)
- **Vite 6** (dev server + build)
- **Tailwind CSS v4** — CSS-first config qua `@tailwindcss/vite`, KHÔNG có file
  `tailwind.config.js`. Theme tokens khai báo bằng `@theme` trong
  [src/styles/index.css](src/styles/index.css).
- **React Router 7** (`react-router-dom`) — data router (`createBrowserRouter`)
- **Framer Motion** — animation lật bài, fade-in ý nghĩa

## Lệnh

```bash
npm run dev      # chạy dev server (Vite)
npm run build    # type-check (tsc -b) + build production
npm run preview  # xem thử bản build
npm run lint     # chỉ type-check (tsc --noEmit)
```

## Cấu trúc

```
src/
  data/cards.ts        # 36 lá bài Lenormand (nguồn dữ liệu chính)
  types/card.ts        # type LenormandCard, DrawnCard, SpreadType…
  lib/draw.ts          # shuffle (Fisher–Yates) + drawSingle / drawThree
  components/
    Layout.tsx         # khung trang + nav (Outlet của router)
    Card.tsx           # lá bài có hiệu ứng lật 3D
    CardMeaning.tsx    # khối ý nghĩa chi tiết
  pages/
    HomePage.tsx       # trang chủ, chọn kiểu trải bài
    DailyPage.tsx      # rút 1 lá / ngày
    ThreeCardPage.tsx  # trải 3 lá: đọc liền mạch trái→phải (không phải QK/HT/TL)
    DeckPage.tsx       # tra cứu cả 36 lá + tìm kiếm
  router.tsx           # định nghĩa routes
  main.tsx             # entry point
  styles/index.css     # @import 'tailwindcss' + @theme tokens + component class
```

## Quy ước

- **Alias `@/`** trỏ tới `src/` (khai báo ở `vite.config.ts` + `tsconfig.app.json`).
  Luôn import nội bộ bằng `@/…` thay vì đường dẫn tương đối dài.
- **Dữ liệu lá bài** là nguồn chân lý duy nhất ở [src/data/cards.ts](src/data/cards.ts).
  Mỗi lá có `upright` (xuôi chiều) và `shadow` (mặt thử thách). Khi thêm trường mới,
  cập nhật cả `LenormandCard` trong [src/types/card.ts](src/types/card.ts).
- **Styling**: dùng Tailwind utility class trực tiếp trong JSX. Token màu/spacing
  riêng (vd `bg-surface`, `text-muted`, `text-accent`, `rounded-card`) đến từ
  `@theme`. Chỉ viết CSS thường khi utility không làm gọn được (vd card-flip 3D
  trong `@layer components`).
- **Dark mode**: theo `prefers-color-scheme`, set class `dark` trên `<html>` bằng
  script nhỏ trong `index.html`; token dark override trong `.dark { … }`.
- **Tôn trọng `prefers-reduced-motion`** — đã có media query tắt animation.

## Lưu ý

- Không có backend / API. Mọi thứ chạy client-side, không lưu trạng thái server.
- Khi thêm kiểu trải bài mới (vd Grand Tableau 36 lá), thêm hàm `draw…` trong
  `lib/draw.ts`, một page mới trong `pages/`, và một route trong `router.tsx`.
