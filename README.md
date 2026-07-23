# Shop Hip-Hop Ma Mị

Template Next.js + Tailwind cho cửa hàng phong cách hip-hop, streetwear với tông tối và font gothic.

## Quick start (chi tiết từng bước)

1. Cài package:
   - `npm install`
2. Tạo file môi trường:
   - Copy `.env.example` -> `.env.local`
3. Tạo Prisma client:
   - `npm run prisma:generate`
4. Tạo database + bảng:
   - `npm run prisma:migrate -- --name init`
5. Seed dữ liệu mẫu:
   - `npm run db:seed`
6. Chạy web:
   - `npm run dev`
7. Mở:
   - Store: `http://localhost:3000`
   - Admin: `http://localhost:3000/admin`

## Tính năng backend đã thêm

- Đăng ký / đăng nhập (JWT cookie):  
  `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- Sản phẩm + tồn kho realtime:
  - `GET /api/products`
  - `GET /api/products/:id`
  - `GET /api/inventory`
  - `GET /api/inventory/stream` (SSE)
  - `POST /api/inventory/update` (admin)
- Checkout / đơn hàng:
  - `POST /api/coupons/validate`
  - `POST /api/orders/create`
  - `GET /api/orders/my`
  - `GET /api/orders/:id` (invoice chi tiết)
- Account:
  - `GET /api/account/profile`
  - `PATCH /api/account/profile`
- Admin APIs:
  - `GET /api/admin/stats`
  - `GET/PATCH /api/admin/orders`
  - `GET /api/admin/customers`
  - `GET/POST /api/admin/coupons`
  - `GET /api/admin/analytics` (revenue trend, top products, top customers)
- AI stylist endpoint:
  - `POST /api/ai/stylist` (có fallback local khi chưa cấu hình API key)

## Giao diện mới

- Popup đăng nhập tự bật sau 1 giây khi truy cập lần đầu.
- Account page: `/account` (quản lý thông tin + lịch sử đơn hàng)
- Trang admin: `/admin`
- Cart đã nối checkout thật (CARD/COD/BANK_TRANSFER).
- Sau khi đặt đơn sẽ chuyển thẳng tới trang hóa đơn `/order/:id`.
- Search overlay có dropdown gợi ý kèm ảnh sản phẩm.
- AI chatbox Fanq có hội thoại theo ngữ cảnh gần nhất.
- SEO cơ bản:
  - Global meta tags trong `_app.js`
  - `/robots.txt`
  - `/sitemap.xml`

## Tài khoản seed mặc định

- Admin:
  - Email: `admin@fang.local`
  - Password: `Admin@123456`
  - Khuyến nghị: đăng nhập xong đổi mật khẩu ngay.

## Notes

- Để gửi Gmail tự động, cấu hình SMTP trong `.env.local`.
- Để bật thanh toán thẻ, cấu hình `STRIPE_SECRET_KEY`.
- Nếu muốn AI stylist gọi model thật, cấu hình `OPENAI_API_KEY`.
- Coupon rule nâng cao hiện có:
  - `FIRSTTEE`: đơn đầu tiên có tee sẽ free 1 tee rẻ nhất.
  - `B2G1TEE`: mua 2 tặng 1 tee (tối thiểu 3 tee trong đơn).

## Luồng sử dụng chuẩn cho user

1. User vào web -> popup auth (lần đầu) có thể đăng ký/đăng nhập.
2. Đăng ký thành công:
   - tự đăng nhập,
   - chuyển tới `/account`,
   - gửi email xác nhận (nếu SMTP đã cấu hình).
3. User vào product -> add to cart -> checkout.
4. Place order thành công -> chuyển tới trang invoice `/order/:id`:
   - mã đơn,
   - sản phẩm,
   - chiết khấu,
   - tổng tiền,
   - thông tin khách hàng,
   - ETA giao hàng.

## Cách vào Admin để quản lý toàn cục

1. Đăng nhập admin account:
   - `admin@fang.local`
   - `Admin@123456`
2. Truy cập: `http://localhost:3000/admin`
3. Admin hiện quản lý được:
   - trạng thái đơn hàng,
   - tồn kho realtime,
   - coupon,
   - khách hàng + LTV,
   - top khách chi tiêu cao,
   - top sản phẩm bán chạy,
   - biểu đồ doanh thu theo tháng.

## Gợi ý nâng cấp tiếp theo (định hướng global scale)

- Tách DB sang PostgreSQL + read replica.
- Bổ sung Redis cho cache/search/session.
- Webhook thanh toán chuẩn (Stripe webhook, retry job queue).
- CQRS nhẹ cho analytics (event table + ETL).
- Đa ngôn ngữ + đa tiền tệ + thuế theo quốc gia.
- OMS chuẩn (kho nhiều vùng, split shipment, partial fulfill).
- RBAC chi tiết cho admin (ops, finance, support).
- Audit log mọi thao tác admin.

## Troubleshooting nhanh

### 1) Lỗi `Environment variable not found: DATABASE_URL`
- Kiểm tra `.env.local` có dòng:
  - `DATABASE_URL="file:./dev.db"`
- Chạy lại:
  - `npm run prisma:migrate -- --name init`
  - `npm run db:seed`
- Sau đó restart dev server (`npm run dev`).

### 2) Login/Signup bấm không chạy
- Đảm bảo API không lỗi DB (làm theo bước ở mục 1).
- Mở DevTools tab Network, kiểm tra `/api/auth/login` hoặc `/api/auth/register` trả về 200/201.

### 3) Không vào được admin
- Cần đăng nhập bằng account admin seed:
  - `admin@fang.local` / `Admin@123456`
- Sau khi login, vào lại `/admin`.

### 4) Login vẫn báo `Invalid credentials`
- Thử nhập email thường, không có khoảng trắng: `admin@fang.local`.
- Đảm bảo đã seed đúng database app đang dùng:
  - `npm run db:seed`
- Nếu đang chạy dev server từ trước, restart lại server để nạp biến môi trường mới nhất.
