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

## 🐳 Deploy bằng Docker (VPS)

App build ra static site, rồi được **Nginx** phục vụ. Dockerfile dùng
multi-stage: stage Node build `dist/`, stage Nginx serve — ảnh cuối gọn nhẹ,
không mang theo `node_modules`.

### Chạy nhanh trên VPS

```bash
# Trên VPS (đã cài Docker + Docker Compose plugin):
git clone <repo-url> lenormand && cd lenormand
docker compose up -d --build
```

App chạy ở cổng **8080** của VPS (`http://<IP-VPS>:8080`). Đổi cổng trong
[docker-compose.yml](docker-compose.yml) nếu cần.

### Hoặc chạy thuần Docker (không Compose)

```bash
docker build -t lenormand:latest .
docker run -d --name lenormand --restart unless-stopped -p 8080:80 lenormand:latest
```

### Đặt sau reverse-proxy + HTTPS (khuyến nghị)

Nếu VPS đã có **Nginx ngoài host** làm reverse-proxy (để gắn domain + SSL qua
Let's Encrypt), giữ container chỉ mở `127.0.0.1:8080` và trỏ proxy tới nó:

```nginx
# /etc/nginx/sites-available/lenormand.conf trên host
server {
    listen 80;
    server_name lenormand.longpt.io.vn;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/lenormand.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d lenormand.longpt.io.vn   # cấp SSL
```

> SPA fallback (`try_files … /index.html`) và cache asset đã được cấu hình sẵn
> trong [nginx.conf](nginx.conf) **bên trong** container — proxy ngoài chỉ cần
> chuyển tiếp request.

### Cập nhật phiên bản mới

```bash
git pull
docker compose up -d --build   # build lại & thay container, gần như không downtime
```

## 🗺️ Hướng phát triển tiếp

- [ ] Trải bài **Grand Tableau** (toàn bộ 36 lá)
- [ ] Lưu lịch sử lần rút (localStorage)
- [ ] Thay emoji bằng hình minh họa lá bài thật
- [ ] Đọc bài theo cặp/cụm lá (kết hợp ý nghĩa)

## 📄 License

Dùng cho mục đích học tập và cá nhân.
