# 🔮 Lenormand — Bói bài

Ứng dụng web bói bài **Lenormand** (bộ 36 lá) với trải nghiệm rút bài mượt mà.
Rút một lá mỗi ngày, trải 3 lá đọc liền mạch như một câu chuyện, hoặc tra cứu ý
nghĩa của cả bộ bài.

> Chỉ mang tính tham khảo và chiêm nghiệm — không phải lời khuyên thật sự nhé. ✨

## ✨ Tính năng

- **Lá bài hôm nay** — rút 1 lá định hướng năng lượng cho ngày mới.
- **Trải 3 lá** — đọc liền mạch trái → phải thành một câu chuyện, lật bài lần lượt.
- **Bộ bài** — tra cứu ý nghĩa cả 36 lá kèm tìm kiếm theo tên / từ khóa.
- Hiệu ứng **lật bài 3D** mượt mà (Framer Motion).
- **Dark mode** tự động theo hệ điều hành.
- Responsive, tôn trọng `prefers-reduced-motion`.

## 🛠️ Công nghệ

| Thành phần | Lựa chọn |
| --- | --- |
| Thư viện UI | React 19 |
| Ngôn ngữ | TypeScript (strict) |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 (CSS-first) |
| Định tuyến | React Router 7 |
| Animation | Framer Motion |

Không có backend — toàn bộ chạy phía client.

## 🚀 Bắt đầu

Yêu cầu: **Node.js 18+** (khuyến nghị 20+).

```bash
# 1. Cài dependencies
npm install

# 2. Chạy dev server
npm run dev
```

Mở trình duyệt tại địa chỉ Vite in ra (mặc định http://localhost:5173).

### Các lệnh khác

```bash
npm run build    # type-check + build production vào dist/
npm run preview  # xem thử bản build
npm run lint     # chỉ type-check
```

## 📁 Cấu trúc thư mục

```
src/
├── data/cards.ts        # Dữ liệu 36 lá bài (nguồn chính)
├── types/card.ts        # Định nghĩa kiểu dữ liệu
├── lib/draw.ts          # Logic xáo & rút bài
├── components/          # Card, CardMeaning, Layout
├── pages/              # Home, Daily, ThreeCard, Deck
├── router.tsx          # Khai báo routes
├── main.tsx            # Entry point
└── styles/index.css    # Tailwind + theme tokens
```

## 🃏 Thêm / sửa ý nghĩa lá bài

Mọi nội dung lá bài nằm ở [`src/data/cards.ts`](src/data/cards.ts). Mỗi lá gồm:

- `nameVi` / `name` — tên tiếng Việt / tiếng Anh
- `keywords` — từ khóa ngắn
- `upright` — ý nghĩa xuôi chiều
- `shadow` — mặt thử thách cần lưu ý

Sửa trực tiếp ở đây, không cần đụng tới component.

## 🗺️ Hướng phát triển tiếp

- [ ] Trải bài **Grand Tableau** (toàn bộ 36 lá)
- [ ] Lưu lịch sử lần rút (localStorage)
- [ ] Thay emoji bằng hình minh họa lá bài thật
- [ ] Đọc bài theo cặp/cụm lá (kết hợp ý nghĩa)

## 📄 License

Dùng cho mục đích học tập và cá nhân.
