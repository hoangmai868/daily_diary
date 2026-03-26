
# AuraLog - Daily Diary

Ứng dụng nhật ký cảm xúc với AI hỗ trợ tóm tắt và heatmap 365 ngày.

## Yêu cầu

- Node.js 18+ (khuyến nghị 20)
- Docker (để chạy PostgreSQL local)

## Cài đặt nhanh (local)

1. Cài dependencies:

```bash
npm install
```

2. Tạo file môi trường:

```bash
cp .env.example .env
```

3. Cập nhật biến môi trường trong `.env`:

```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/daily_diary
AUTH_SECRET=your-strong-secret
GEMINI_API_KEY=your-gemini-key
CRON_SECRET=your-cron-secret
```

Gợi ý tạo `AUTH_SECRET`:

```bash
openssl rand -base64 32
```

4. Khởi động PostgreSQL bằng Docker:

```bash
docker compose up -d
```

5. Đẩy schema Prisma:

```bash
npm run prisma:push
```

6. Seed dữ liệu mẫu:

```bash
npm run db:seed
```

7. Chạy ứng dụng:

```bash
npm run dev
```

## Tài khoản mẫu

- Email: `demo@auralog.dev`
- Mật khẩu: `password123`

## Scripts hữu ích

```bash
npm run dev
npm run build
npm run lint
npm run prisma:push
npm run db:seed
```
