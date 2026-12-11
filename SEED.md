# 🌱 SEED.md — Hướng dẫn dữ liệu mẫu

Sau khi chạy `npm run db:seed`, trang sẽ có sẵn:

- **Setting**: `className = "Lớp 12D"`, `schoolName = "THPT Quang Hà"`, `schoolYear = "2026 – 2027"`
- **37 thành viên** (Cô Nguyệt + 36 bạn) với ảnh đại diện là **id card thật** của lớp (đặt trong `public/seed/avatars/`)
- **5 mốc timeline** mẫu + **4 lời nhắn** mẫu. Gallery trên trang hiện có **13 ảnh lớp** (3 ảnh mới nhất hiện ở trang mở đầu "We Made These Memories"); lưu ý **seed không nạp ảnh gallery** — chạy lại seed sẽ **xoá** ảnh gallery đang có (nạp lại qua web/API).

**Everyday Memories (`/everyday`)**: seed **upsert 5 danh mục** (Trên lớp, Ngoài trời, Những lần tụ tập, Sự kiện, Khác)
và **KHÔNG xoá** ảnh Everyday đang có — ảnh cộng đồng do lớp đăng là dữ liệu thật, seed không đụng tới.

> ⚠️ Chạy seed sẽ **xoá sạch** member / ảnh / timeline / wish hiện có (Setting thì upsert, không mất).
> Muốn giữ dữ liệu đang có thì đừng chạy lại seed.

---

## 1. Đăng nhập

Lấy tài khoản trong file `.env` (mặc định mẫu: `lop12d` / `kyyeu12d` — đổi trước khi đưa cho cả lớp!).
Vào **Đăng nhập** (navbar trên phải; mobile: mở menu ≡) → nhập tài khoản → về trang chủ.
Đăng nhập xong toàn bộ nút sửa/thêm hiện ra ngay trên trang, navbar hiện
"Xin chào, cả lớp" + nút **Đăng xuất**.

## 2. Thêm / sửa thành viên

### Cách 1 — Ngay trên web (khuyên dùng)

Hiện tại **chưa có nút "Thêm thành viên mới" trên UI** (mọi người chỉ sửa hồ sơ có sẵn), nên thêm người mới bằng 1 trong 2 cách:

- **API** (đã đăng nhập):

  ```bash
  # Lấy cookie session
  curl -c cookie.txt -X POST http://localhost:3000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"username":"lop12d","password":"kyyeu12d"}'

  # Thêm thành viên (avatar là URL ảnh đã upload, có thể bỏ trống)
  curl -b cookie.txt -X POST http://localhost:3000/api/members \
    -H "Content-Type: application/json" \
    -d '{"name":"Bạn Mới","nickname":"","quote":"","bio":""}'
  ```

- **Sửa seed** (cho đợt nạp hàng loạt): mở `prisma/seed.ts`, thêm avatar vào `public/seed/avatars/`,
  cập nhật `NAME_MAP` trong phần xử lý ảnh, chạy lại `npm run db:seed`.

### Sửa hồ sơ một người

Bấm card người đó trong **Our People** → trong modal bấm **"Sửa hồ sơ"** → sửa tên / biệt danh /
mô tả / câu nói / đổi ảnh đại diện → **Lưu**. Ai đã đăng nhập cũng sửa được hồ sơ của bất kỳ ai.

## 3. Thêm ảnh cá nhân cho một người

Trong modal thành viên bấm **"Thêm ảnh cho bạn này"** → kéo thả/chọn nhiều ảnh →
viết caption từng ảnh → **Tải lên**. Ảnh hiện ngay trong lưới, không cần reload.

## 4. Đổi ảnh tập thể (nền Hero)

Đăng nhập → bấm **"Sửa thông tin lớp"** (góc dưới trái) → mục **"Ảnh tập thể (hero trang chủ)"**
→ **"Đổi ảnh tập thể"** → chọn ảnh → **Lưu**. Ảnh mới thay ngay nền Hero (và ảnh OG khi chia sẻ).
Ảnh cũ trong storage vẫn còn (không tự xoá).

## 5. Đổi logo lớp

Đăng nhập → **"Sửa thông tin lớp"** → **"Đổi logo lớp"** → chọn ảnh → **Lưu**.
Muốn bỏ logo thì bấm *"bỏ logo"* rồi Lưu.

## 6. Đổi tên lớp / trường / năm học

Đăng nhập → **"Sửa thông tin lớp"** → sửa các ô → **Lưu**. Các chỗ (navbar, hero,
tiêu đề tab, footer, ảnh OG khi chia sẻ) tự cập nhật theo.

## 7. Thêm mốc "Our Story"

Đăng nhập → cuối timeline bấm **"＋ Thêm mốc"** → chọn ngày + tiêu đề + mô tả → **Thêm mốc**.
Hover từng mốc (đã đăng nhập) có nút *sửa* / *×*.

## 8. Gửi lời nhắn (Guestbook)

Đăng nhập → **"＋ Gửi lời nhắn"** → viết + nhập tên → **Gửi**. Thẻ mới dán ngay lên tường.
Chưa đăng nhập mà bấm sẽ được nhắc đăng nhập.

## 9. Thêm ảnh Gallery chung

Đăng nhập → nút nổi **"＋ Thêm ảnh"** (góc dưới phải) → kéo thả nhiều ảnh →
caption từng ảnh + **tên người gửi** → **Tải lên**. Ảnh mới hiện ngay trong lưới masonry,
kèm chữ *"bởi [tên]"* khi chạm vào ảnh.

---

## Cấu trúc ảnh seed

| File | Vai trò |
| --- | --- |
| `prisma/seed-images.json` | Danh sách 37 bạn: key, tên hiển thị, đường dẫn ảnh, blurDataURL |
| `public/seed/avatars/*.jpg` | Ảnh id card đã nén (~760px, ~90KB/ảnh) |

Muốn thay ảnh đại diện hàng loạt: ghi đè file trong `public/seed/avatars/` (giữ nguyên tên file)
rồi chạy lại `npm run db:seed`.
