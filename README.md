# Thiệp Mời Lễ Tốt Nghiệp — Kinh Tế Vận Tải Biển (UTH)

Trang web **Thiệp Mời Lễ Tốt Nghiệp Tương Tác (Interactive Digital Graduation Invitation)** thiết kế riêng cho sinh viên chuyên ngành **Kinh tế Vận tải Biển — Trường Đại học Giao thông Vận tải TP.HCM (UTH)**, tối ưu hiển thị trên cả điện thoại (Messenger/Zalo in-app browser) và máy tính, sẵn sàng deploy lên Vercel.

---

## 1. Hướng dẫn chèn 2 ảnh thật trước khi push lên GitHub

Thư mục `public/images/` đã được tạo sẵn cùng 2 ảnh mẫu (placeholder). Trước khi push lên GitHub hoặc deploy lên Vercel, bạn chỉ cần **ghi đè 2 file ảnh thật của mình** đúng theo tên và đường dẫn sau:

1. **Ảnh chân dung nhân vật chính:**
   - Đường dẫn: `public/images/avatar.jpg`
   - Khuyến nghị: Tỉ lệ dọc `4:5` hoặc `3:4` (ví dụ `800x1000px`), định dạng `.jpg` hoặc `.jpeg`.
2. **Ảnh khuôn viên trường ĐH Giao thông Vận tải TP.HCM (UTH):**
   - Đường dẫn: `public/images/uth-campus.jpg`
   - Khuyến nghị: Tỉ lệ ngang `16:10` hoặc `16:9` (ví dụ `1200x750px`), định dạng `.jpg` hoặc `.jpeg`.

> **Lưu ý:** Giữ nguyên đúng tên file `avatar.jpg` và `uth-campus.jpg` trong thư mục `public/images/` để website tự động hiển thị ảnh mới mà không cần sửa code.

---

## 2. Tính năng nổi bật

- **Màn hình mở đầu Boarding Pass Intro:** Vé lên tàu *Hải Trình Tốt Nghiệp* kèm nút **Mở Thiệp Mời** bung pháo giấy `canvas-confetti`.
- **Cá nhân hóa tên khách mời qua URL (`?to=`):**
  - Mặc định hiển thị: `THÂN MỜI: CỐT`.
  - Khi thêm tham số `?to=Minh%20Anh` (ví dụ: `https://ten-mien.vercel.app/?to=Minh%20Anh`), thiệp tự động hiển thị **`THÂN MỜI: MINH ANH`**.
  - Có sẵn nút **Tạo link mời riêng** ngay trên giao diện để nhập tên bạn bè và copy nhanh đường dẫn chia sẻ.
- **Đồng hồ đếm ngược thời gian thực:** Đếm ngược từng giây tới `15:00:00 — Chủ Nhật, ngày 27/12/2026 (GMT+7)`.
- **Sơ đồ hải trình (Timeline):** Đường hải trình uốn lượn nối các mốc *Đón khách & Check-in -> Chụp ảnh lưu niệm tại UTH -> Trao bằng & Vinh danh -> Tiệc chia vui*.
- **Địa điểm & Tiện ích:** Nút mở **Google Maps** đến *Số 02 Võ Oanh, Phường Thạnh Mỹ Tây, TP.HCM*, nút **Lưu vào lịch (.ics / Google Calendar)**, nút **Gọi điện (`tel:0347710780`)** và **Copy SĐT** nhanh.
- **RSVP & Nhật ký hải trình công khai:** Khách mời xác nhận *Sẽ tham gia / Có thể đến trễ* và gửi lời chúc; dữ liệu được lưu chung để mọi người xem trên trang thiệp.
- **Micro-interactions:** Thanh tiến trình cuộn tàu container lướt trên mặt biển, hiệu ứng nghiêng 3D khi di chuột vào thẻ/khung ảnh, và sóng biển nhấp nhô ở chân trang.

---

## 3. Chạy thử trên máy & Deploy lên Vercel

### Cài đặt và chạy local
```bash
npm install
npm run dev
```
Mở trình duyệt tại `http://localhost:3000` (hoặc thử `http://localhost:3000/?to=Minh%20Anh`).

### Kiểm tra build production
```bash
npm run build
npm run start
```

### Deploy lên Vercel
1. Đưa 2 ảnh thật vào `public/images/avatar.jpg` và `public/images/uth-campus.jpg`.
2. Tạo một cơ sở dữ liệu Redis trên [Upstash](https://console.upstash.com/redis) và lấy REST URL cùng REST token.
3. Trong Vercel, mở **Project → Settings → Environment Variables** và thêm `UPSTASH_REDIS_REST_URL` cùng `UPSTASH_REDIS_REST_TOKEN`. Không đặt tiền tố `NEXT_PUBLIC_` cho các giá trị này.
4. Push toàn bộ mã nguồn lên GitHub repository và deploy (hoặc redeploy) trên Vercel.

Để chạy local, tạo file `.env.local` ở thư mục gốc với hai biến trên. API lời chúc sử dụng Redis để lưu danh sách dùng chung; nếu chưa cấu hình, trang sẽ báo rõ rằng không thể tải hoặc gửi lời chúc.
