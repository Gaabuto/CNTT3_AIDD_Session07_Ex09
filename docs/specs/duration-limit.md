# Spec: Giới hạn thời lượng một lịch

## Vấn đề
Có người giữ phòng cả ngày rồi chỉ dùng một tiếng.

## Phạm vi
- Làm:
  - Giới hạn thời lượng áp dụng khi **đặt mới** và khi **đổi giờ**.
  - Phòng Mai được đặt tối đa 4 giờ cho mỗi lịch.
  - Hai phòng còn lại được đặt tối đa 2 giờ cho mỗi lịch.
  - Mọi phòng vẫn giữ mức tối thiểu 15 phút cho mỗi lịch.
- Không làm:
  - Không áp dụng hạn mức theo người.
  - Không thay đổi, rút ngắn, kéo dài hoặc xóa các lịch đã đặt trước khi thay đổi quy định.

## Hành vi
- Một lịch đặt mới hoặc đổi giờ phải nằm trong khoảng từ 15 phút đến mức tối đa của phòng.
- Phòng Mai:
  - Thời lượng hợp lệ: từ 15 phút đến 4 giờ.
- Hai phòng còn lại:
  - Thời lượng hợp lệ: từ 15 phút đến 2 giờ.
- Nếu thời lượng quá ngắn hoặc vượt mức tối đa của phòng thì không lưu thay đổi và hiển thị thông báo rõ giới hạn áp dụng cho phòng đó.
- Khi đổi giờ, API phải giữ nguyên lịch cũ nếu yêu cầu đổi giờ bị từ chối.
- Các lịch đã đặt trước khi quy định mới có hiệu lực không bị tự động sửa dù thời lượng của lịch đó hiện vượt mức tối đa mới của phòng.
- Quy tắc ngoại lệ về lịch cũ dài hơn mức tối đa:
  - Lịch cũ vẫn được giữ nguyên và không được tự động rút ngắn.
  - Khi có yêu cầu đổi giờ, lần đổi giờ tiếp theo vẫn phải tuân thủ mức tối đa hiện tại của phòng; mức tối đa mới không làm thay đổi dữ liệu lịch cũ.
  - Ví dụ: nếu một lịch đã đặt trước đó của Phòng Mai dài 5 giờ, lịch này giữ nguyên; nếu người dùng đổi giờ lịch đó thành 09:00-14:00 (5 giờ) thì bị từ chối, còn đổi thành 09:00-13:00 (4 giờ) thì mới được xem xét theo các quy tắc đổi giờ hiện có.

## Tiêu chí nghiệm thu
1. Mức tối đa theo phòng:
   - Với Phòng Mai, đặt 09:00-13:00 (4 giờ) thành công.
   - Với Phòng Mai, đặt 09:00-13:01 (4 giờ 1 phút) bị từ chối.
   - Với mỗi phòng còn lại, đặt 09:00-11:00 (2 giờ) thành công.
   - Với mỗi phòng còn lại, đặt 09:00-11:01 (2 giờ 1 phút) bị từ chối.
2. Mức tối thiểu:
   - Với một phòng bất kỳ, đặt 09:00-09:15 (15 phút) thành công.
   - Với một phòng bất kỳ, đặt 09:00-09:14 (14 phút) bị từ chối.
3. Đổi giờ lịch hiện có tại một trong hai phòng không phải Phòng Mai thành 08:00-12:00 (4 giờ) bị từ chối và lịch cũ giữ nguyên.
4. Đổi giờ lịch hiện có tại Phòng Mai thành 08:00-12:00 (4 giờ) được xử lý theo quy tắc đặt/đổi giờ bình thường; chỉ thay thế lịch cũ khi thời lượng 4 giờ hợp lệ và không vi phạm điều kiện khác.
5. Mức tối thiểu và tối đa vẫn được kiểm tra khi đổi giờ, không chỉ khi đặt mới.
6. Lịch đã đặt trước khi quy định mới được áp dụng phải giữ nguyên bản ghi hiện có; không có tác động rút ngắn hoặc cập nhật do migration/quy tắc mới.
