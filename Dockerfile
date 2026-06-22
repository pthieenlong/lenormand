# syntax=docker/dockerfile:1

# ============================================================
# Stage 1 — Build: cài deps & build static site bằng Node
# ============================================================
FROM node:22-alpine AS build
WORKDIR /app

# Cài deps trước (tận dụng layer cache khi chỉ đổi mã nguồn)
COPY package.json package-lock.json ./
RUN npm ci

# Build production: tsc -b && vite build → /app/dist
COPY . .
RUN npm run build

# ============================================================
# Stage 2 — Serve: Nginx phục vụ static, ảnh gọn nhẹ
# ============================================================
FROM nginx:1.27-alpine AS runtime

# Cấu hình Nginx (SPA fallback + cache + gzip)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Chỉ copy kết quả build, không mang theo node_modules
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# Kiểm tra container còn sống (Nginx trả về 200 ở trang chủ)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
