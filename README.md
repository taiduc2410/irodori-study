# Irodori Note

Ứng dụng học tiếng Nhật offline cá nhân theo giáo trình **Irodori Sơ cấp 2 (Bài 1–18)**.

## Cấu trúc dự án

```text
├── index.html               # Trang ứng dụng chính (mở trực tiếp không cần server)
├── data/
│   ├── lessons.js           # 18 bài học, 430+ từ vựng theo nhóm hoạt động & 36 mẫu ngữ pháp
│   └── media.js             # Ánh xạ PDF giáo trình, trang Kaiwa và file audio offline
├── js/
│   ├── utils.js             # Tiện ích DOM, chuẩn hóa chuỗi tiếng Nhật, toast
│   ├── state.js             # Lưu trữ localStorage, thuật toán SRS 4 cấp độ, sao lưu JSON
│   ├── speech.js            # Web Speech API (phát âm & nghe theo nhịp)
│   ├── app.js               # Điều phối điều hướng, dialog và phím tắt
│   └── views/
│       ├── home.js          # Tổng quan, mục tiêu hằng ngày, biểu đồ 7 ngày
│       ├── lessons.js       # Bài học, nhóm từ vựng & ngữ pháp trọng tâm
│       ├── kaiwa.js         # Nghe Kaiwa có chỉnh tốc độ (0.75× / 1× / 1.25×)
│       ├── review.js        # Trung tâm luyện tập 4 chế độ (SRS, Trắc nghiệm, Gõ từ, Nghe)
│       └── vocabulary.js    # Sổ từ vựng, đánh dấu ★, sửa/xóa từ cá nhân
├── styles/
│   ├── tokens.css           # Biến màu & chủ đề Sáng / Tối
│   └── app.css              # Giao diện đáp ứng desktop & mobile
├── assets/                  # Giáo trình PDF, PDF từng bài Kaiwa & audio offline
└── tools/
    └── extract-kaiwa-pdfs.js
```

## Cách sử dụng

Mở trực tiếp `index.html` bằng trình duyệt hiện đại. Toàn bộ giáo trình PDF, audio Kaiwa và dữ liệu học tập đều hoạt động offline.

Để tạo lại các file PDF trích đoạn Kaiwa sau khi sửa bản đồ trang trong `data/media.js`:
```bash
npm ci
npm run extract:kaiwa
```

## Ghi chú bản quyền

Giáo trình PDF và âm thanh thuộc bản quyền của The Japan Foundation và các chủ sở hữu liên quan, chỉ lưu phục vụ mục đích tự học cá nhân. Từ vựng mở rộng và ngữ pháp trọng tâm được biên soạn bổ trợ cho quá trình ôn luyện.
