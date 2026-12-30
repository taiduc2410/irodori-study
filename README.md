# Nihongo Study Studio — Irodori · Soumatome · Shinkanzen

Ứng dụng học tiếng Nhật cá nhân **không cần khóa API**, hỗ trợ học offline khi có tài liệu và giọng đọc trên máy, tích hợp 3 bộ giáo trình từ màn hình chọn sách trung tâm:

1. **Irodori Sơ cấp 2 (`irodori.html`)**: 18 bài hội thoại đời sống, 2.184 mục học theo bài, 447 bản ghi gốc có clip Nhật và Việt, thẻ ghi nhớ SRS 4 cấp độ, nghe nền khi tắt màn hình, luyện Kaiwa chỉnh tốc độ và đọc PDF giáo trình gốc.
2. **Soumatome N3 (`soumatome.html`)**: Lộ trình 6 tuần × 5 ngày gồm **90 mẫu ngữ pháp**, **360 từ vựng theo chủ đề**, nghe theo từng ngày, **90 Kanji bổ trợ tự soạn**, thẻ Flashcard Từ vựng/Ngữ pháp, **270 câu trắc nghiệm có giải thích chi tiết tại sao đúng / tại sao sai** cho từng đáp án và **Sổ câu sai**.
3. **Shinkanzen Master N3 聴解 (`shinkanzen.html`)**: Chuyên luyện nghe với **24 bài nhận diện biến âm & kính ngữ**, **33 bài hội thoại đủ 5 Mondai chuẩn JLPT** (phối đa giọng Nam – Nữ – Dẫn truyện qua Web Speech API, ẩn đáp án ở Mondai 3–5 như thi thật, kèm transcript song ngữ & giải thích bẫy) và **18 bộ MP3 hội thoại thực tế offline**.

Xem [đánh giá, hướng dẫn học, phạm vi nguồn và kiểm thử bản 2](REVIEW-V2.md). Học liệu Irodori dựa trên [The Japan Foundation](https://www.irodori.jpf.go.jp/en/resources.html), dành cho học miễn phí. Màn học chung dùng `js/study.js`, `styles/study.css` cùng `data/irodori-a2.js`, `data/kanji-days.js`, `data/listening-feedback.js`.

## Cấu trúc dự án

```text
├── index.html                        # Màn hình Home chọn 1 trong 3 giáo trình
├── irodori.html                      # Trang học Irodori Sơ cấp 2
├── soumatome.html                    # Trang học Từ vựng, Ngữ pháp & Trắc nghiệm Soumatome N3
├── shinkanzen.html                   # Trang luyện nghe Shinkanzen Master N3 (聴解)
├── data/
│   ├── lessons.js                    # Dữ liệu 18 bài Irodori Sơ cấp 2
│   ├── media.js                      # Ánh xạ PDF giáo trình & file MP3 Kaiwa offline
│   ├── vocab-audio.js                # Danh mục clip giọng đọc AI Neural offline
│   ├── soumatome-n3-grammar-1.js     # Ngữ pháp Soumatome N3 (Tuần 1–3, 45 mẫu + 90 câu quiz)
│   ├── soumatome-n3-grammar-2.js     # Ngữ pháp Soumatome N3 (Tuần 4–6, 45 mẫu + 90 câu quiz)
│   ├── soumatome-n3-vocab-1.js       # Từ vựng Soumatome N3 (Tuần 1–3, 180 từ + 45 câu quiz)
│   ├── soumatome-n3-vocab-2.js       # Từ vựng Soumatome N3 (Tuần 4–6, 180 từ + 45 câu quiz)
│   └── shinkanzen-n3-listening.js    # 24 bài luyện bắt âm & 33 bài hội thoại 5 Mondai N3
├── js/
│   ├── audio.js                      # Chọn giọng theo ngôn ngữ, phát MP3 và Web Speech API
│   ├── book-common.js                # Tiện ích dùng chung, đồng bộ giao diện Sáng/Tối & TTS đa giọng
│   ├── soumatome-app.js              # Logic học Ngữ pháp, Từ vựng, Flashcard & Trắc nghiệm Soumatome
│   ├── shinkanzen-app.js             # Logic phòng luyện nghe Shinkanzen & phát băng chuẩn JLPT
│   ├── app.js, state.js, speech.js, utils.js
│   └── views/                        # Các view của trang Irodori
├── styles/
│   ├── tokens.css                    # Biến màu & chủ đề Sáng / Tối
│   ├── app.css                       # Giao diện nền tảng Studio Bento
│   └── books.css                     # Giao diện mở rộng cho màn chọn sách, Soumatome & Shinkanzen
└── assets/                           # PDF giáo trình, PDF lời thoại & âm thanh MP3 offline
```

## Cách sử dụng

Mở trực tiếp `index.html` bằng trình duyệt hiện đại (khuyên dùng Microsoft Edge, Chrome hoặc Safari với gói giọng đọc tiếng Nhật đã cài đặt). Bạn có thể chuyển qua lại giữa 3 bộ sách bất cứ lúc nào bằng nút **⇦ Đổi sách** ở góc trên bên phải.


## Giọng đọc và chế độ ngoại tuyến

- Tiếng Nhật ưu tiên MP3 đúng mục trong `data/vocab-audio.js`. Khi cần tổng hợp, ứng dụng yêu cầu giọng Nhật, dùng cách đọc kana có sẵn và giữ nguyên cao độ. Giọng nam, nữ và dẫn truyện tùy thuộc các giọng trên thiết bị. Nếu thiếu giọng, hãy tải giọng 日本語 trên máy rồi nhấn nghe lại. Phần nghĩa tiếng Việt dùng clip hoặc giọng Việt riêng.
- Để học khi không có mạng, lưu trọn bộ tài liệu và dùng giọng cục bộ. Các giọng trực tuyến của trình duyệt có thể cần mạng. Chỉ mở GitHub Pages một lần chưa đảm bảo trình duyệt lưu hết MP3 và PDF.
- Nghe nền dùng một bản ghép khi mọi từ đều có đủ clip và trình duyệt cho phép tải tệp qua HTTP hoặc HTTPS. Nếu mở bằng `file://`, có từ tự thêm hoặc thiếu clip, ứng dụng đọc lần lượt. Hãy giữ màn hình mở khi dùng chế độ này. Khả năng phát lúc khóa màn hình tùy thiết bị.
- Kiểm thử từ thư mục gốc bằng `node --test tests/audio.test.js`. Có thể chạy thêm `python tests/audio_browser.py` với Python Playwright và Chromium đã cài đặt. Biến môi trường `CHROMIUM` cho phép chỉ định đường dẫn trình duyệt. Kiểm thử này dùng máy chủ nội bộ, MP3 thật và mô phỏng lựa chọn giọng Web Speech.
