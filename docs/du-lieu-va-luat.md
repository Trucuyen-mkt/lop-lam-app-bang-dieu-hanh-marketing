# Dữ liệu và luật tính

## Nguồn dữ liệu

| Nguồn | Lấy gì | Khi nào |
|---|---|---|
| Meta Ads | chi phí, hiển thị, bình luận, inbox, trạng thái ad | mỗi sáng (tới hết hôm qua) |
| TikTok Ads | như trên | mỗi sáng |
| Fanpage / TikTok | số từng bài tự nhiên | mỗi sáng |
| Phần mềm hội thoại (inbox) | hội thoại, nhãn rác, ad nguồn | mỗi sáng |
| Phần mềm bán hàng / CRM | khách đến, khách mua, thực thu | mỗi sáng |
| Nhập tay trên web | mã tư liệu, phiếu Plan & Brief, việc, đơn trừ | khi dùng |

## Bảng dữ liệu chính (dự kiến)

- `thuong_hieu`, `khu_vuc`, `dich_vu`, `pheu`
- `tai_khoan_ads`, `chien_dich`, `nhom_qc`, `quang_cao` (ad), `chi_so_ads_ngay`
- `ma_tu_lieu` (thuộc tính nội dung 5 chiều), `quang_cao_ma_tu_lieu`
- `hoi_thoai` (đã ẩn danh), `khach` (chỉ lưu mã băm số điện thoại), `luot_den`, `don_hang`
- `bai_dang`, `chi_so_bai`
- `phieu_plan_brief`, `lich_dang_page`
- `viec`, `viec_con`, `duyet`, `don_tru_hieu_suat`, `lich_lam_viec`
- `nguoi_dung`, `vai_tro`, `quyen_man`
- `luat` (Sổ luật), `bao_loi`

## Quy tắc đặt tên quảng cáo (ví dụ)

`NGUOI_DICHVU.DANGBAI-NGAYTHANGNAM_LOAI_NGUON_DINHDANG` — web tách tên ad ra người chạy, dịch vụ, dạng bài, ngày lên để tự gộp nhóm, không phải nhập tay.

## Luật tính chính

- **Khách mới**: lần đầu tới trong đời (so khớp theo số điện thoại đã chuẩn hoá). Đếm theo **số người**, không theo số lượt.
- **Kỳ**: chi phí xếp theo ngày chi; doanh thu xếp theo ngày khách trả tiền.
- **Hai loại thực thu**: *Thực thu KH mới* (cùng tập với Khách đến mới) và *Thực thu toàn bộ* (mới + cũ, mẫu số của %CP/Thu).
- **Tháng chưa chín**: doanh thu về trễ; tháng gần nhất cần chờ N tháng mới đọc ROAS chắc.
- **Nhóm A / B / C**: A = khách truy được về quảng cáo cụ thể; B = tự nhắn / ad lạ; C = không thấy hội thoại. ROAS từng mẫu quảng cáo chỉ tính nhóm A.
- **ROAS** = thực thu ÷ chi phí; **ACOS** = chi phí ÷ thực thu; **CAC** = chi phí ÷ khách mua mới.
- **Màu ô ROAS**: theo ngưỡng cấu hình trong Thiết lập hệ thống.
- **Phễu** có 2 loại: phễu của quảng cáo (theo tên ad) và phễu sale khai — báo cáo ưu tiên phễu của quảng cáo.
- **So cùng kỳ**: luỹ kế từ mùng 1 tới cùng ngày N ở mỗi tháng.
- **Hiệu suất tuần** = giờ việc đã duyệt ÷ (giờ làm theo lịch − giờ đơn trừ đã duyệt); 8 giờ = 1 ngày.
