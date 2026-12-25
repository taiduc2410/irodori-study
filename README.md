# Nihongo Study Studio — Irodori · Soumatome · Shinkanzen

Ứng dụng học tiếng Nhật cá nhân hoạt động **100% offline, không tốn chi phí API**, tích hợp 3 bộ giáo trình từ màn hình chọn sách trung tâm:

1. **Irodori Sơ cấp 2 (`irodori.html`)**: 18 bài hội thoại đời sống, 440+ từ vựng có giọng AI Neural offline, thẻ ghi nhớ SRS 4 cấp độ, nghe nền khi tắt màn hình, luyện Kaiwa chỉnh tốc độ và đọc PDF giáo trình gốc.
2. **Soumatome N3 (`soumatome.html`)**: Lộ trình 6 tuần × 5 ngày gồm **90 mẫu ngữ pháp**, **360 từ vựng theo chủ đề**, thẻ Flashcard Từ vựng/Ngữ pháp, **270 câu trắc nghiệm có giải thích chi tiết tại sao đúng / tại sao sai** cho từng đáp án và **Sổ câu sai**.
3. **Shinkanzen Master N3 聴解 (`shinkanzen.html`)**: Chuyên luyện nghe với **24 bài nhận diện biến âm & kính ngữ**, **33 bài hội thoại đủ 5 Mondai chuẩn JLPT** (phối đa giọng Nam – Nữ – Dẫn truyện qua Web Speech API, ẩn đáp án ở Mondai 3–5 như thi thật, kèm transcript song ngữ & giải thích bẫy) và **18 bộ MP3 hội thoại thực tế offline**.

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

Mở trực tiếp `index.html` bằng trình duyệt hiện đại (khuyên dùng Microsoft Edge, Chrome hoặc Safari để có sẵn gói giọng đọc tiếng Nhật tự nhiên cho Web Speech API). Bạn có thể chuyển qua lại giữa 3 bộ sách bất cứ lúc nào bằng nút **⇦ Đổi sách** ở góc trên bên phải.
