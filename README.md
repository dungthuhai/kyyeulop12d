# 📘 Kỷ Yếu Lớp — Sky Blue & White

Nơi lưu giữ ảnh và kỷ niệm của cả lớp — làm bằng Next.js và cả tình cảm.

Trang web dạng **single-page scroll** theo phong cách **Modern Editorial + Nostalgic Yearbook**, bảng màu **Sky Blue & White**:

| Màu | Hex | Dùng cho |
| --- | --- | --- |
| Sky Blue | `#8EBBD9` | nhấn chính, chấm timeline, logo nền login |
| Cloud Blue | `#EAF4FA` | nền các section sáng |
| White | `#FFFFFF` | nền chính, thẻ ảnh |
| Deep Ocean | `#24445B` | chữ chính, nút, footer |
| Soft Blue | `#C6DDEC` | viền, đường kẻ |
| Cloud Grey | `#A7B9C8` | chữ phụ |

Typography (cả 3 font đều có subset **tiếng Việt** trên Google Fonts):

- **Playfair Display** — heading (chất tạp chí editorial)
- **Great Vibes** — chữ viết tay (tiêu đề hero, tên thành viên, lưu bút)
- **Be Vietnam Pro** — nội dung, UI, nút

## 📄 Các section (theo thứ tự cuộn)

1. **Hero** — ảnh tập thể **full screen 100vw × 100svh** làm nền. Navbar trong suốt tối giản, tiêu đề viết tay trắng phía trên giữa + hai dòng thơ, chỉ dẫn **SCROLL TO EXPLORE** cuối trang, gradient rất nhẹ để chữ luôn đọc được, parallax nhẹ (tắt khi `prefers-reduced-motion`).
   - **Không cắt mất ai**: ảnh tập thể hiện tại là ảnh studio 3:2 landscape, đã **cắt 5.5% đáy (watermark)** trước khi upload. Sau cắt, khuôn mặt nằm ~66–82% chiều cao, chân kết thúc ~99% — màn ngang dùng `cover` **neo đáy** (`object-position: 50% 100%`, chỉ cắt bầu trời phía trên), màn dọc hẹp hơn 3:2 dùng `contain` (đủ cả lớp, khoảng trống lấp bằng chính ảnh đó ở chế độ blur).
2. **We Made These Memories** — nền Cloud Blue, giới thiệu ngắn về lớp, 3 ảnh editorial (1 lớn + 2 nhỏ so le nhịp, đánh số trang 01/02/03) chuyển tiếp mượt từ Hero.
3. **Our Story** — timeline dọc, chấm Sky Blue sáng lên khi vào viewport.
4. **Our People** — lưới thẻ thành viên (37 bạn); ảnh id card hiển thị **đúng tỉ lệ gốc 3:2** (`aspect-[2014/1277]`, không bị crop hai bên như khi ép vuông). Bấm mở **modal chi tiết** với lưới ảnh cá nhân riêng, quote, nút ← → chuyển người.
5. **Gallery** — masonry (CSS columns), hover nhẹ, bấm mở lightbox (Esc / nền / ×).
6. **Guestbook** — sổ lưu bút: thẻ trắng xoay nhẹ có chủ ý, chữ Great Vibes, ký tên Sky Blue.
7. **Final Chapter** — footer Deep Ocean: "Hẹn gặp lại, [tên lớp]!" + nút Về đầu.

Trang riêng **`/everyday` — Everyday Memories (Những ngày bình thường)** — album ảnh cộng đồng
cho khoảnh khắc đời thường (khác album kỷ yếu chọn lọc ở trang chủ):

- Đăng ảnh: kéo thả / chọn nhiều ảnh, caption + danh mục; sau gửi vào **chờ duyệt**.
- Tương tác: **thả tim** (1 lượt/người/ảnh), **bình luận** (xoá được của mình), **báo cáo**.
- Bộ lọc: danh mục / người đăng / tìm kiếm / mới–cũ; masonry giữ đúng tỉ lệ gốc;
  infinite scroll; skeleton + empty + error state.
- Lightbox: ← → bàn phím, vuốt mobile, panel bình luận, sửa/xoá ảnh của mình.
- Identity "Bạn là ai?" chọn 1 lần, lưu localStorage — dùng cho like/comment/report.
- **`/everyday/admin`** (tài khoản BQP, env `ADMIN_USERNAME/ADMIN_PASSWORD`):
  duyệt / từ chối kèm lý do / ẩn / hiện lại / xoá ảnh, xử lý báo cáo, quản lý danh mục.
- Phân quyền API: guest chỉ thấy ảnh APPROVED; đăng nhập mới like/comment/report;
  PENDING/REJECTED/HIDDEN chỉ admin xem được; sửa/xoá chỉ chủ ảnh hoặc admin.

Hiệu ứng: scroll reveal (fade + nhích 20px), image reveal kiểu "bóc màn" (clip-path), fade transition, smooth scrolling — **không lạm dụng**, và toàn bộ tôn trọng `prefers-reduced-motion`. Mobile có **menu drawer** trượt từ phải; không tràn ngang ở 375px (đã kiểm).

