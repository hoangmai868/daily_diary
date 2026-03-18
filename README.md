# 🌸 Daily Diary - AI Mood & Weather

Ứng dụng nhật ký thông minh kết hợp AI để theo dõi tâm trạng và thời tiết hàng ngày.

## Tính năng

- 📊 **Biểu đồ tâm trạng 3 cấp độ** (Tuần/Tháng/Năm) với Framer Motion animations
- ��️ **Tự động lấy thời tiết** từ OpenWeatherMap API
- 🤖 **AI Care** - Gemini AI phản hồi quan tâm khi bạn cảm thấy không tốt
- �� **Media Diary** - Đính kèm ảnh/video với UploadThing
- 🔔 **Web Push Notifications** nhắc nhở lúc 21:00 mỗi ngày

## Cài đặt

### 1. Clone và cài dependencies

```bash
npm install
```

### 2. Cấu hình biến môi trường

Copy `.env.example` thành `.env.local` và điền các giá trị:

```bash
cp .env.example .env.local
```

| Biến | Mô tả |
|------|-------|
| `DATABASE_URL` | PostgreSQL connection string |
| `OPENWEATHER_API_KEY` | API key từ openweathermap.org |
| `GEMINI_API_KEY` | API key từ Google AI Studio |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | VAPID public key cho Push Notifications |
| `VAPID_PRIVATE_KEY` | VAPID private key |
| `VAPID_SUBJECT` | Email cho VAPID |
| `UPLOADTHING_SECRET` | UploadThing secret |
| `UPLOADTHING_APP_ID` | UploadThing app ID |
| `CRON_SECRET` | Secret để bảo vệ cron endpoint |

### 3. Tạo VAPID keys

```bash
npx web-push generate-vapid-keys
```

### 4. Khởi tạo database

```bash
npx prisma db push
npx prisma generate
```

### 5. Chạy development server

```bash
npm run dev
```

## Push Notifications

Service worker được đăng ký tự động khi tải trang. Để nhận thông báo:
1. Trình duyệt sẽ yêu cầu quyền thông báo
2. Subscription được lưu vào database
3. Vercel Cron gửi thông báo lúc 21:00 (14:00 UTC) nếu chưa có entry hôm nay

## Deploy lên Vercel

```bash
vercel deploy
```

Vercel tự động đọc `vercel.json` để cấu hình Cron Job.
