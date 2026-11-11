desktop/CoverDesktop.js	Tạo bìa thiệp riêng cho màn hình desktop.
desktop/InvitationDesktop.js	Tạo nội dung thiệp riêng cho màn hình desktop.
mobile/CoverMobile.js	Tạo bìa thiệp riêng cho điện thoại và màn hình dọc.
mobile/InvitationMobile.js	Tạo nội dung thiệp riêng cho điện thoại và màn hình dọc.
AudioPlayer.js	Điều khiển nhạc nền, thanh tua, âm lượng và tự giảm nhạc nền khi phát lời chúc thoại.
invitation.js	Lưu người gửi, ngày giờ, địa điểm, nội dung và đường dẫn ảnh/nhạc dùng chung.
recipients.js	Lưu tên, cách xưng hô, lời nhắn và đường dẫn ghi âm của từng người nhận.
main.js	Đọc mã người nhận từ URL (?to=anh-dang), chọn giao diện desktop/mobile theo CSS, kết nối hai màn hình và điều khiển âm thanh.

Ảnh hiện có trong `public/image/` gồm hai nhóm desktop/mobile. Mobile dùng `background_landscape.png`, `hutech-buiding-mobile1.png`/`hutech-buiding-mobile2.png`, `cap_grad_3d.png`, `btn_mo_thiep.png`, `divider_cap.png`, `footer_waves_flowers.png` (ảnh phối dự phòng), `ribbon.png`, `daisy-flowers-left.png`/`daisy-flowers-right.png`, `icon_calendar.png`, `icon_location.png`, `signature_trantrong_name.png.png`, `petals_v2_*.png` và `music_icon.png`. Desktop tiếp tục dùng nền ghép và các ảnh riêng cũ. Nhạc nền dùng `public/audio/background.mp3`. Ghi âm Anh Đăng gốc là AAC/MP4 trong `public/audio/voice/anh-dang.m4a`; bản MP3 tương thích trình duyệt được lưu tại `public/audio/voice/anh-dang.mp3`. Mở lời mời cá nhân hóa bằng URL dạng `/?to=anh-dang`.

Đối chiếu giao diện tham khảo (05/11/2026):
- Đã có: nền trời, tòa nhà, hoa cúc, dải ribbon xanh-vàng, logo HUTECH, mũ tốt nghiệp, nút mở thiệp, icon lịch/địa điểm và ảnh chữ ký.
- Đã dựng bằng code: hai trạng thái trước/sau khi mở; nút mở và nút quay lại trang bìa; biểu tượng lịch/địa điểm/âm nhạc; chữ ký chữ viết tay và mũ tốt nghiệp vector. Bố cục desktop và mobile được tách thành các component riêng trong `src/components/desktop/` và `src/components/mobile/`; CSS dùng breakpoint để chỉ hiện đúng phiên bản theo tỷ lệ màn hình.
- Mobile được căn riêng theo ảnh mẫu bằng bộ ảnh mobile mới: bìa xếp logo/mũ/tiêu đề/dải trang trí/nút mở phía trên, phối tòa nhà và ribbon/hoa ở đáy; trang nội dung đặt tòa nhà phía phải, thông tin sự kiện, lời nhắn và ảnh chữ ký ở giữa, player ngang sát đáy.
- Âm thanh: nhạc nền và voice chỉ phát khi nội dung thiệp đang mở; quay về bìa sẽ dừng và tua lại cả hai. Voice bắt đầu sau 3 giây kể từ khi nhạc nền phát. Icon `music_icon.png` mở bảng điều khiển dọc; trên mobile icon chỉ hiện ở trang nội dung, không hiện trên bìa. Player nhỏ ở đáy có nút phát/tạm dừng, thanh tua và nút mở chỉnh âm lượng. Các điều khiển chỉ tác động nhạc nền. Voice của người nhận tự phát; nhạc nền giảm âm lượng khi voice phát và tăng lại khi voice kết thúc.
- Chỉnh âm lượng mặc định trong `src/config/invitation.js`, mục `audio`: `backgroundVolume` là âm lượng nhạc nền (0–1, hiện 0.45), `backgroundVolumeDuringVoice` là âm lượng nền khi voice phát (0–1, hiện 0.1), `voiceVolume` là âm lượng lời chúc thoại (0–1, hiện 1). Người xem cũng có thể kéo thanh âm lượng trong trình phát để chỉnh riêng nhạc nền; mức tùy chỉnh có hiệu lực tới khi tải lại trang.
- Cần bổ sung để khớp ảnh hơn: font viết tay dạng WOFF2 có quyền sử dụng nếu muốn tiêu đề HTML giống tuyệt đối; hiện trang mobile đã dùng ảnh chữ ký cung cấp và font hệ thống cho các phần chữ còn lại.