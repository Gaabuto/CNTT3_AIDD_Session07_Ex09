# Plan: Giới hạn thời lượng theo phòng

| Task | File sẽ sửa | Kết quả mong đợi | Cách kiểm |
|---|---|---|---|
| 1 | `server/duration.js` | Giữ mức tối thiểu 15 phút; xác định tối đa 4 giờ cho Phòng Mai và 2 giờ cho Phòng Sen/Phòng Trúc; thông báo lỗi nêu đúng giới hạn phòng | Kiểm tra 14, 15, 120, 121, 240 và 241 phút ở từng mức phù hợp |
| 2 | `server/index.js` | Kiểm tra giới hạn theo phòng ở cả API đặt mới và đổi giờ; khi đổi giờ không đạt, không hủy/thay thế lịch cũ | Gửi request API đặt/đổi giờ, kiểm status, thông báo và dữ liệu lịch sau request |
| 3 | `server/index.js` (nếu cần), `src/BookingForm.jsx`, `src/MyBookings.jsx` (chỉ khi UI cần sửa) | Giao diện gửi đúng phòng; hiện lời báo giới hạn từ API; lịch cũ dài hơn giới hạn vẫn hiển thị và không bị sửa tự động | Kiểm tra đặt mới, đổi giờ bị từ chối, lịch cũ được giữ nguyên |
| 4 | Không sửa dữ liệu lịch cũ hoặc schema | Không có migration/chỉnh sửa tự động nào làm thay đổi lịch hiện hữu | So sánh bản ghi mẫu trước và sau; lịch cũ vẫn còn nguyên |
| 5 | Không sửa | Sản phẩm build được | `npm run build` |

## Việc cần sửa từ kiểm tra spec cũ

- Tiêu chí cũ 3 không đạt: API đổi giờ nhận lịch 4 giờ ở Phòng Sen, hủy lịch cũ và tạo lịch thay thế.
- Bổ sung kiểm tra thời lượng cho API đổi giờ trước khi bắt đầu transaction cập nhật/hủy lịch.
- Kiểm tra sau khi bị từ chối rằng bản ghi lịch đang hoạt động vẫn giữ nguyên giờ cũ.

## Thứ tự thực hiện

1. Cấu hình kiểm tra thời lượng theo phòng và mức tối thiểu chung.
2. Áp dụng cùng quy tắc cho đặt mới và đổi giờ.
3. Chạy các tiêu chí nghiệm thu trong spec mới: Mai 240/241 phút; Sen và Trúc 120/121 phút; mọi phòng 15/14 phút; đổi giờ 4 giờ bị từ chối ở Sen/Trúc nhưng được phép ở Mai nếu không xung đột.
4. Kiểm tra ngoại lệ lịch dài đã có: giữ nguyên bản ghi, nhưng lần đổi giờ tiếp theo không được vượt hạn mức hiện hành.
5. Build và xác nhận lịch cũ vẫn nguyên trạng khi request đổi giờ bị từ chối.