**Mọi người trong lớp dùng CHUNG một tài khoản** để đăng nhập — không có đăng ký, không tài khoản riêng. Ai đăng nhập cũng có quyền như nhau: thêm/sửa ảnh, hồ sơ, mốc thời gian, lời nhắn, đổi ảnh tập thể & logo (tất cả qua **Sửa thông tin lớp**).

## 🛠 Stack

| Thành phần | Công nghệ |
| --- | --- |
| Framework | Next.js 14 (App Router) + TypeScript |
| UI | Tailwind CSS + Framer Motion |
| Database | PostgreSQL qua Prisma ORM |
| Lưu ảnh | Supabase Storage (production) hoặc local `.data/uploads` (dev) |
| Auth | 1 tài khoản chung (env) + cookie httpOnly ký HMAC-SHA256, hết hạn 30 ngày |
| Deploy | Vercel |

## 🚀 Chạy dự án (dev)

```bash
# 1. Cài dependencies
npm install

# 2. Tạo file .env từ mẫu rồi sửa giá trị (xem bảng biến bên dưới)
cp .env.example .env

# 3. Tạo schema trong PostgreSQL
npm run db:push

# 4. Nạp dữ liệu mẫu (37 thành viên lớp 12D kèm ảnh, 5 mốc timeline, 4 lời nhắn)
npm run db:seed

# 5. Chạy
npm run dev
# → http://localhost:3000
```

## 🔑 Biến môi trường (.env)

| Biến | Bắt buộc | Ý nghĩa |
| --- | --- | --- |
| `DATABASE_URL` | ✅ | Chuỗi kết nối PostgreSQL, vd `postgresql://user:pass@localhost:5432/kyyeu` |
| `NEXTAUTH_SECRET` | ✅ | Khóa bí mật để ký session cookie. Sinh bằng `openssl rand -base64 32` |
| `NEXTAUTH_URL` | ✅ | URL gốc của site, vd `http://localhost:3000` (production: `https://ten-mien.vercel.app`) |
| `CLASS_USERNAME` | ✅ | Tên đăng nhập **dùng chung** của cả lớp |
| `CLASS_PASSWORD` | ✅ | Mật khẩu **dùng chung** của cả lớp |
| `STORAGE_DRIVER` | ⬜ | `supabase` hoặc bỏ trống (= lưu local `.data/uploads`) |
| `STORAGE_SUPABASE_URL` | ⬜ | Project URL của Supabase, vd `https://xxxx.supabase.co` |
| `STORAGE_SUPABASE_SERVICE_KEY` | ⬜ | `service_role` key (Settings → API) |
| `STORAGE_SUPABASE_BUCKET` | ⬜ | Tên bucket public, mặc định `ky-yeu` |

### 🔐 Đổi tài khoản dùng chung

Tài khoản lớp nằm **hoàn toàn trong biến môi trường**, không lưu trong database:

- **Local**: sửa `CLASS_USERNAME` / `CLASS_PASSWORD` trong file `.env`, restart `npm run dev`.
- **Vercel**: vào *Project → Settings → Environment Variables*, sửa 2 biến trên rồi **Redeploy**. Mọi session cũ vẫn còn hiệu lực đến khi hết hạn (30 ngày) — muốn đá hết mọi người ra thì đổi luôn `NEXTAUTH_SECRET`.

Tài khoản **BQP admin** (kiểm duyệt Everyday Memories) nằm ở `ADMIN_USERNAME` / `ADMIN_PASSWORD`
(trong `.env` / Vercel env) — đăng nhập bằng nó sẽ thấy thêm link **Kiểm duyệt** trên navbar.

## ☁️ Deploy lên Vercel

