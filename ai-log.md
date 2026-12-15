# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 — sửa spec | “Edit only `ex09/app/docs/specs/duration-limit.md` based on `ex09/app/docs/change-request.md`. Required sequence context: old behavior has been tested; old acceptance results were 1 (120m success/121m rejected) PASS, 2 (15m success/14m rejected) PASS, 3 (rescheduling an existing booking to 08:00-12:00) FAIL: API accepted and replaced old booking. New request: Phòng Mai maximum 4 hours; the other two rooms stay at 2 hours; existing bookings must not be changed. Preserve the existing 15-minute minimum unless the request explicitly says otherwise. Add at least one explicitly stated edge-case decision not specified in the request: existing bookings longer than the new room-specific cap remain as-is, but any subsequent reschedule must satisfy the current cap for that room (do not silently alter records). Update spec with clear scope, behavior, and testable acceptance criteria including the test from failed baseline. Keep changes confined to the spec file; do not edit plans or source. Follow Vietnamese text/style. Report the exact file changed and a short summary.” | Agent cập nhật spec, nêu giới hạn từng phòng, lịch cũ dài hơn giới hạn được giữ nguyên nhưng đổi giờ sau đó phải theo giới hạn hiện tại. | Đọc lại spec; xác nhận có phạm vi, hành vi và tiêu chí nghiệm thu cho đặt mới, đổi giờ, lịch cũ dài 5 giờ; đối chiếu tin nhắn trong `docs/change-request.md`. |
| 2 — triển khai | “Implement the changed behavior in `ex09/app` using the already revised `docs/specs/duration-limit.md` and `docs/plans/duration-limit.md`. The strict workflow has already been followed: baseline tests showed old criteria 1 and 2 PASS, criterion 3 FAIL because reschedule to 08:00-12:00 at Phòng Sen returned 200, canceled old booking, and inserted a replacement. Do not edit the spec or plan. Requirements: all rooms minimum 15 minutes; Phòng Mai maximum 4 hours; Phòng Sen and Phòng Trúc maximum 2 hours; enforce for both POST new booking and PATCH reschedule; an invalid reschedule must leave existing booking active and unchanged; existing bookings must not be changed automatically, while future reschedules use current limits; Vietnamese clear limit errors. Existing data maps IDs 1=Phòng Sen, 2=Phòng Trúc, 3=Phòng Mai. Keep changes surgical and follow current patterns. You may edit implementation source only. Validate with the smallest relevant build/test available and report changed files and exact validation. Do not commit.” | Không có nội dung trả về và agent không thay đổi source. | Sau khi agent hoàn tất, đọc lại `server/duration.js` và `server/index.js`; hai file vẫn theo quy tắc cũ. Tự sửa trực tiếp theo plan và chạy API/build để kiểm chứng. |

## 2. Quyết định đã chốt

| Tình huống | Bạn chọn | Lý do |
|---|---|---|
| Lịch cũ đã dài hơn mức tối đa mới | Giữ nguyên bản ghi; không tự rút ngắn. Nếu người dùng đổi giờ sau này, yêu cầu mới phải nằm trong hạn mức hiện hành của phòng. | Tin nhắn nói không đụng vào lịch đã đặt; quy tắc đổi giờ cần rõ ràng và nhất quán với giới hạn hiện tại. |
| Mức tối thiểu sau thay đổi | Giữ tối thiểu 15 phút cho mọi phòng. | Tin nhắn chỉ thay đổi hạn mức tối đa, không đề cập thay đổi tối thiểu của spec cũ. |

## 3. Một chỗ agent làm lệch, làm thiếu hoặc tự đoán

- Lệch gì: Agent triển khai không trả kết quả và không sửa source; các file vẫn giữ giới hạn 2 giờ chung và API đổi giờ chưa kiểm tra thời lượng.
- Phát hiện bằng cách nào: Đọc lại `server/duration.js` và `server/index.js` ngay sau khi agent hoàn tất.
- Đã xử lý và kiểm lại ra sao: Tự truyền mã phòng vào kiểm tra thời lượng và kiểm tra trước transaction đổi lịch. API xác nhận Mai 4 giờ được chấp nhận; Sen 2 giờ 1 phút và 4 giờ bị từ chối, lịch 09:00–10:00 vẫn hoạt động; lịch Mai cũ 5 giờ cũng được giữ nguyên và từ chối khi đổi thành 5 giờ. `npm run build` thành công.
