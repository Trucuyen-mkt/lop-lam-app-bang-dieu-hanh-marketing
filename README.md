# Bảng điều hành Marketing

Web app cá nhân giúp một người làm **Digital Ads + Content** theo dõi hiệu quả quảng cáo, lên kế hoạch bài đăng, đặt việc cho các phòng (Design / Media / Content) và tự đo hiệu suất làm việc — gom vào một chỗ thay vì nhiều file Excel.

> Đang làm: **bước 1 — khung app** (thư mục [`web/`](web)). Đăng nhập bằng tài khoản mẫu, menu trái theo quyền, chế độ sáng/tối, bảng dữ liệu dùng chung, màn mẫu *Hiệu quả quảng cáo* chạy bằng số giả.
> Mọi tên, số liệu trong kho đều là ví dụ minh hoạ, không phải dữ liệu thật.

## Chạy thử trên máy

Cần Node.js 20 trở lên.

```bash
cd web
npm install
npm run dev
```

Mở http://localhost:3000, chọn một tài khoản mẫu (Nhân viên Ads, Nhân viên Content hoặc Quản lý).

## Ai dùng

| Vai trò | Dùng để |
|---|---|
| Nhân viên chạy ads | Xem ROAS từng quảng cáo, nhận gợi ý Tăng / Giảm / Tắt, lên brief bài ads |
| Nhân viên content | Lên plan bài fanpage, gửi order cho Design/Media, lên lịch đăng |
| Trưởng nhóm / quản lý | Duyệt bài, duyệt kết quả việc, xem KPI và hiệu suất cả nhóm |

## Các nhóm chức năng

1. **Digital Ads** — báo cáo tuần, hiệu quả quảng cáo (ROAS), bảng điều khiển ads, báo cáo tháng, phân tích khách / phễu, so cùng kỳ, đối soát chi, KPI & thưởng, mã tư liệu.
2. **Content** — Content ads (insight từ chat khách), nội dung tự nhiên (số từng bài), Plan & Brief bài đăng, lên lịch đăng fanpage, kho buổi quay.
3. **Công việc** — việc của tôi, bảng việc (bảng / lịch / thẻ), order & giao việc, duyệt kết quả, hiệu suất tuần, đơn trừ hiệu suất, quỹ giờ còn dư.
4. **Hệ thống** — lịch làm việc năm, sổ luật (giải thích cách tính từng chỉ số), báo lỗi / góp ý kèm ảnh chụp màn hình, chế độ sáng/tối, phân quyền theo màn.

Chi tiết từng màn: [docs/chuc-nang.md](docs/chuc-nang.md)
Dữ liệu và cách tính: [docs/du-lieu-va-luat.md](docs/du-lieu-va-luat.md)
Lộ trình làm: [docs/lo-trinh.md](docs/lo-trinh.md)

## Nguyên tắc thiết kế

- **Một con số — một cách tính.** Mọi màn dùng chung một truy vấn cho cùng chỉ số, để hai màn không bao giờ ra hai số khác nhau.
- **Giải thích ngay trên màn.** Mỗi màn có ô "Cách đọc màn này"; mỗi chỉ số dẫn về Sổ luật.
- **Báo độ tin cậy của số.** Hiện giờ cập nhật, dữ liệu đã đủ ngày chưa, tháng đã "chín" chưa (doanh thu về trễ).
- **Bảng kiểu Excel.** Tuỳ chỉnh cột, kéo rộng cột, lọc theo cột, sắp xếp, xuất bảng.
- **Lọc chung trên đầu màn:** thương hiệu, khoảng thời gian, khu vực, nhân sự, phễu / dịch vụ.

## Công nghệ dự kiến

- Giao diện: Next.js (React) + Tailwind CSS, biểu đồ bằng Recharts
- Dữ liệu: PostgreSQL (Supabase) — đăng nhập và phân quyền theo vai trò
- Nạp số tự động mỗi sáng: Meta Marketing API, TikTok Ads API (chạy theo lịch)
- Đưa lên mạng: Vercel

## Bảo mật

Không đưa lên kho: tệp `.env`, khoá API / token, khoá SSH, tệp xuất danh sách khách (CSV, Excel). Xem [.gitignore](.gitignore).