1. Đẩy code lên GitHub rồi **Import Project** trên Vercel.
2. Tạo database PostgreSQL (dùng [Supabase](https://supabase.com) hoặc Neon — đều có tier free).
3. Tạo **bucket Storage public** trên Supabase (vd `ky-yeu`) — *bắt buộc khi deploy Vercel* vì filesystem Vercel chỉ đọc.
4. Trên Vercel → *Settings → Environment Variables*, thêm đủ: `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `CLASS_USERNAME`, `CLASS_PASSWORD`, `STORAGE_DRIVER=supabase`, `STORAGE_SUPABASE_URL`, `STORAGE_SUPABASE_SERVICE_KEY`, `STORAGE_SUPABASE_BUCKET`.
5. Chạy schema + seed cho DB production:

   ```bash
   # máy local, trỏ DATABASE_URL sang DB production
   DATABASE_URL="postgresql://...supabase..." npm run db:push
   DATABASE_URL="postgresql://...supabase..." npm run db:seed
   ```

6. Deploy. Xong! 🎉

## 📡 API

| Route | Method | Session | Chức năng |
| --- | --- | --- | --- |
| `/api/auth/login` | POST | – | Đăng nhập (so với env), set cookie httpOnly |
| `/api/auth/logout` | POST | – | Đăng xuất, xoá cookie |
| `/api/auth/session` | GET | – | Trạng thái đăng nhập + isAdmin |
| `/api/upload` | POST | ✅ | Upload 1 ảnh lên Storage, trả URL |
| `/api/photos` | GET / POST | POST ✅ | Ảnh gallery lớp |
| `/api/photos/:id` | PATCH / DELETE | ✅ | Sửa caption / xoá ảnh |
| `/api/everyday/photos` | GET / POST | POST ✅ | Ảnh Everyday (APPROVED public; MINE của mình; ALL admin) + lọc/tìm/sort/phân trang |
| `/api/everyday/photos/:id` | PATCH / DELETE | ✅ | Sửa caption, đổi danh mục; admin: duyệt/từ chối/ẩn/hiện; xoá (chủ ảnh/admin) |
| `/api/everyday/photos/:id/like` | POST | ✅ | Thả tim / bỏ tim (unique 1 lượt/người) |
| `/api/everyday/photos/:id/comments` | GET / POST | POST ✅ | Bình luận (GET public) |
| `/api/everyday/photos/:id/comments/:cid` | DELETE | ✅ | Xoá bình luận (tác giả hoặc admin) |
| `/api/everyday/reports` | GET / POST / PATCH | admin GET/PATCH | Báo cáo ảnh; admin xử lý (kèm ẩn/từ chối/duyệt) |
| `/api/everyday/categories` | GET / POST | POST admin | Danh mục ảnh (GET public) |
| `/api/members` | GET / POST | POST ✅ | Danh sách / thêm thành viên |
| `/api/members/:id` | GET / PATCH / DELETE | PATCH/DELETE ✅ | Xem / sửa / xoá thành viên |
| `/api/members/:id/photos` | GET / POST | POST ✅ | Ảnh cá nhân của thành viên |
| `/api/members/:id/photos/:photoId` | PATCH / DELETE | ✅ | Sửa / xoá 1 ảnh cá nhân |
| `/api/timeline` | GET / POST | POST ✅ | Mốc "Our Story" |
| `/api/timeline/:id` | PATCH / DELETE | ✅ | Sửa / xoá mốc |
| `/api/wishes` | GET / POST | POST ✅ | Lời nhắn Guestbook |
| `/api/wishes/:id` | DELETE | ✅ | Xoá lời nhắn |
| `/api/settings` | GET / PATCH | PATCH ✅ | Tên lớp, năm học, ảnh tập thể, logo |

Mọi request ghi (POST/PATCH/DELETE) nếu thiếu session hợp lệ đều nhận `401`.

## 🗄 Data model (Prisma)

- **Member** — id, name, nickname, quote, bio, avatar, avatarBlur, order
- **MemberPhoto** — id, url, blur, caption, memberId, createdAt
- **ClassPhoto** — id, url, blur, caption, uploadedBy, createdAt
- **TimelineEvent** — id, date, title, desc, order
- **Wish** — id, text, author, createdAt
- **Setting** — key, value (className, schoolName, schoolYear, classPhotoUrl, classPhotoBlur, logoUrl, logoBlur)

## 🖼 Ảnh & hiệu năng

- Ảnh upload được **nén client-side** bằng `browser-image-compression` (≤ 2MB, tối đa 2200px, jpg/png/webp) trước khi gửi.
- Hiển thị bằng `next/image` + **blur placeholder** (data URL 12px sinh lúc upload, lưu kèm record).
- Lazy load mặc định; ảnh hero `priority`.
- Mobile-first, đã kiểm tra trên màn 375px (không tràn ngang) và desktop 1280px.

## 📂 Cấu trúc thư mục chính

```
prisma/schema.prisma      # Data model
prisma/seed.ts            # Seed: 37 thành viên 12D + 5 mốc + 4 lời nhắn
prisma/seed-images.json   # Danh sách ảnh seed (kèm blur)
public/seed/avatars/      # 37 ảnh id card (avatar thành viên)
src/app/                  # App Router: trang chủ, /login, toàn bộ /api/*
src/components/           # Hero, Navbar, sections, modals, lightbox, toast
src/lib/                  # prisma client, auth (HMAC), storage (local/supabase), utils
```

Xem thêm **[SEED.md](./SEED.md)** để biết cách thêm thành viên, đổi ảnh tập thể, đổi logo, đổi thông tin lớp.

## ⚠️ Đánh đổi an toàn minh bạch

- Vì cả lớp dùng chung 1 tài khoản nên **ai cũng sửa/xoá được mọi thứ** (kể cả hồ sơ của bạn khác). Đây là chấp nhận có chủ ý để giữ dự án đơn giản — kỷ yếu là của chung, tin nhau là chính 😄
- Không nên dùng `CLASS_PASSWORD` trùng mật khẩu nào khác của lớp.
