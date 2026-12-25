window.SOUMATOME_N3 = window.SOUMATOME_N3 || { grammar: [], vocab: [], vocabQuiz: [] };
window.SOUMATOME_N3.grammar.push(
  // ===== TUẦN 4 – NGÀY 1 =====
  {
    id: "g4-1-1",
    week: 4, day: 1, dayTitle: "Chắc chắn / suy luận",
    pattern: "〜はずだ",
    meaning: "chắc chắn là…, lẽ ra là… (suy luận có căn cứ)",
    form: "V/Aい thể thường + はずだ ／ Aな + な + はずだ ／ N + の + はずだ",
    note: "Người nói dựa trên một căn cứ khách quan (lịch trình, lý lẽ, thông tin đã biết) để kết luận điều gì đó là đương nhiên. Không dùng để nói về ý chí của bản thân (×私は行くはずだ khi muốn nói 'tôi sẽ đi'). Dạng quá khứ 〜はずだった diễn tả 'lẽ ra đã…' nhưng thực tế không như vậy.",
    examples: [
      { jp: "荷物は昨日送ったので、今日中に届くはずです。", vi: "Vì hôm qua đã gửi hàng nên chắc chắn trong hôm nay sẽ tới." },
      { jp: "彼は医者だから、体のことに詳しいはずだ。", vi: "Anh ấy là bác sĩ nên chắc hẳn rành về cơ thể." },
      { jp: "会議は3時に終わるはずだったが、5時までかかった。", vi: "Cuộc họp lẽ ra kết thúc lúc 3 giờ nhưng đã kéo dài đến 5 giờ." }
    ],
    quiz: [
      {
        q: "田中さんは10年もアメリカに住んでいたから、英語が上手な（　　）。",
        options: ["はずだ", "はずがない", "ようにする", "ことにする"],
        answer: 0,
        explain: "Căn cứ 'sống ở Mỹ 10 năm' → suy luận 'chắc chắn giỏi tiếng Anh'. Aな + な + はずだ.",
        why: ["Đúng: suy luận chắc chắn dựa trên căn cứ, nối đúng 上手な＋はずだ.", "Sai: はずがない là phủ định mạnh 'không thể nào', ngược nghĩa với căn cứ.", "Sai: ようにする là cố gắng làm gì, không dùng với tính từ 上手な.", "Sai: ことにする là tự quyết định hành động, không nối sau tính từ."]
      },
      {
        q: "駅から歩いて5分だと聞いたから、もうすぐ着く（　　）なのに、まだ見えない。",
        options: ["そう", "はず", "らしい", "べき"],
        answer: 1,
        explain: "'Nghe nói đi bộ 5 phút' → lẽ ra sắp tới rồi, vậy mà chưa thấy. はずなのに = lẽ ra… vậy mà.",
        why: ["Sai: 着くそう là truyền đạt 'nghe nói sẽ tới', không hợp với vế 'vậy mà chưa thấy' và không đi với なのに như vậy.", "Đúng: はず＋なのに diễn tả điều đáng lẽ xảy ra nhưng thực tế khác.", "Sai: らしい không đứng trước なのに theo dạng らしいなのに (phải là らしいのに).", "Sai: べき là 'nên', không diễn tả suy luận; べきなのに không tự nhiên ở đây."]
      }
    ]
  },
  {
    id: "g4-1-2",
    week: 4, day: 1, dayTitle: "Chắc chắn / suy luận",
    pattern: "〜はずがない",
    meaning: "không có lý nào…, không thể nào…",
    form: "V/Aい thể thường + はずがない ／ Aな + な + はずがない ／ N + の + はずがない",
    note: "Phủ định mạnh khả năng xảy ra dựa trên lý lẽ của người nói. Khác với 〜ないはずだ ('chắc là không…') – はずがない mạnh hơn, gần như phủ nhận hoàn toàn. Văn nói có thể dùng はずはない hoặc わけがない với nghĩa tương tự.",
    examples: [
      { jp: "あんなにまじめな人がうそをつくはずがない。", vi: "Người nghiêm túc như thế không có lý nào lại nói dối." },
      { jp: "鍵をかけたんだから、ドアが開いているはずがない。", vi: "Tôi đã khóa rồi nên cửa không thể nào đang mở." },
      { jp: "初めて作った料理が、そんなにおいしいはずがないよ。", vi: "Món lần đầu nấu làm sao mà ngon đến thế được." }
    ],
    quiz: [
      {
        q: "彼は昨日から入院しているのだから、今日のパーティーに来る（　　）。",
        options: ["に違いない", "ことだ", "はずがない", "ものだ"],
        answer: 2,
        explain: "Đang nằm viện từ hôm qua → không thể nào đến bữa tiệc hôm nay.",
        why: ["Sai: に違いない là 'chắc chắn sẽ đến', mâu thuẫn với việc đang nằm viện.", "Sai: ことだ là lời khuyên 'nên…', không hợp ngữ cảnh suy luận.", "Đúng: はずがない phủ định khả năng dựa trên căn cứ 'đang nhập viện'.", "Sai: ものだ diễn tả lẽ thường/hồi tưởng, không phù hợp."]
      },
      {
        q: "こんな簡単な問題、東大生の兄が（　　）はずがない。",
        options: ["わからない", "わかる", "わからなかった", "わかった"],
        answer: 0,
        explain: "Bài dễ thế này, anh trai là sinh viên Todai không thể nào không hiểu → わからないはずがない.",
        why: ["Đúng: わからない＋はずがない = 'không thể nào không hiểu', hợp lý với căn cứ.", "Sai: わかるはずがない = 'không thể nào hiểu', ngược với căn cứ 'bài dễ, anh giỏi'.", "Sai: dùng quá khứ わからなかった thì nghĩa vẫn là 'không thể không hiểu' nhưng câu không có mốc quá khứ; với ngữ cảnh chung chung dùng thể hiện tại tự nhiên hơn.", "Sai: わかったはずがない = 'không thể nào đã hiểu', ngược nghĩa."]
      }
    ]
  },
  {
    id: "g4-1-3",
    week: 4, day: 1, dayTitle: "Chắc chắn / suy luận",
    pattern: "〜に違いない",
    meaning: "chắc chắn là…, nhất định là… (phán đoán chủ quan mạnh)",
    form: "V/Aい thể thường + に違いない ／ Aな・N (bỏ だ) + に違いない",
    note: "Người nói tin chắc theo trực giác hoặc cảm nhận cá nhân, mang tính chủ quan hơn はずだ (dựa vào lý lẽ, căn cứ khách quan). Thường gặp trong văn viết, tiểu thuyết. Lưu ý Aな và N không có な/の: ×静かなに違いない → 静かに違いない.",
    examples: [
      { jp: "部屋の電気がついている。誰かいるに違いない。", vi: "Đèn phòng đang bật. Chắc chắn có ai đó ở trong." },
      { jp: "あの店はいつも行列だから、おいしいに違いない。", vi: "Quán đó lúc nào cũng xếp hàng nên nhất định là ngon." },
      { jp: "この字の書き方は、きっと山田さんに違いない。", vi: "Cách viết chữ này chắc chắn là của anh Yamada." }
    ],
    quiz: [
      {
        q: "彼女は試験に合格して、とてもうれしそうだ。家族も喜んでいる（　　）。",
        options: ["わけではない", "に違いない", "はずがない", "ばかりだ"],
        answer: 1,
        explain: "Từ việc cô ấy đỗ và vui → người nói tin chắc gia đình cũng vui.",
        why: ["Sai: わけではない là 'không hẳn là…', phủ định một phần, không hợp.", "Đúng: に違いない diễn tả phán đoán chắc chắn của người nói.", "Sai: はずがない phủ định 'không thể nào vui', trái ngữ cảnh.", "Sai: ばかりだ là 'chỉ toàn/ngày càng', không diễn tả phán đoán."]
      },
      {
        q: "あの人はいつも図書館にいるから、まじめ（　　）。",
        options: ["なに違いない", "のに違いない", "だに違いない", "に違いない"],
        answer: 3,
        explain: "Aな まじめ nối trực tiếp: まじめに違いない (bỏ だ, không thêm な).",
        why: ["Sai: không thêm な trước に違いない.", "Sai: không thêm の sau tính từ đuôi な.", "Sai: phải bỏ だ trước に違いない.", "Đúng: Aな (bỏ だ) + に違いない."]
      }
    ]
  },
  // ===== TUẦN 4 – NGÀY 2 =====
  {
    id: "g4-2-1",
    week: 4, day: 2, dayTitle: "Có vẻ / nghe nói",
    pattern: "〜ようだ",
    meaning: "hình như…, có vẻ như… (phỏng đoán từ quan sát)",
    form: "V/Aい thể thường + ようだ ／ Aな + な + ようだ ／ N + の + ようだ",
    note: "Phán đoán dựa trên những gì người nói tự thấy, nghe, cảm nhận (thông tin trực tiếp). Văn nói thân mật dùng みたいだ (N/Aな nối trực tiếp: 学生みたい). Khác らしい (thường dựa vào thông tin nghe từ người khác) và そうだ dáng vẻ (đoán ngay từ vẻ bề ngoài).",
    examples: [
      { jp: "道がぬれている。夜の間に雨が降ったようだ。", vi: "Đường ướt. Hình như trong đêm trời đã mưa." },
      { jp: "この部屋は誰も使っていないようですね。", vi: "Căn phòng này có vẻ không ai dùng nhỉ." },
      { jp: "少し熱があるようなので、今日は早く帰ります。", vi: "Hình như tôi hơi sốt nên hôm nay tôi về sớm." }
    ],
    quiz: [
      {
        q: "玄関にくつがたくさんある。お客さんが来ている（　　）。",
        options: ["ようだ", "べきだ", "ことだ", "ようにする"],
        answer: 0,
        explain: "Thấy nhiều giày ở cửa (quan sát trực tiếp) → hình như có khách.",
        why: ["Đúng: ようだ phỏng đoán từ điều mắt thấy.", "Sai: べきだ là 'nên', không phải phỏng đoán.", "Sai: ことだ là lời khuyên.", "Sai: ようにする là cố gắng làm, không hợp nghĩa."]
      },
      {
        q: "隣の部屋は静かだ。誰もいない（　　）。",
        options: ["そうだ（dáng vẻ）", "らしいだ", "ようだ", "ような"],
        answer: 2,
        explain: "Từ việc phòng bên yên tĩnh (nghe/cảm nhận) → hình như không có ai: いないようだ.",
        why: ["Sai: そうだ dáng vẻ nối với gốc động từ/thể ない đặc biệt (いなさそうだ), không nối trực tiếp いない＋そうだ với nghĩa này.", "Sai: らしい không đi kèm だ (×らしいだ).", "Đúng: V thể thường + ようだ.", "Sai: ような là dạng bổ nghĩa danh từ, cuối câu phải dùng ようだ."]
      }
    ]
  },
  {
    id: "g4-2-2",
    week: 4, day: 2, dayTitle: "Có vẻ / nghe nói",
    pattern: "〜そうだ（truyền đạt / dáng vẻ）",
    meaning: "nghe nói… (truyền đạt) ／ trông có vẻ… (dáng vẻ)",
    form: "Truyền đạt: thể thường + そうだ (Aな/N + だ + そうだ) ／ Dáng vẻ: Vます(bỏ ます)・Aい(bỏ い)・Aな + そうだ",
    note: "Hai そうだ khác hẳn nhau ở cách nối: 降るそうだ = 'nghe nói sẽ mưa'; 降りそうだ = 'trông như sắp mưa'. Dáng vẻ có ngoại lệ: いい→よさそう, ない→なさそう. Không dùng そうだ dáng vẻ cho thứ nhìn là biết ngay (×きれいそう khi nói về người đẹp hiển nhiên).",
    examples: [
      { jp: "天気予報によると、明日は雪が降るそうです。", vi: "Theo dự báo thời tiết, nghe nói mai có tuyết." },
      { jp: "このケーキ、おいしそうですね。", vi: "Cái bánh này trông ngon nhỉ." },
      { jp: "棚の上の箱が今にも落ちそうだ。", vi: "Cái hộp trên kệ trông như sắp rơi tới nơi." }
    ],
    quiz: [
      {
        q: "ニュースで見たんですが、来月から電車の料金が（　　）そうですよ。",
        options: ["上がり", "上がる", "上がって", "上がりな"],
        answer: 1,
        explain: "'Thấy trên tin tức' → truyền đạt thông tin: thể thường 上がる + そうだ.",
        why: ["Sai: 上がりそう là dáng vẻ 'trông như sắp tăng', không hợp với nguồn tin 'thấy trên tin tức'.", "Đúng: truyền đạt dùng thể thường + そうだ.", "Sai: thể て không nối với そうだ.", "Sai: không có dạng 上がりな."]
      },
      {
        q: "空が暗くなってきた。今にも雨が（　　）だ。",
        options: ["降るそう", "降ったそう", "降りそう", "降るよう"],
        answer: 2,
        explain: "今にも + dáng vẻ sắp xảy ra: gốc ます 降り + そうだ.",
        why: ["Sai: 降るそう là 'nghe nói sẽ mưa', không hợp với 今にも và việc tự nhìn bầu trời.", "Sai: 降ったそう là 'nghe nói đã mưa', sai thời và nghĩa.", "Đúng: 今にも〜そうだ diễn tả sắp xảy ra ngay trước mắt.", "Sai: 降るようだ là phỏng đoán chung, không đi tự nhiên với 今にも."]
      }
    ]
  },
  {
    id: "g4-2-3",
    week: 4, day: 2, dayTitle: "Có vẻ / nghe nói",
    pattern: "〜ということだ（nghe nói）",
    meaning: "nghe nói là…, được biết là…",
    form: "Thể thường + ということだ",
    note: "Truyền đạt nguyên văn thông tin nghe/đọc được, sắc thái trang trọng hơn そうだ, hay dùng trong thông báo, tin tức. Thường đi cùng 〜によると. Lưu ý ということだ còn có nghĩa 'tức là…' (kết luận) – cần dựa vào ngữ cảnh để phân biệt.",
    examples: [
      { jp: "部長の話では、来週の会議は中止だということだ。", vi: "Theo lời trưởng phòng, nghe nói cuộc họp tuần sau bị hủy." },
      { jp: "新聞によると、この町に新しい駅ができるということです。", vi: "Theo báo, nghe nói thị trấn này sẽ có ga mới." },
      { jp: "田中さんは来月結婚するということだ。", vi: "Nghe nói anh Tanaka tháng sau sẽ kết hôn." }
    ],
    quiz: [
      {
        q: "先生の話では、明日のテストは延期になった（　　）。",
        options: ["ことにする", "ということだ", "ようにする", "わけがない"],
        answer: 1,
        explain: "'Theo lời thầy' → truyền đạt thông tin nghe được: ということだ.",
        why: ["Sai: ことにする là tự quyết định, không dùng để truyền đạt.", "Đúng: ということだ = nghe nói, đi với nguồn tin 先生の話では.", "Sai: ようにする là cố gắng duy trì hành động.", "Sai: わけがない là 'không thể nào', mâu thuẫn với việc truyền đạt tin."]
      },
      {
        q: "メールによると、山田さんは今日は体調が悪くて休む（　　）。",
        options: ["ということだ", "ことだ", "ものだ", "べきだ"],
        answer: 0,
        explain: "Thông tin đọc được từ email → truyền đạt: 休むということだ.",
        why: ["Đúng: によると + ということだ là cặp truyền đạt thông tin điển hình.", "Sai: ことだ (lời khuyên) — 'nên nghỉ' không khớp với nguồn tin メールによると.", "Sai: ものだ là lẽ thường/cảm thán.", "Sai: べきだ là 'nên', không phải truyền đạt."]
      }
    ]
  },
  // ===== TUẦN 4 – NGÀY 3 =====
  {
    id: "g4-3-1",
    week: 4, day: 3, dayTitle: "Truyền đạt & so sánh",
    pattern: "〜とか（nghe nói là）",
    meaning: "nghe đâu là…, nghe bảo là… (không chắc chắn)",
    form: "Thể thường + とか（だ／です）",
    note: "Truyền đạt thông tin nghe được một cách mơ hồ, người nói không chắc chắn hoàn toàn; dùng trong hội thoại thân mật. Khác với とか liệt kê (AとかBとか). Không dùng trong văn bản trang trọng.",
    examples: [
      { jp: "駅前に新しいカフェができたとか。", vi: "Nghe đâu trước ga mới mở một quán cà phê." },
      { jp: "山田さん、来月会社をやめるとかですよ。", vi: "Nghe bảo anh Yamada tháng sau nghỉ việc đấy." },
      { jp: "北海道はもう雪が降ったとか。", vi: "Nghe nói Hokkaido đã có tuyết rồi." }
    ],
    quiz: [
      {
        q: "A「鈴木さん、最近見ないね。」B「入院している（　　）よ。」",
        options: ["とか", "ばかり", "ことか", "ものか"],
        answer: 0,
        explain: "B truyền đạt thông tin nghe được một cách không chắc: 入院しているとか.",
        why: ["Đúng: とか (nghe nói) dùng trong hội thoại thân mật.", "Sai: ばかり là 'chỉ toàn/vừa mới', không mang nghĩa truyền đạt.", "Sai: ことか là cảm thán 'biết bao', không hợp.", "Sai: ものか là phủ định mạnh 'đời nào', sai nghĩa."]
      },
      {
        q: "（hội thoại thân mật）「田中さん、宝くじが（　　）とか。うらやましいなあ。」",
        options: ["当たり", "当たって", "当たった", "当たるな"],
        answer: 2,
        explain: "とか nối sau thể thường: 当たったとか = nghe nói trúng xổ số.",
        why: ["Sai: gốc ます không nối với とか.", "Sai: thể て không nối với とか.", "Đúng: thể thường quá khứ + とか.", "Sai: 当たるな là cấm đoán, không phải thể thường."]
      }
    ]
  },
  {
    id: "g4-3-2",
    week: 4, day: 3, dayTitle: "Truyền đạt & so sánh",
    pattern: "〜によると／〜によれば",
    meaning: "theo… (nguồn thông tin)",
    form: "N + によると／によれば",
    note: "Chỉ nguồn của thông tin (báo, dự báo, lời ai đó). Vế sau phải kết thúc bằng mẫu truyền đạt như そうだ, ということだ, らしい, とのことだ. Lỗi hay gặp: kết câu bằng thể khẳng định trơn (×天気予報によると明日は雨だ) — nên thêm そうだ.",
    examples: [
      { jp: "天気予報によると、明日は晴れるそうです。", vi: "Theo dự báo thời tiết, nghe nói mai trời nắng." },
      { jp: "母の手紙によれば、祖父は元気だということだ。", vi: "Theo thư của mẹ, nghe nói ông vẫn khỏe." },
      { jp: "調査によると、若者の読書時間が減っているらしい。", vi: "Theo khảo sát, hình như thời gian đọc sách của giới trẻ đang giảm." }
    ],
    quiz: [
      {
        q: "ニュース（　　）、高速道路で大きな事故があったそうだ。",
        options: ["について", "にとって", "によると", "に対して"],
        answer: 2,
        explain: "Nêu nguồn tin 'theo tin tức', vế sau kết bằng そうだ.",
        why: ["Sai: について là 'về (chủ đề)', không chỉ nguồn tin.", "Sai: にとって là 'đối với (lập trường)', không hợp.", "Đúng: によると chỉ nguồn thông tin, đi với そうだ.", "Sai: に対して là 'đối với (đối tượng hướng tới)/trái lại', sai nghĩa."]
      },
      {
        q: "医者の話によれば、父の病気はすぐ（　　）。",
        options: ["治るそうだ", "治ろう", "治りなさい", "治せ"],
        answer: 0,
        explain: "によれば yêu cầu kết câu bằng hình thức truyền đạt: 治るそうだ.",
        why: ["Đúng: によれば … そうだ là cặp hô ứng chuẩn.", "Sai: 治ろう là ý chí/rủ rê, không truyền đạt.", "Sai: mệnh lệnh nhẹ 治りなさい không hợp với nguồn tin.", "Sai: mệnh lệnh 治せ sai hoàn toàn ngữ cảnh."]
      }
    ]
  },
  {
    id: "g4-3-3",
    week: 4, day: 3, dayTitle: "Truyền đạt & so sánh",
    pattern: "まるで〜ようだ／みたいだ",
    meaning: "cứ như thể là…, y như là… (so sánh ví von)",
    form: "まるで + V/Aい thể thường + ようだ ／ まるで + N + の + ようだ ／ まるで + N + みたいだ",
    note: "まるで nhấn mạnh sự so sánh với một thứ thực tế không phải vậy. Dạng bổ nghĩa: 〜ような N, 〜ように V. みたいだ dùng trong văn nói; N + みたい (không có の). Lỗi hay gặp: ×まるで夢みたいの → まるで夢みたいな.",
    examples: [
      { jp: "今日は暖かくて、まるで春のようだ。", vi: "Hôm nay ấm áp, cứ như mùa xuân vậy." },
      { jp: "彼女は日本語が上手で、まるで日本人みたいだ。", vi: "Cô ấy giỏi tiếng Nhật, y như người Nhật." },
      { jp: "この絵はまるで写真のようにきれいだ。", vi: "Bức tranh này đẹp như thể ảnh chụp." }
    ],
    quiz: [
      {
        q: "合格できたなんて、まるで夢（　　）。",
        options: ["のようだ", "ようだ", "らしいだ", "そうだ"],
        answer: 0,
        explain: "N + の + ようだ: まるで夢のようだ = cứ như mơ.",
        why: ["Đúng: danh từ cần の trước ようだ.", "Sai: thiếu の sau danh từ.", "Sai: らしい không đi với だ, và らしい không ví von với まるで.", "Sai: 夢そうだ (truyền đạt phải là 夢だそうだ) không mang nghĩa so sánh."]
      },
      {
        q: "あの兄弟はけんかばかりして、まるで子ども（　　）だ。",
        options: ["のみたい", "みたいな", "みたい", "らしく"],
        answer: 2,
        explain: "N + みたいだ (không có の): 子どもみたいだ.",
        why: ["Sai: みたい nối trực tiếp với danh từ, không có の.", "Sai: みたいな là dạng bổ nghĩa danh từ, đứng trước だ thì sai.", "Đúng: 子どもみたいだ.", "Sai: らしく là dạng trạng từ, không đứng trước だ."]
      }
    ]
  },
  // ===== TUẦN 4 – NGÀY 4 =====
  {
    id: "g4-4-1",
    week: 4, day: 4, dayTitle: "Khuynh hướng",
    pattern: "〜たがる",
    meaning: "(người khác) muốn…, thích…",
    form: "Vます (bỏ ます) + たがる／たがっている",
    note: "Diễn tả mong muốn của ngôi thứ ba được thể hiện qua hành động, thái độ. Với bản thân dùng 〜たい. Thường dùng dạng たがっている cho mong muốn hiện tại. Tân ngữ đi với を (×水がたがる → 水を飲みたがる).",
    examples: [
      { jp: "子どもはいつもゲームをしたがる。", vi: "Bọn trẻ lúc nào cũng muốn chơi game." },
      { jp: "妹は留学したがっている。", vi: "Em gái tôi đang muốn đi du học." },
      { jp: "彼は自分の失敗を話したがらない。", vi: "Anh ấy không muốn kể về thất bại của mình." }
    ],
    quiz: [
      {
        q: "息子は新しい自転車を（　　）が、まだ買ってあげていない。",
        options: ["ほしい", "ほしかった", "ほしがっている", "ほしそうだ"],
        answer: 2,
        explain: "Mong muốn của người khác (con trai) → ほしがっている.",
        why: ["Sai: ほしい chỉ dùng cho mong muốn của bản thân người nói.", "Sai: ほしかった cũng là mong muốn của người nói, không dùng cho ngôi thứ ba ở dạng này.", "Đúng: 〜がる dùng cho mong muốn của ngôi thứ ba.", "Sai: ほしそうだ + が không nối tự nhiên ở đây, và chỉ là vẻ bề ngoài."]
      },
      {
        q: "うちの犬は散歩に（　　）、毎朝ドアの前で待っている。",
        options: ["行きたい", "行きたがって", "行きたくて", "行くたがって"],
        answer: 1,
        explain: "Con chó (ngôi ba) thể hiện mong muốn qua hành động → 行きたがって.",
        why: ["Sai: 行きたい dùng cho người nói và không nối được với vế sau bằng dấu phẩy như vậy.", "Đúng: gốc ます + たがる, dạng て nối câu.", "Sai: 行きたくて mô tả cảm xúc nội tâm, không dùng cho ngôi ba trực tiếp.", "Sai: たがる nối với gốc ます (行き), không nối với thể từ điển."]
      }
    ]
  },
  {
    id: "g4-4-2",
    week: 4, day: 4, dayTitle: "Khuynh hướng",
    pattern: "〜がち",
    meaning: "hay…, dễ…, có khuynh hướng… (thường là điều không tốt)",
    form: "Vます (bỏ ます) + がち ／ N + がち",
    note: "Diễn tả việc xảy ra nhiều lần, thường mang sắc thái tiêu cực. Hay gặp: 忘れがち, 遅れがち, 病気がち, 曇りがち. Có thể dùng 〜がちな N, 〜がちだ. Không dùng cho việc tốt (×勉強しがち khi muốn khen).",
    examples: [
      { jp: "寒い日は、家にこもりがちになる。", vi: "Ngày lạnh thì hay ru rú trong nhà." },
      { jp: "彼は子どものころ病気がちだった。", vi: "Hồi nhỏ anh ấy hay ốm." },
      { jp: "忙しいと、食事が不規則になりがちだ。", vi: "Khi bận thì bữa ăn dễ thất thường." }
    ],
    quiz: [
      {
        q: "最近、仕事が忙しくて、友だちへの連絡を（　　）だ。",
        options: ["忘れがち", "忘れるがち", "忘れ気味の", "忘れっぽいがち"],
        answer: 0,
        explain: "Gốc ます 忘れ + がち: hay quên liên lạc.",
        why: ["Đúng: Vます(bỏ ます) + がち.", "Sai: がち không nối với thể từ điển.", "Sai: 気味の đứng trước だ là sai (phải 気味だ), và 忘れ気味 ít dùng.", "Sai: っぽい và がち không ghép chồng với nhau."]
      },
      {
        q: "この地方は冬になると、（　　）の天気が続く。",
        options: ["曇りがち", "曇りっぽい", "曇りたがる", "曇るがち"],
        answer: 0,
        explain: "N 曇り + がち + の N: thời tiết hay âm u.",
        why: ["Đúng: 曇りがちの天気 là cách nói cố định.", "Sai: っぽい không đi với の để bổ nghĩa (phải là っぽい天気), và 曇りっぽい không tự nhiên.", "Sai: たがる chỉ mong muốn của người/động vật, không dùng cho thời tiết.", "Sai: がち không nối với thể từ điển."]
      }
    ]
  },
  {
    id: "g4-4-3",
    week: 4, day: 4, dayTitle: "Khuynh hướng",
    pattern: "〜気味",
    meaning: "hơi hơi…, có cảm giác hơi…",
    form: "Vます (bỏ ます) + 気味 ／ N + 気味",
    note: "Diễn tả có một chút dấu hiệu, trạng thái nhẹ (thường tiêu cực) đang xảy ra lúc này: 風邪気味, 疲れ気味, 太り気味, 遅れ気味. Khác がち: がち nói về tần suất lặp lại; 気味 nói về trạng thái hiện tại ở mức độ nhẹ. Đọc là ぎみ.",
    examples: [
      { jp: "今日はちょっと風邪気味なので、早く寝ます。", vi: "Hôm nay hơi cảm cảm nên tôi đi ngủ sớm." },
      { jp: "最近、太り気味で、ズボンがきつい。", vi: "Dạo này hơi lên cân, quần chật." },
      { jp: "工事は予定より遅れ気味だ。", vi: "Công trình có phần hơi chậm so với dự kiến." }
    ],
    quiz: [
      {
        q: "昨日から少しのどが痛くて、（　　）だ。",
        options: ["風邪がち", "風邪気味", "風邪っぽさ", "風邪たがり"],
        answer: 1,
        explain: "Trạng thái hiện tại nhẹ: hơi cảm → 風邪気味.",
        why: ["Sai: 風邪がち là 'hay bị cảm' (tần suất), không hợp với 'từ hôm qua hơi đau họng'.", "Đúng: 気味 chỉ trạng thái nhẹ đang có.", "Sai: 風邪っぽさ là danh từ hóa, không đi với だ ở đây tự nhiên.", "Sai: たがり dùng cho mong muốn, sai nghĩa."]
      },
      {
        q: "毎日残業が続いて、最近少し（　　）気味です。",
        options: ["疲れる", "疲れた", "疲れ", "疲れて"],
        answer: 2,
        explain: "Gốc ます 疲れ + 気味: hơi mệt.",
        why: ["Sai: 気味 không nối với thể từ điển.", "Sai: không nối với thể た.", "Đúng: Vます(bỏ ます) + 気味.", "Sai: không nối với thể て."]
      }
    ]
  },
  // ===== TUẦN 4 – NGÀY 5 =====
  {
    id: "g4-5-1",
    week: 4, day: 5, dayTitle: "Nên / lẽ thường",
    pattern: "〜べきだ／〜べきではない",
    meaning: "nên…, phải… ／ không nên…",
    form: "V thể từ điển + べきだ（する → するべき／すべき）",
    note: "Diễn tả ý kiến mạnh của người nói về điều đúng đắn theo đạo lý, trách nhiệm. Mạnh hơn 〜ほうがいい. Không dùng cho luật lệ bắt buộc (dùng 〜なければならない). Dạng phủ định là べきではない (×しないべき).",
    examples: [
      { jp: "約束は守るべきだ。", vi: "Lời hứa thì phải giữ." },
      { jp: "人の悪口を言うべきではない。", vi: "Không nên nói xấu người khác." },
      { jp: "学生はもっと本を読むべきだと思う。", vi: "Tôi nghĩ sinh viên nên đọc sách nhiều hơn." }
    ],
    quiz: [
      {
        q: "自分が悪いと思ったら、すぐに（　　）べきだ。",
        options: ["謝った", "謝り", "謝って", "謝る"],
        answer: 3,
        explain: "べきだ nối với thể từ điển: 謝るべきだ.",
        why: ["Sai: べき không nối với thể た.", "Sai: không nối với gốc ます.", "Sai: không nối với thể て.", "Đúng: V thể từ điển + べきだ."]
      },
      {
        q: "電車の中で大きな声で電話を（　　）。",
        options: ["しないべきだ", "するべきではない", "するはずがない", "するわけだ"],
        answer: 1,
        explain: "Không nên gọi điện to tiếng trên tàu: するべきではない.",
        why: ["Sai: phủ định của べき là べきではない, không nói しないべきだ.", "Đúng: dạng phủ định đúng của べきだ.", "Sai: はずがない là suy luận 'không thể nào', không phải lời khuyên đạo lý.", "Sai: わけだ là 'thảo nào/tức là', sai nghĩa."]
      }
    ]
  },
  {
    id: "g4-5-2",
    week: 4, day: 5, dayTitle: "Nên / lẽ thường",
    pattern: "〜ものだ（lẽ thường / hồi tưởng）",
    meaning: "vốn dĩ là… (lẽ thường) ／ ngày xưa hay… (hồi tưởng)",
    form: "Lẽ thường: V thể từ điển／Aい／Aな + な + ものだ ／ Hồi tưởng: Vた + ものだ",
    note: "Nghĩa 1: nói về bản chất, lẽ đương nhiên (人は変わるものだ) hoặc khuyên răn chung (目上の人には敬語を使うものだ). Nghĩa 2: Vたものだ hồi tưởng thói quen trong quá khứ với cảm xúc hoài niệm. Văn nói rút gọn thành もんだ.",
    examples: [
      { jp: "時間がたつのは早いものだ。", vi: "Thời gian trôi đi thật nhanh (vốn dĩ là vậy)." },
      { jp: "子どものころは、よくこの川で泳いだものだ。", vi: "Hồi nhỏ tôi hay bơi ở con sông này." },
      { jp: "人の話は最後まで聞くものだ。", vi: "Lời người khác nói thì phải nghe đến cùng (lẽ thường)." }
    ],
    quiz: [
      {
        q: "学生時代は、毎晩友だちと遅くまで（　　）ものだ。",
        options: ["話した", "話す", "話し", "話そう"],
        answer: 0,
        explain: "Hồi tưởng thói quen thời sinh viên → Vた + ものだ.",
        why: ["Đúng: Vたものだ diễn tả hồi tưởng.", "Sai: 話すものだ là lẽ thường 'vốn phải nói chuyện', không hợp với 学生時代は.", "Sai: gốc ます không nối với ものだ.", "Sai: thể ý chí không nối với ものだ."]
      },
      {
        q: "お世話になった人には、お礼を言う（　　）。",
        options: ["ものか", "ものだ", "ことか", "ものの"],
        answer: 1,
        explain: "Lẽ thường/đạo lý: với người đã giúp mình thì phải cảm ơn → ものだ.",
        why: ["Sai: ものか là phủ định mạnh 'đời nào…', ngược nghĩa.", "Đúng: ものだ diễn tả lẽ thường, lời khuyên chung.", "Sai: ことか là cảm thán 'biết bao', không hợp.", "Sai: ものの là 'tuy… nhưng', cần vế sau."]
      }
    ]
  },
  {
    id: "g4-5-3",
    week: 4, day: 5, dayTitle: "Nên / lẽ thường",
    pattern: "〜ことだ（lời khuyên）",
    meaning: "nên…, tốt nhất là…",
    form: "V thể từ điển／Vない + ことだ",
    note: "Lời khuyên trực tiếp cho một người cụ thể trong tình huống cụ thể, thường do người trên nói với người dưới. Khác ものだ (lẽ thường chung) và べきだ (đạo lý). Không dùng với người trên.",
    examples: [
      { jp: "日本語が上手になりたいなら、毎日話すことだ。", vi: "Nếu muốn giỏi tiếng Nhật thì nên nói mỗi ngày." },
      { jp: "風邪を早く治したいなら、無理をしないことだ。", vi: "Muốn mau khỏi cảm thì đừng cố quá sức." },
      { jp: "わからないときは、まず先生に聞くことです。", vi: "Khi không hiểu thì trước hết nên hỏi thầy." }
    ],
    quiz: [
      {
        q: "試験に合格したいなら、もっと過去問を（　　）ことだ。",
        options: ["やった", "やる", "やって", "やり"],
        answer: 1,
        explain: "Lời khuyên: V thể từ điển + ことだ → やることだ.",
        why: ["Sai: やったことだ không mang nghĩa khuyên.", "Đúng: V thể từ điển + ことだ.", "Sai: thể て không nối với ことだ.", "Sai: gốc ます không nối với ことだ."]
      },
      {
        q: "（bác sĩ nói với bệnh nhân）「早く元気になりたければ、お酒を（　　）。」",
        options: ["飲まないものだ", "飲まないことだ", "飲まないはずだ", "飲まないわけだ"],
        answer: 1,
        explain: "Bác sĩ khuyên một bệnh nhân cụ thể → 飲まないことだ.",
        why: ["Sai: ものだ là lẽ thường chung, không phải lời khuyên cụ thể cho người này.", "Đúng: ことだ là lời khuyên trực tiếp.", "Sai: はずだ là suy luận, không phải lời khuyên.", "Sai: わけだ là 'thảo nào/tức là', sai nghĩa."]
      }
    ]
  },

  // ===== TUẦN 5 – NGÀY 1 =====
  {
    id: "g5-1-1",
    week: 5, day: 1, dayTitle: "Giả định",
    pattern: "〜としたら／〜とすれば",
    meaning: "giả sử nếu…, nếu cho rằng…",
    form: "V/Aい/Aな/N thể thường (Aな/N giữ だ) + としたら／とすれば",
    note: "Dùng khi đặt ra một giả định hoàn toàn tưởng tượng hoặc lấy một thông tin chưa chắc chắn làm tiền đề để suy nghĩ, đánh giá hay đưa ra lời khuyên ở vế sau. Khác với 〜たら thông thường, 〜としたら rất hay dùng cho trường hợp khó xảy ra trong thực tế (như trúng số, quay lại quá khứ). Lưu ý danh từ và tính từ đuôi な đi trước giữ nguyên だ (例: 本当だとしたら).",
    examples: [
      { jp: "もし1億円当たったとしたら、何に使いたいですか。", vi: "Giả sử nếu trúng 100 triệu yên, bạn muốn dùng vào việc gì?" },
      { jp: "そのうわさが本当だとすれば、大変なことになる。", vi: "Nếu cho rằng tin đồn đó là thật thì sẽ thành chuyện lớn đấy." },
      { jp: "来月引っ越すとしたら、そろそろ部屋を探し始めたほうがいい。", vi: "Giả sử tháng sau chuyển nhà thì nên bắt đầu tìm phòng dần là vừa." }
    ],
    quiz: [
      {
        q: "もし一日だけ子どもに戻れる（　　）、何をしたいですか。",
        options: ["とたんに", "につれて", "としたら", "おかげで"],
        answer: 2,
        explain: "Đặt giả định phi thực tế 'nếu có thể quay lại làm trẻ con chỉ 1 ngày' → としたら.",
        why: ["Sai: とたんに đi sau Vた diễn tả sự việc xảy ra ngay tức khắc, không dùng cho giả định.", "Sai: につれて diễn tả biến đổi tỷ lệ thuận 'càng… càng…', không hợp nghĩa.", "Đúng: としたら nối sau thể thường 戻れる để nêu giả định tưởng tượng.", "Sai: おかげで là 'nhờ vào…' (nguyên nhân thực tế), không hợp với câu hỏi giả định もし."]
      },
      {
        q: "この計画が（　　）とすれば、もう一度最初からやり直すしかない。",
        options: ["無理だ", "無理な", "無理の", "無理に"],
        answer: 0,
        explain: "Tính từ đuôi な đứng trước とすれば dùng thể thường giữ だ → 無理だとすれば.",
        why: ["Đúng: trước とすれば／としたら, tính từ な và danh từ giữ nguyên だ (無理だとすれば).", "Sai: 無理な là dạng bổ nghĩa danh từ, không đứng trực tiếp trước とすれば.", "Sai: 無理 là tính từ な nên không đi với の trước とすれば.", "Sai: 無理に là phó từ 'một cách miễn cưỡng', không làm vị ngữ trước とすれば."]
      }
    ]
  },
  {
    id: "g5-1-2",
    week: 5, day: 1, dayTitle: "Giả định",
    pattern: "〜さえ〜ば",
    meaning: "chỉ cần… thì…",
    form: "N + さえ + Vば/Aければ/Aなら ／ Vます(bỏ ます) + さえすれば ／ Aく + さえあれば ／ Aで + さえあれば",
    note: "Nêu điều kiện tối thiểu duy nhất: chỉ cần thỏa mãn điều đó thì mọi vấn đề khác đều được giải quyết hoặc kết quả mong muốn sẽ xảy ra. Khi đi với danh từ, さえ thay thế は/が/を hoặc đứng sau các trợ từ khác như に/で/と (例: あなたとさえいれば). Không dùng để kể lại sự việc đã xảy ra một lần trong quá khứ.",
    examples: [
      { jp: "スマホさえあれば、道に迷っても安心だ。", vi: "Chỉ cần có điện thoại thông minh thì dù lạc đường cũng yên tâm." },
      { jp: "薬を飲みさえすれば、すぐ良くなりますよ。", vi: "Chỉ cần uống thuốc thôi là sẽ mau khỏe ngay." },
      { jp: "家賃が安くさえあれば、駅から少し遠くても構わない。", vi: "Chỉ cần tiền thuê nhà rẻ thì hơi xa ga một chút cũng không sao." }
    ],
    quiz: [
      {
        q: "自分（　　）楽しければ、周りの人はどうでもいいという考え方はよくない。",
        options: ["しか", "さえ", "こそ", "ばかり"],
        answer: 1,
        explain: "Cấu trúc N + さえ + Aければ = 'chỉ cần bản thân mình vui là được'.",
        why: ["Sai: しか bắt buộc đi với vị ngữ phủ định, không đi với 楽しければ.", "Đúng: さえ〜ば nêu điều kiện duy nhất 'chỉ cần mình vui thì…'.", "Sai: こそ nhấn mạnh chủ thể nhưng không tạo mẫu điều kiện tối thiểu 'chỉ cần…' với 〜ば.", "Sai: ばかり là 'chỉ toàn', không đi cặp với 〜ば để diễn tả điều kiện tối thiểu."]
      },
      {
        q: "毎日練習を（　　）さえすれば、誰でも泳げるようになる。",
        options: ["続ける", "続けて", "続けた", "続け"],
        answer: 3,
        explain: "Động từ đi với 〜さえすれば phải chia về gốc ます (bỏ ます) → 続けさえすれば.",
        why: ["Sai: thể từ điển 続ける không đứng trước さえすれば.", "Sai: thể て không kết hợp trực tiếp với さえすれば.", "Sai: thể た không đứng trước さえすれば.", "Đúng: Vます bỏ ます (続け) + さえすれば = 'chỉ cần tiếp tục luyện tập'."]
      }
    ]
  },
  {
    id: "g5-1-3",
    week: 5, day: 1, dayTitle: "Giả định",
    pattern: "〜ばよかった／〜ば〜のに（tiếc nuối）",
    meaning: "giá mà đã… thì tốt biết mấy (tiếc nuối việc đã qua)",
    form: "Vば／Vなければ + よかった ／ Vば／Vたら + Vたのに／Aかったのに",
    note: "Diễn tả sự hối tiếc về một việc trong quá khứ đã không làm (hoặc đã lỡ làm) nên dẫn tới kết quả hiện tại không như ý. Dạng phủ định 'giá mà đừng…' là 〜なければよかった. Cuối câu hay thêm のに (〜ばよかったのに) để bộc lộ cảm xúc tiếc nuối rõ hơn.",
    examples: [
      { jp: "こんなに混むなら、電車で来ればよかった。", vi: "Biết đông thế này thì giá mà đi tàu điện đến cho rồi." },
      { jp: "あのとき余計なことを言わなければよかったと後悔している。", vi: "Tôi đang hối hận rằng giá mà lúc đó đừng nói lời thừa thãi." },
      { jp: "もっと早く出発すれば、飛行機に間に合ったのに。", vi: "Giá mà xuất phát sớm hơn thì đã kịp chuyến bay rồi." }
    ],
    quiz: [
      {
        q: "雨が降ってきた。朝、傘を持って（　　）よかったなあ。",
        options: ["くると", "くるなら", "きては", "くれば"],
        answer: 3,
        explain: "Trời đổ mưa nên tiếc nuối buổi sáng đã không mang ô → 持ってくればよかった.",
        why: ["Sai: くると không đi với よかった để diễn tả sự tiếc nuối.", "Sai: くるならよかった không dùng để hối tiếc hành động đã bỏ lỡ trong quá khứ.", "Sai: きてはよかった sai ngữ pháp (〜ては không đi với よかった).", "Đúng: Vば + よかった diễn tả sự hối tiếc 'giá mà sáng nay mang ô theo'."]
      },
      {
        q: "セールで半額になっている！先週急いで（　　）よかったのに。",
        options: ["買わなければ", "買わないと", "買わなくて", "買わないなら"],
        answer: 0,
        explain: "Thấy hàng giảm nửa giá nên tiếc tuần trước lỡ vội mua → 'giá mà đừng mua' = 買わなければよかったのに.",
        why: ["Đúng: Vなければよかった(のに) diễn tả sự hối hận vì đã lỡ làm việc gì đó.", "Sai: 買わないと là 'nếu không mua thì…' (nghĩa vụ/hệ quả), không đi với よかったのに.", "Sai: 買わなくてよかった là 'may mà đã không mua', trái với thực tế đã mua và tiếc nuối ở のに.", "Sai: 買わないなら không dùng với よかったのに để hối hận việc tuần trước đã mua."]
      }
    ]
  },

  // ===== TUẦN 5 – NGÀY 2 =====
  {
    id: "g5-2-1",
    week: 5, day: 2, dayTitle: "Trái với mong đợi",
    pattern: "〜ても／〜たとしても",
    meaning: "cho dù… đi nữa thì vẫn…",
    form: "Vて／Aくて／Aで・Nで + も ／ V/Aい/Aな/N thể thường + としても",
    note: "Nêu điều kiện nghịch tiếp giả định: dù tình huống ở vế trước có xảy ra thì kết quả hay quyết tâm ở vế sau cũng không đổi. 〜たとしても nhấn mạnh mức độ giả định mạnh hơn 〜ても ('ngay cả trong trường hợp giả sử…') và thường đi kèm phó từ たとえ. Không dùng 〜たとしても cho sự việc đã thực sự xảy ra rồi.",
    examples: [
      { jp: "どんなに忙しくても、朝ご飯は必ず食べます。", vi: "Dù bận đến mấy tôi cũng nhất định ăn sáng." },
      { jp: "今からタクシーに乗ったとしても、始発の新幹線には間に合わないだろう。", vi: "Cho dù bây giờ có bắt taxi đi nữa thì chắc cũng không kịp chuyến Shinkansen đầu tiên." },
      { jp: "親に反対されたとしても、留学するつもりだ。", vi: "Cho dù có bị bố mẹ phản đối đi nữa, tôi vẫn định đi du học." }
    ],
    quiz: [
      {
        q: "たとえ失敗した（　　）、挑戦したことは無駄にならない。",
        options: ["おかげで", "とたんに", "としても", "ばかりに"],
        answer: 2,
        explain: "Phó từ たとえ đi cặp với 〜ても／〜としても = 'cho dù có thất bại đi nữa'.",
        why: ["Sai: おかげで là nguyên nhân thực tế mang kết quả tốt, không đi với たとえ.", "Sai: とたんに là 'ngay khoảnh khắc…', không đi với たとえ và sai nghĩa.", "Đúng: たとえ〜たとしても diễn tả giả định nhượng bộ 'cho dù có thất bại đi chăng nữa'.", "Sai: ばかりに là 'chỉ vì lỡ… nên dẫn đến kết quả xấu', không đi với たとえ."]
      },
      {
        q: "値段が少し（　　）、長く使えるかばんを買いたい。",
        options: ["高いのに", "高くても", "高かったら", "高いから"],
        answer: 1,
        explain: "Chưa mua túi, nêu điều kiện chấp nhận 'dù giá có hơi đắt một chút cũng muốn mua chiếc dùng được lâu' → 高くても.",
        why: ["Sai: のに dùng cho sự thật đã xác định, không dùng để nêu điều kiện giả định đi với mong muốn 買いたい.", "Đúng: Aくても nêu điều kiện nhượng bộ giả định, vế sau có thể là mong muốn hoặc ý chí.", "Sai: 高かったら là 'nếu đắt thì muốn mua', phi lý về mặt ý nghĩa.", "Sai: 高いから là 'vì đắt nên muốn mua', sai quan hệ nhân quả."]
      }
    ]
  },
  {
    id: "g5-2-2",
    week: 5, day: 2, dayTitle: "Trái với mong đợi",
    pattern: "〜のに",
    meaning: "mặc dù… vậy mà… (bất ngờ, phàn nàn, tiếc nuối)",
    form: "V/Aい thể thường + のに ／ Aな・N + な + のに",
    note: "Nối hai sự việc thực tế trái ngược nhau: vế sau xảy ra khác với điều đương nhiên được kỳ vọng từ vế trước, kèm sắc thái bất ngờ, trách móc hoặc tiếc nuối. Khác với 〜けれど, vế sau của 〜のに KHÔNG được dùng câu mệnh lệnh, rủ rê, nhờ vả hay ý định (×忙しいのに、手伝ってください). Lưu ý danh từ và tính từ な đều phải thêm な.",
    examples: [
      { jp: "目覚まし時計をセットしたのに、寝坊してしまった。", vi: "Mặc dù đã đặt đồng hồ báo thức rồi vậy mà vẫn ngủ quên mất." },
      { jp: "今日は日曜日なのに、父は朝から会社へ行った。", vi: "Hôm nay là Chủ nhật vậy mà bố tôi đã đến công ty từ sáng." },
      { jp: "せっかく作ったのに、誰も食べてくれなかった。", vi: "Mất công nấu vậy mà chẳng ai ăn cho." }
    ],
    quiz: [
      {
        q: "エアコンをつけている（　　）、部屋がちっとも涼しくならない。",
        options: ["のに", "ので", "ために", "ように"],
        answer: 0,
        explain: "Đang bật điều hòa (sự thật) mà phòng chẳng mát chút nào (trái kỳ vọng) → のに.",
        why: ["Đúng: のに diễn tả kết quả thực tế trái ngược với mong đợi.", "Sai: ので là 'vì đang bật điều hòa nên không mát', ngược logic nhân quả.", "Sai: ために chỉ mục đích hoặc nguyên nhân thuận chiều, sai nghĩa.", "Sai: ように chỉ mục đích 'để cho', không hợp với việc phòng không mát."]
      },
      {
        q: "彼は甘いものが大好き（　　）、ダイエット中でケーキを我慢している。",
        options: ["のに", "だのに", "でのに", "なのに"],
        answer: 3,
        explain: "Tính từ đuôi な (大好き) đứng trước のに phải chuyển だ thành な → 大好きなのに.",
        why: ["Sai: 大好き là tính từ な nên không ghép trực tiếp với のに mà thiếu な.", "Sai: không dùng だ trước のに (phải đổi だ thành な).", "Sai: でのに sai quy tắc chia (で dùng cho でも, không dùng cho のに).", "Đúng: Aな + な + のに → 大好きなのに."]
      }
    ]
  },
  {
    id: "g5-2-3",
    week: 5, day: 2, dayTitle: "Trái với mong đợi",
    pattern: "〜くせに",
    meaning: "mặc dù… thế mà lại… (trách móc, chê bai)",
    form: "V/Aい thể thường + くせに ／ Aな + な + くせに ／ N + の + くせに",
    note: "Giống 〜のに ở nghĩa 'mặc dù… nhưng…', song 〜くせに mang sắc thái phê phán, coi thường hoặc bực bội rõ rệt đối với một người cụ thể nên không dùng trong ngữ cảnh trang trọng. Hai vế phải có CÙNG chủ ngữ là người (không dùng cho thời tiết hay sự vật vô tri: ×雨が降っているくせに). Chú ý: danh từ đi với のくせに, còn tính từ な đi với なくせに.",
    examples: [
      { jp: "彼は何も知らないくせに、いつも偉そうなことを言う。", vi: "Anh ta chẳng biết gì thế mà lúc nào cũng nói giọng ra vẻ ta đây." },
      { jp: "自分でできるくせに、すぐ人に頼むのはやめなさい。", vi: "Tự mình làm được thế mà cứ hơi tí là nhờ người khác, bỏ kiểu đó đi." },
      { jp: "弟は子どものくせに、大人みたいな口をきく。", vi: "Em trai tôi mới là trẻ con mà ăn nói cứ như người lớn." }
    ],
    quiz: [
      {
        q: "あいつは約束を破った（　　）、謝りもしない。",
        options: ["おかげで", "くせに", "せいで", "ために"],
        answer: 1,
        explain: "Phê phán cùng một chủ ngữ ('hắn ta'): đã thất hứa mà còn chẳng thèm xin lỗi → くせに.",
        why: ["Sai: おかげで là 'nhờ vào', mang sắc thái biết ơn tích cực, hoàn toàn trái ngữ cảnh.", "Đúng: くせに diễn tả sự trách móc, bất bình với hành vi mâu thuẫn của đối phương.", "Sai: せいで là 'tại vì thất hứa nên không xin lỗi', sai quan hệ nhân quả.", "Sai: ために chỉ nguyên nhân hoặc mục đích, không mang nghĩa nghịch tiếp 'thế mà lại'."]
      },
      {
        q: "彼女は歌が上手（　　）、「全然歌えない」と遠慮している。",
        options: ["のくせに", "だくせに", "なくせに", "でくせに"],
        answer: 2,
        explain: "上手 là tính từ đuôi な nên nối với くせに bằng な → 上手なくせに.",
        why: ["Sai: のくせに chỉ dùng sau danh từ (例: 学生のくせに), không dùng sau tính từ な.", "Sai: không giữ だ trước くせに.", "Đúng: Aな + な + くせに → 上手なくせに.", "Sai: でくせに sai ngữ pháp kết nối."]
      }
    ]
  },

  // ===== TUẦN 5 – NGÀY 3 =====
  {
    id: "g5-3-1",
    week: 5, day: 3, dayTitle: "So với tiêu chuẩn",
    pattern: "〜にしては",
    meaning: "so với… thì lại… (khác với tiêu chuẩn thông thường)",
    form: "V/Aい/Aな/N thể thường (Aな/N bỏ だ) + にしては",
    note: "Đưa ra một sự thật cụ thể (tuổi tác, thời gian học, mùa, danh tiếng…) làm mốc chuẩn, rồi nhận xét thực tế lại khác hẳn mức người ta thường hình dung về mốc đó. Thường đi với danh từ hoặc mệnh đề chỉ trường hợp cụ thể (例: 初めてにしては上手だ). Không nối trực tiếp sau tính từ chỉ mức độ chung như 高いにしては (khi đó phải dùng 〜わりには).",
    examples: [
      { jp: "彼は日本に来て半年にしては、日本語がとても自然だ。", vi: "So với một người mới sang Nhật nửa năm thì tiếng Nhật của anh ấy rất tự nhiên." },
      { jp: "4月にしては今日はずいぶん寒いですね。", vi: "So với tháng 4 thì hôm nay lạnh quá nhỉ." },
      { jp: "このケーキ、初めて作ったにしてはよくできているよ。", vi: "Chiếc bánh này so với lần đầu làm thì khéo lắm đấy." }
    ],
    quiz: [
      {
        q: "田中さんのお父さんは70歳（　　）若く見える。",
        options: ["にとって", "について", "にしては", "によって"],
        answer: 2,
        explain: "Lấy mốc 70 tuổi làm tiêu chuẩn thông thường, nhận xét thực tế trông trẻ hơn mức đó → にしては.",
        why: ["Sai: にとって là 'đối với ai đó' (quan điểm đánh giá), 70歳にとって sai nghĩa.", "Sai: について là 'về chủ đề…', không hợp với 若く見える.", "Đúng: N + にしては = 'so với độ tuổi 70 thì trông trẻ'.", "Sai: によって chỉ nguyên nhân/phương tiện/tùy theo, không mang nghĩa đối chiếu với tiêu chuẩn."]
      },
      {
        q: "プロが撮った写真（　　）、あまりきれいじゃないね。",
        options: ["にしては", "としても", "につれて", "にしたがって"],
        answer: 0,
        explain: "Ảnh đã do dân chuyên nghiệp chụp (sự thật) mà nhìn không đẹp lắm (trái chuẩn kỳ vọng) → にしては.",
        why: ["Đúng: N + にしては nhận xét thực tế không tương xứng với tiêu chuẩn 'ảnh dân chuyên chụp'.", "Sai: としても dùng cho giả định, không hợp khi đang nhìn bức ảnh thật trước mắt và nhận xét ね.", "Sai: につれて là 'càng… càng…', không đi sau danh từ kiểu này và sai nghĩa.", "Sai: にしたがって là 'tuân theo / cùng với sự thay đổi', sai cả cấu trúc lẫn nghĩa."]
      }
    ]
  },
  {
    id: "g5-3-2",
    week: 5, day: 3, dayTitle: "So với tiêu chuẩn",
    pattern: "〜わりに(は)",
    meaning: "tuy… nhưng tương đối…, so với mức độ… thì lại…",
    form: "V/Aい thể thường + わりに(は) ／ Aな + な + わりに(は) ／ N + の + わりに(は)",
    note: "So sánh hai mặt của cùng một sự việc và thấy chúng không tương xứng theo tỷ lệ thông thường (giá rẻ mà ngon, ăn nhiều mà gầy). Rất hay đi với tính từ hoặc danh từ chỉ mức độ, tỷ lệ (高いわりに、値段のわりに) — điểm mà 〜にしては không dùng được. Chú ý kết nối: danh từ phải có の (年齢のわりに), tính từ な phải có な (便利なわりに).",
    examples: [
      { jp: "このワインは値段が安いわりにおいしい。", vi: "Chai rượu vang này tuy giá rẻ nhưng khá ngon." },
      { jp: "たくさん食べたわりには、あまり太らなかった。", vi: "So với việc đã ăn rất nhiều thì tôi lại không béo lên mấy." },
      { jp: "このアパートは駅から近いわりに、家賃が高くない。", vi: "Căn hộ này tuy gần ga nhưng tiền thuê lại không đắt." }
    ],
    quiz: [
      {
        q: "このスマホは画面が大きい（　　）、軽くて持ちやすい。",
        options: ["にしては", "わりに", "につれて", "おかげで"],
        answer: 1,
        explain: "Sau tính từ 大きい dùng わりに để chỉ sự bất tương xứng về tỷ lệ: màn hình to nhưng lại nhẹ.",
        why: ["Sai: にしては không nối trực tiếp sau tính từ chỉ tính chất như 大きい.", "Đúng: Aい + わりに = 'so với việc màn hình lớn thì lại nhẹ'.", "Sai: につれて chỉ sự biến đổi song hành, không đi sau tính từ tĩnh 大きい.", "Sai: おかげで là 'nhờ màn hình lớn nên nhẹ', phi lý."]
      },
      {
        q: "あの店は場所が不便（　　）、いつもお客さんでいっぱいだ。",
        options: ["だわりに", "のわりに", "にわりに", "なわりに"],
        answer: 3,
        explain: "不便 là tính từ đuôi な nên trước わりに phải dùng な → 不便なわりに.",
        why: ["Sai: không giữ だ trước わりに.", "Sai: のわりに chỉ dùng cho danh từ (例: 値段のわりに), không dùng cho tính từ な.", "Sai: にわりに sai quy tắc kết nối.", "Đúng: Aな + な + わりに → 不便なわりに."]
      }
    ]
  },
  {
    id: "g5-3-3",
    week: 5, day: 3, dayTitle: "So với tiêu chuẩn",
    pattern: "〜にしても",
    meaning: "cho dù là… đi nữa (thì ít nhất cũng…)",
    form: "V/Aい/Aな/N thể thường (Aな/N bỏ だ) + にしても",
    note: "Người nói tạm thời chấp nhận, thông cảm với hoàn cảnh ở vế trước ('dù biết là bận / đùa…'), nhưng vẫn đưa ra ý kiến phê bình hoặc yêu cầu mức tối thiểu ở vế sau. Ngoài ra còn dùng dạng 〜にしても〜にしても để nêu hai khả năng ('dù làm hay không làm thì cũng…'). Sắc thái công nhận thực tế rõ hơn 〜としても.",
    examples: [
      { jp: "忙しいにしても、連絡ぐらいはできたはずだ。", vi: "Cho dù có bận đi nữa thì ít ra cũng phải liên lạc được một tiếng chứ." },
      { jp: "冗談にしても、そんなひどいことを言ってはいけない。", vi: "Cho dù là nói đùa đi nữa cũng không được nói lời quá đáng như vậy." },
      { jp: "参加するにしてもしないにしても、今日中に返事をしてください。", vi: "Dù tham gia hay không tham gia thì cũng hãy trả lời nội trong hôm nay." }
    ],
    quiz: [
      {
        q: "遅れる（　　）、事前に電話を一本入れるべきだ。",
        options: ["にしても", "にしては", "につれて", "によって"],
        answer: 0,
        explain: "Chấp nhận khả năng trễ nhưng nhắc nhở mức tối thiểu 'dù có trễ đi nữa thì cũng nên gọi báo trước' → にしても.",
        why: ["Đúng: Vる + にしても = 'cho dù có đến muộn đi nữa thì cũng nên…'.", "Sai: にしては là 'so với tiêu chuẩn… thì thực tế lại…', không đi với lời khuyên べきだ ở vế sau.", "Sai: につれて là 'càng… càng…', không hợp nghĩa.", "Sai: によって không nối trực tiếp sau động từ thể từ điển 遅れる."]
      },
      {
        q: "買うにしても（　　）にしても、まず実物を見てから決めよう。",
        options: ["買った", "買って", "買わない", "買おう"],
        answer: 2,
        explain: "Cặp cấu trúc Vるにしても Vないにしても = 'dù mua hay không mua thì cũng…'.",
        why: ["Sai: 買うにしても買ったにしても không tạo cặp đối lập hai lựa chọn.", "Sai: thể て không đứng trước にしても.", "Đúng: 買うにしても買わないにしても nêu hai phương án trái ngược nhưng cùng dẫn đến một hành động.", "Sai: thể ý chí 買おう không đứng trước にしても."]
      }
    ]
  },

  // ===== TUẦN 5 – NGÀY 4 =====
  {
    id: "g5-4-1",
    week: 5, day: 4, dayTitle: "Thay thế & so sánh",
    pattern: "〜かわりに",
    meaning: "thay vì… ／ thay cho… ／ bù lại, đổi lại…",
    form: "V/Aい thể thường + かわりに ／ Aな + な + かわりに ／ N + の + かわりに",
    note: "Có 3 cách dùng chính: (1) làm hành động B thay vì làm A (外食するかわりに自炊する); (2) người/vật B thay thế vị trí của A (父のかわりに私が行く — đi với danh từ + のかわりに); (3) đổi lại/bù lại mặt tốt-xấu hoặc trao đổi tương xứng (部屋が広いかわりに家賃が高い). Cần xem ngữ cảnh để hiểu đúng nghĩa thay thế hay đánh đổi.",
    examples: [
      { jp: "日曜日に出勤したかわりに、火曜日に休みをもらった。", vi: "Bù lại việc đi làm vào Chủ nhật, tôi được nghỉ vào thứ Ba." },
      { jp: "英語を教えてもらうかわりに、ベトナム語を教えている。", vi: "Đổi lại việc được dạy tiếng Anh, tôi dạy tiếng Việt cho bạn ấy." },
      { jp: "具合が悪い母のかわりに、私が夕食を作った。", vi: "Thay cho mẹ đang không khỏe, tôi đã nấu bữa tối." }
    ],
    quiz: [
      {
        q: "この仕事は給料がいい（　　）、残業がとても多い。",
        options: ["おかげで", "かわりに", "せいで", "ために"],
        answer: 1,
        explain: "Nêu hai mặt bù trừ của công việc: lương cao nhưng đổi lại làm thêm giờ rất nhiều → かわりに.",
        why: ["Sai: おかげで là 'nhờ lương cao nên tăng ca nhiều' (mang nghĩa biết ơn), sai logic.", "Đúng: かわりに diễn tả mặt đánh đổi/bù trừ giữa ưu điểm và nhược điểm.", "Sai: せいで đổ lỗi trực tiếp 'tại lương cao nên tăng ca nhiều', không tự nhiên bằng quan hệ đánh đổi.", "Sai: ために chỉ mục đích hoặc nguyên nhân, không nêu hai mặt đối ứng."]
      },
      {
        q: "出張中の部長（　　）かわりに、課長が会議に出席した。",
        options: ["だ", "な", "に", "の"],
        answer: 3,
        explain: "Danh từ nối với danh từ かわりに phải thêm trợ từ の → 部長のかわりに (thay cho trưởng phòng).",
        why: ["Sai: không dùng だ trước かわりに.", "Sai: な chỉ dùng cho tính từ đuôi な, không dùng sau danh từ 部長.", "Sai: nếu dùng động từ 代わる thì mới nói 部長に代わって, còn danh từ かわりに phải đi với の.", "Đúng: N + の + かわりに = 'thay mặt cho trưởng phòng'."]
      }
    ]
  },
  {
    id: "g5-4-2",
    week: 5, day: 4, dayTitle: "Thay thế & so sánh",
    pattern: "〜というより",
    meaning: "nói là… thì đúng hơn là… (điều chỉnh cách diễn đạt)",
    form: "V/Aい/Aな/N thể thường (Aな/N thường bỏ だ) + というより",
    note: "Trong mẫu AというよりB, người nói không phủ nhận hoàn toàn A nhưng cho rằng cách mô tả B chính xác và sát thực tế hơn A. Đầu vế B thường kèm むしろ ('đúng hơn là') hoặc cuối câu có といったほうがいい. Khác với 〜より đơn thuần (so sánh hơn kém giữa hai đối tượng khác nhau), 〜というより dùng để định nghĩa lại cùng một đối tượng.",
    examples: [
      { jp: "今日は涼しいというより、むしろ寒いくらいだ。", vi: "Hôm nay nói là lạnh thì đúng hơn là mát." },
      { jp: "彼は友だちというより、家族のような存在だ。", vi: "Anh ấy đối với tôi đúng hơn là người thân trong gia đình chứ không chỉ là bạn bè." },
      { jp: "この料理は辛いというより、しょっぱい感じがする。", vi: "Món này cảm giác mặn thì đúng hơn là cay." }
    ],
    quiz: [
      {
        q: "彼の部屋は広い（　　）、物が少なくてすっきりしている。",
        options: ["に比べて", "につれて", "というより", "おかげで"],
        answer: 2,
        explain: "Đính chính nhận xét về căn phòng: nói là ít đồ nên gọn gàng thì đúng hơn là rộng → というより.",
        why: ["Sai: に比べて đi sau danh từ để so sánh hai đối tượng, không nối trực tiếp sau tính từ 広い.", "Sai: につれて chỉ sự thay đổi kéo theo, không đi sau tính từ tĩnh 広い.", "Đúng: AというよりB dùng để chọn cách mô tả B sát thực tế hơn A.", "Sai: おかげで là 'nhờ phòng rộng nên ít đồ', phi lý."]
      },
      {
        q: "彼女は歌っているというより、音楽に合わせて（　　）いるみたいだ。",
        options: ["叫んで", "叫び", "叫ぶ", "叫んだ"],
        answer: 0,
        explain: "So sánh hai cách mô tả hành động đang diễn ra: 'hét theo nhạc thì đúng hơn là đang hát' → Vて + いる = 叫んでいる.",
        why: ["Đúng: 叫んで＋いる tạo thể tiếp diễn tương ứng với 歌っている ở vế trước.", "Sai: gốc ます 叫び không nối trực tiếp với いる.", "Sai: thể từ điển 叫ぶ không đứng trực tiếp trước いる.", "Sai: thể た 叫んだ không nối trực tiếp với いる."]
      }
    ]
  },
  {
    id: "g5-4-3",
    week: 5, day: 4, dayTitle: "Thay thế & so sánh",
    pattern: "〜に比べて／〜に比べると",
    meaning: "so với…",
    form: "N + に比べて／に比べると（／に比べ）",
    note: "Đặt hai đối tượng (hoặc hai thời điểm, khu vực) cạnh nhau để nêu sự khác biệt về mức độ hay tính chất. Có thể thay に bằng と (〜と比べて) với nghĩa tương đương. Nếu muốn nối sau mệnh đề động từ/tính từ thì phải danh từ hóa bằng の hoặc こと (例: 去年行ったのに比べて).",
    examples: [
      { jp: "今年は去年に比べて、台風の数が多い。", vi: "Năm nay so với năm ngoái thì số lượng bão nhiều hơn." },
      { jp: "兄に比べると、弟のほうがずっと社交的だ。", vi: "So với anh trai thì người em hòa đồng hơn hẳn." },
      { jp: "バスは電車に比べて時間がかかるが、運賃が安い。", vi: "Xe buýt so với tàu điện thì tốn thời gian hơn nhưng giá vé rẻ." }
    ],
    quiz: [
      {
        q: "都会（　　）比べて、田舎は夜がとても静かだ。",
        options: ["を", "で", "へ", "に"],
        answer: 3,
        explain: "Cấu trúc so sánh: N + に比べて (hoặc と比べて) = 'so với thành phố'.",
        why: ["Sai: 都会を比べて là 'đem thành phố ra so sánh (với cái gì?)', thiếu đối tượng đối chiếu.", "Sai: trợ từ で chỉ nơi chốn/phương tiện, không tạo mẫu 'so với…'.", "Sai: trợ từ へ chỉ phương hướng, không đi với 比べて.", "Đúng: N + に比べて = 'so với thành phố thì nông thôn ban đêm rất yên tĩnh'."]
      },
      {
        q: "若いころ（　　）、最近は疲れが取れにくくなった。",
        options: ["につれて", "に比べると", "にしたがって", "によって"],
        answer: 1,
        explain: "Đối chiếu hiện tại (最近) với thời trẻ (若いころ) để nêu sự khác biệt → に比べると.",
        why: ["Sai: につれて đi với danh từ chỉ sự biến đổi (成長につれて), không đi với mốc thời gian tĩnh 若いころ.", "Đúng: N + に比べると so sánh tình trạng hiện nay với hồi còn trẻ.", "Sai: にしたがって đòi hỏi sự biến đổi song hành hoặc quy tắc tuân theo, không dùng với 若いころ.", "Sai: によって chỉ nguyên nhân/phương tiện/tùy theo, không mang nghĩa so sánh hai thời điểm."]
      }
    ]
  },

  // ===== TUẦN 5 – NGÀY 5 =====
  {
    id: "g5-5-1",
    week: 5, day: 5, dayTitle: "Điều kiện đặc biệt",
    pattern: "〜なら",
    meaning: "nếu là… ／ nếu định… (nhận thông tin từ đối phương để khuyên, đề xuất)",
    form: "V/Aい/Aな/N thể thường (Aな/N bỏ だ) + なら（／なのなら）",
    note: "Khác với 〜たら (vế trước phải xảy ra xong mới tới vế sau), 〜なら đón lấy thông tin đối phương vừa nói làm chủ đề hoặc giả định dự định sắp tới, rồi đưa ra lời khuyên, gợi ý ở vế sau (例: 京都へ行くならこの本を貸すよ — cho mượn sách TRƯỚC khi đi). Không dùng 〜なら cho quy luật tự nhiên tất yếu (×春になるなら花が咲く).",
    examples: [
      { jp: "パソコンを買うなら、駅前の電気屋が安くておすすめですよ。", vi: "Nếu cậu định mua máy tính thì cửa hàng điện máy trước ga rẻ và đáng mua lắm đấy." },
      { jp: "「山田さんを探しているんですが。」「山田さんなら、さっき会議室に入りましたよ。」", vi: "「Tôi đang tìm anh Yamada.」「Nếu là anh Yamada thì vừa vào phòng họp lúc nãy đấy.」" },
      { jp: "もう使わないなら、その本を私にくれませんか。", vi: "Nếu bạn không dùng nữa thì cho tôi cuốn sách đó được không?" }
    ],
    quiz: [
      {
        q: "温泉へ（　　）、このガイドブックを貸してあげますよ。",
        options: ["行くなら", "行ったら", "行くと", "行くのに"],
        answer: 0,
        explain: "Cho mượn sách hướng dẫn TRƯỚC khi người kia đi suối nước nóng → phải dùng 行くなら (nếu cậu định đi).",
        why: ["Đúng: Vるなら nêu điều kiện về dự định của đối phương, hành động vế sau (cho mượn sách) diễn ra trước khi đi.", "Sai: 行ったら đòi hỏi việc 'đi tới suối nước nóng' xong rồi mới cho mượn sách, ngược trình tự thời gian.", "Sai: 行くと dùng cho kết quả tất yếu và không đi với câu đề nghị/hứa hẹn あげますよ.", "Sai: 行くのに là 'mặc dù đi… vậy mà…', hoàn toàn sai nghĩa."]
      },
      {
        q: "「はさみ、どこにあるか知らない？」「はさみ（　　）、引き出しの中にあるよ。」",
        options: ["だと", "たら", "なら", "ば"],
        answer: 2,
        explain: "Nhắc lại danh từ đối phương vừa hỏi làm chủ đề ('nếu hỏi cái kéo thì…') → N + なら.",
        why: ["Sai: はさみだと không dùng để bắt lại chủ đề câu hỏi và chỉ vị trí đồ vật như vậy.", "Sai: danh từ không ghép trực tiếp với たら (phải là だったら, mà nghĩa cũng không phải đón chủ đề).", "Đúng: N + なら dùng để đón lấy chủ đề người nghe vừa nhắc tới rồi cung cấp thông tin.", "Sai: ば không nối trực tiếp sau danh từ."]
      }
    ]
  },
  {
    id: "g5-5-2",
    week: 5, day: 5, dayTitle: "Điều kiện đặc biệt",
    pattern: "〜たら（phát hiện bất ngờ）",
    meaning: "khi… thì (phát hiện ra kết quả bất ngờ)",
    form: "Vた + ら、〜た（cuối câu luôn ở thì quá khứ）",
    note: "Ngoài nghĩa điều kiện 'nếu…', 〜たら còn dùng để kể lại sự việc đã xảy ra một lần trong quá khứ: khi thực hiện hành động A thì tình cờ phát hiện ra tình huống hay kết quả B ngoài dự kiến. Vế sau BẮT BUỘC là sự thật đã xảy ra (thì quá khứ, không dùng câu mệnh lệnh, ý chí hay rủ rê). Trong văn viết có thể dùng 〜と với sắc thái tương tự.",
    examples: [
      { jp: "朝起きて窓を開けたら、外は一面雪だった。", vi: "Sáng ngủ dậy mở cửa sổ ra thì thấy bên ngoài tuyết phủ trắng xóa." },
      { jp: "久しぶりに実家へ帰ったら、駅前に新しいビルができていた。", vi: "Lâu ngày về thăm quê thì thấy trước ga đã mọc lên một tòa nhà mới." },
      { jp: "箱を開けてみたら、中からかわいい子猫が出てきた。", vi: "Thử mở chiếc hộp ra thì một chú mèo con dễ thương chui ra từ bên trong." }
    ],
    quiz: [
      {
        q: "急いで駅まで（　　）、電車はもう出た後だった。",
        options: ["走れば", "走ったら", "走るなら", "走っても"],
        answer: 1,
        explain: "Kể lại sự việc một lần trong quá khứ: vội chạy ra đến ga thì phát hiện tàu đã chạy mất rồi → 走ったら.",
        why: ["Sai: 走れば là điều kiện giả định/quy luật chung, không dùng nối hai sự việc thực tế xảy ra một lần trong quá khứ.", "Đúng: Vたら…〜た diễn tả khi làm hành động trước thì phát hiện tình huống bất ngờ ở vế sau.", "Sai: 走るなら dùng cho dự định chưa xảy ra, không khớp với vế kết quá khứ だった.", "Sai: 走っても là 'dù có chạy…', không diễn tả trình tự 'chạy tới nơi thì thấy tàu đã đi'."]
      },
      {
        q: "新しい靴を履いて一日歩いたら、足が痛く（　　）。",
        options: ["なろう", "なりたい", "なるだろう", "なってしまった"],
        answer: 3,
        explain: "Mẫu 〜たら chỉ kết quả thực tế phát sinh sau hành động quá khứ → vế sau phải ở thì quá khứ なってしまった.",
        why: ["Sai: thể ý chí なろう không thể làm kết quả phát sinh ngoài ý muốn.", "Sai: なりたい là mong muốn 'muốn bị đau chân', vừa sai ngữ pháp kết quả vừa phi lý.", "Sai: なるだろう là phỏng đoán tương lai, không khớp với kết quả thực tế đã xảy ra.", "Đúng: なってしまった diễn tả kết quả không mong muốn đã xảy ra sau khi đi bộ cả ngày."]
      }
    ]
  },
  {
    id: "g5-5-3",
    week: 5, day: 5, dayTitle: "Điều kiện đặc biệt",
    pattern: "〜場合(は)",
    meaning: "trong trường hợp…",
    form: "V/Aい thể thường + 場合(は) ／ Aな + な + 場合(は) ／ N + の + 場合(は)",
    note: "Dùng khi giả định một tình huống đặc biệt, ít xảy ra hơn bình thường (sự cố, khẩn cấp, mưa bão, vắng mặt…) để hướng dẫn cách xử lý ở vế sau. Mang sắc thái trang trọng, hay dùng trong thông báo, nội quy, hướng dẫn sử dụng hơn là 〜たら trong hội thoại thân mật. Với sự việc giả định đã hoàn tất, tiếng Nhật rất hay dùng Vた場合 (例: 遅れた場合は).",
    examples: [
      { jp: "火事や地震の場合は、エレベーターを使わないでください。", vi: "Trong trường hợp có hỏa hoạn hoặc động đất, xin đừng sử dụng thang máy." },
      { jp: "明日雨が降った場合は、運動会は来週に延期されます。", vi: "Trong trường hợp ngày mai trời mưa, hội thao sẽ được hoãn sang tuần sau." },
      { jp: "パスワードを忘れた場合は、こちらをクリックしてください。", vi: "Trong trường hợp quên mật khẩu, vui lòng nhấp vào đây." }
    ],
    quiz: [
      {
        q: "ご都合が悪い（　　）は、前日までにご連絡ください。",
        options: ["とき", "ところ", "場合", "わけ"],
        answer: 2,
        explain: "Thông báo lịch sự nêu tình huống giả định 'trong trường hợp anh/chị không thu xếp được' → 場合は.",
        why: ["Sai: ときは thường chỉ thời điểm theo lệ thường, không chuẩn văn phong thông báo xử lý tình huống giả định bằng 場合は.", "Sai: ところは chỉ đúng thời điểm hành động đang/sắp/vừa diễn ra, không mang nghĩa 'trong trường hợp'.", "Đúng: 場合は dùng chuẩn xác trong thông báo trang trọng để nêu cách xử lý cho một tình huống giả định.", "Sai: わけは là 'lý do là…', hoàn toàn sai cấu trúc và ý nghĩa."]
      },
      {
        q: "万一、事故（　　）場合は、すぐに警察に連絡してください。",
        options: ["の", "な", "だ", "に"],
        answer: 0,
        explain: "Danh từ (事故) bổ nghĩa cho danh từ 場合 phải nối bằng trợ từ の → 事故の場合は.",
        why: ["Đúng: N + の + 場合(は) = 'trong trường hợp xảy ra tai nạn'.", "Sai: な chỉ dùng sau tính từ đuôi な (例: 必要な場合), không dùng sau danh từ 事故.", "Sai: だ không thể đứng trước danh từ 場合.", "Sai: に không nối trực tiếp danh từ với 場合."]
      }
    ]
  },

  // ===== TUẦN 6 – NGÀY 1 =====
  {
    id: "g6-1-1",
    week: 6, day: 1, dayTitle: "Đối tượng",
    pattern: "〜について",
    meaning: "về… (chủ đề nói, viết, suy nghĩ, tìm hiểu)",
    form: "N + について（／につきまして） ／ N1 + についての + N2",
    note: "Chỉ chủ đề cụ thể mà hành động ngôn ngữ hoặc tư duy hướng tới, thường đi với các động từ như 話す、書く、調べる、考える、質問する. Khi bổ nghĩa cho danh từ phía sau thì bắt buộc thêm の: 〜についての＋N (例: 日本文化についての本). Dạng lịch sự hơn trong bài thuyết trình là 〜につきまして.",
    examples: [
      { jp: "卒業論文では、日本のアニメ文化について書くつもりだ。", vi: "Trong luận văn tốt nghiệp, tôi dự định viết về văn hóa anime của Nhật Bản." },
      { jp: "新商品のデザインについて、皆さんのご意見を聞かせてください。", vi: "Xin hãy cho tôi nghe ý kiến của mọi người về thiết kế sản phẩm mới." },
      { jp: "将来の働き方についてのアンケートに答えた。", vi: "Tôi đã trả lời bảng khảo sát về cách làm việc trong tương lai." }
    ],
    quiz: [
      {
        q: "来週の授業では、環境問題（　　）グループで話し合います。",
        options: ["にとって", "について", "によって", "につれて"],
        answer: 1,
        explain: "Thảo luận nhóm 'về' chủ đề vấn đề môi trường → 環境問題について話し合う.",
        why: ["Sai: にとって là 'đối với ai đó' (đánh giá từ góc nhìn), không đi với động từ 話し合う.", "Đúng: N + について chỉ chủ đề của hoạt động thảo luận 話し合う.", "Sai: によって chỉ phương tiện/nguyên nhân/tùy theo, không chỉ chủ đề thảo luận.", "Sai: につれて là 'càng… càng…', sai hoàn toàn ngữ nghĩa."]
      },
      {
        q: "日本の食文化（　　）レポートを来週までに提出しなければならない。",
        options: ["について", "についた", "についてな", "についての"],
        answer: 3,
        explain: "Khi 〜について bổ nghĩa cho danh từ レポート phía sau thì dùng dạng 〜についての＋N.",
        why: ["Sai: について bổ nghĩa cho động từ, không đứng trực tiếp trước danh từ レポート mà thiếu の.", "Sai: 〜についた là động từ つく (dính/đến), không mang nghĩa 'về chủ đề…'.", "Sai: について không phải tính từ đuôi な nên không thêm な.", "Đúng: N1 + についての + N2 = 'bài báo cáo về văn hóa ẩm thực Nhật Bản'."]
      }
    ]
  },
  {
    id: "g6-1-2",
    week: 6, day: 1, dayTitle: "Đối tượng",
    pattern: "〜に対して",
    meaning: "đối với… (thái độ, hành vi hướng tới đối tượng) ／ trái ngược với…",
    form: "N + に対して ／ N1 + に対する + N2 ／ Mệnh đề thể thường (Aな/N + な/である) + のに対して",
    note: "Có 2 nghĩa trọng tâm ở N3: (1) chỉ đối tượng tiếp nhận thái độ, cảm xúc, hành động (お年寄りに対して親切にする、質問に対して答える); (2) đặt hai sự việc đối lập nhau 'trái với A thì B…' (兄が活発なのに対して、弟はおとなしい). Khi bổ nghĩa cho danh từ dùng dạng chuẩn 〜に対する＋N.",
    examples: [
      { jp: "誰に対しても礼儀正しく接することが大切だ。", vi: "Việc cư xử lễ phép đối với bất kỳ ai cũng đều quan trọng." },
      { jp: "政治に対する若者の関心が少しずつ高まっている。", vi: "Sự quan tâm của giới trẻ đối với chính trị đang tăng dần từng chút một." },
      { jp: "昼間は暑かったのに対して、夜は急に冷え込んだ。", vi: "Trái ngược với ban ngày trời nóng, ban đêm đột ngột trở lạnh." }
    ],
    quiz: [
      {
        q: "あのお店は、お客さん（　　）いつも丁寧な対応をしている。",
        options: ["に対して", "について", "によって", "につれて"],
        answer: 0,
        explain: "Cách cư xử, phục vụ hướng tới đối tượng là khách hàng → お客さんに対して.",
        why: ["Đúng: N + に対して chỉ đối tượng mà thái độ/cách ứng xử hướng tới.", "Sai: について chỉ chủ đề suy nghĩ/nói viết ('về khách hàng'), không chỉ đối tượng tiếp đón.", "Sai: によって là 'bởi khách hàng / tùy theo khách hàng', không hợp với いつも丁寧な対応.", "Sai: につれて là 'cùng với sự thay đổi của…', sai nghĩa."]
      },
      {
        q: "今年の夏は、北部で雨が多い（　　）、南部では水不足が続いている。",
        options: ["について", "にとって", "のに対して", "のおかげで"],
        answer: 2,
        explain: "Đối lập hai khu vực: miền Bắc mưa nhiều, trái lại miền Nam thiếu nước → Mệnh đề + のに対して.",
        why: ["Sai: について đi sau danh từ, không nối trực tiếp sau tính từ 多い.", "Sai: にとって đi sau danh từ chỉ người/tổ chức, không nối sau 多い.", "Đúng: Aい + のに対して dùng để đối chiếu hai thực tế trái ngược nhau.", "Sai: のおかげで sai ngữ pháp (không thêm の sau 多い trước おかげで) và sai hoàn toàn nghĩa."]
      }
    ]
  },
  {
    id: "g6-1-3",
    week: 6, day: 1, dayTitle: "Đối tượng",
    pattern: "〜に関して",
    meaning: "liên quan đến…, về… (trang trọng, phạm vi rộng hơn について)",
    form: "N + に関して（は／も） ／ N1 + に関する + N2",
    note: "Gần nghĩa với 〜について nhưng trang trọng hơn, thường dùng trong thông báo, công việc, báo chí, và bao quát cả những vấn đề xoay quanh đối tượng chứ không chỉ riêng bản thân đối tượng đó. Khi bổ nghĩa cho danh từ, dạng phổ biến nhất trong văn viết là 〜に関する＋N (ngoài ra cũng có 〜に関しての＋N).",
    examples: [
      { jp: "この事件に関しては、警察が現在詳しく調査している。", vi: "Liên quan đến vụ việc này, hiện cảnh sát đang điều tra chi tiết." },
      { jp: "留学の手続きに関する資料をメールでお送りします。", vi: "Tôi xin gửi qua email tài liệu liên quan đến thủ tục du học." },
      { jp: "個人情報の取り扱いに関して、新しい規則が決まった。", vi: "Một quy định mới đã được quyết định liên quan đến việc xử lý thông tin cá nhân." }
    ],
    quiz: [
      {
        q: "採用試験（　　）お問い合わせは、人事部までご連絡ください。",
        options: ["に関したの", "に関して", "に関する", "に関す"],
        answer: 2,
        explain: "Bổ nghĩa cho danh từ お問い合わせ phía sau trong văn phong trang trọng → 採用試験に関するお問い合わせ.",
        why: ["Sai: không thêm の sau động từ chia quá khứ に関した.", "Sai: に関して không bổ nghĩa trực tiếp cho danh từ nếu không có の.", "Đúng: N1 + に関する + N2 = 'mọi thắc mắc liên quan đến kỳ thi tuyển dụng'.", "Sai: dạng định ngữ chuẩn là 関する, không dùng 関す."]
      },
      {
        q: "その計画の予算（　　）は、まだ何も決まっておりません。",
        options: ["をはじめ", "に関して", "につれて", "によって"],
        answer: 1,
        explain: "Nêu phạm vi vấn đề trong câu trả lời trang trọng: 'liên quan đến ngân sách của kế hoạch đó thì…' → に関しては.",
        why: ["Sai: をはじめ dùng để nêu ví dụ tiêu biểu mở đầu danh sách, không đi với は…何も決まっていない.", "Đúng: N + に関しては nêu chủ đề/phạm vi vấn đề một cách trang trọng.", "Sai: につれて không kết hợp với は và sai nghĩa.", "Sai: によっては là 'tùy theo ngân sách mà có trường hợp…', không hợp với まだ何も決まっておりません."]
      }
    ]
  },

  // ===== TUẦN 6 – NGÀY 2 =====
  {
    id: "g6-2-1",
    week: 6, day: 2, dayTitle: "Lập trường",
    pattern: "〜にとって",
    meaning: "đối với… (nhìn từ lập trường, quan điểm đánh giá của ai)",
    form: "N (người/tổ chức) + にとって（は／も） ／ N1 + にとっての + N2",
    note: "Đứng từ vị trí của N để đưa ra nhận định, đánh giá về mức độ quan trọng, khó dễ, cần thiết… nên vị ngữ phía sau thường là tính từ hoặc danh từ mang tính đánh giá (大切だ、難しい、宝物だ). Khác với 〜に対して (hành động/thái độ hướng TỚI đối tượng, 例: 先生に対して失礼だ), 〜にとって không đi với động từ hành động trực tiếp (×母にとってプレゼントをあげる).",
    examples: [
      { jp: "外国人にとって、漢字の読み方を覚えるのは大変だ。", vi: "Đối với người nước ngoài, việc nhớ cách đọc chữ Hán rất vất vả." },
      { jp: "この古い時計は、祖父からもらった私にとって大切な宝物です。", vi: "Chiếc đồng hồ cũ này được ông nội tặng, đối với tôi là báu vật quan trọng." },
      { jp: "会社にとって一番の財産は、そこで働く社員だ。", vi: "Đối với công ty, tài sản lớn nhất chính là những nhân viên làm việc ở đó." }
    ],
    quiz: [
      {
        q: "一人暮らしの学生（　　）、栄養のバランスをとるのは簡単ではない。",
        options: ["について", "にとって", "によって", "として"],
        answer: 1,
        explain: "Vế sau là nhận định đánh giá 簡単ではない (không hề dễ) nhìn từ góc độ sinh viên sống một mình → にとって.",
        why: ["Sai: について là 'về chủ đề sinh viên…', không khớp với vị ngữ đánh giá độ khó.", "Đúng: N + にとって nêu lập trường của người chịu sự đánh giá 'không dễ dàng'.", "Sai: によって chỉ chủ thể bị động hoặc phương tiện, không đi với tính từ đánh giá 簡単ではない.", "Sai: として là 'với tư cách là…', dùng khi chủ ngữ hành động dưới vai trò đó, không dùng cho câu đánh giá độ khó kiểu này."]
      },
      {
        q: "子どもにとって、毎日十分に（　　）とても大切だ。",
        options: ["遊ぼう", "遊べと", "遊んでください", "遊ぶことは"],
        answer: 3,
        explain: "Mẫu 〜にとって đòi hỏi vế sau là một nhận định đánh giá (〜は大切だ), không đi với mệnh lệnh hay rủ rê.",
        why: ["Sai: 遊ぼう là câu rủ rê/ý chí, không kết hợp trực tiếp với とても大切だ.", "Sai: 遊べととても大切だ sai hoàn toàn cấu trúc câu.", "Sai: 遊んでください là câu yêu cầu, không thể đứng trước とても大切だ.", "Đúng: 遊ぶことはとても大切だ tạo mệnh đề đánh giá 'việc vui chơi đầy đủ là rất quan trọng đối với trẻ em'."]
      }
    ]
  },
  {
    id: "g6-2-2",
    week: 6, day: 2, dayTitle: "Lập trường",
    pattern: "〜として",
    meaning: "với tư cách là…, với vai trò là…",
    form: "N + として（は／も） ／ N1 + としての + N2",
    note: "Xác định rõ danh phận, nghề nghiệp, cương vị, công dụng hoặc phân loại của danh từ đứng trước (例: 留学生として来日する、ペットとして飼う). Khác với 〜にとって (chỉ đi với câu đánh giá), 〜として đi thoải mái với động từ chỉ hành động thực hiện dưới vai trò đó. Khi bổ nghĩa cho danh từ phía sau thì dùng 〜としての＋N.",
    examples: [
      { jp: "彼は日本の代表として国際会議に出席した。", vi: "Anh ấy đã tham dự hội nghị quốc tế với tư cách là đại diện của Nhật Bản." },
      { jp: "この地域は、桜の名所として全国的に知られている。", vi: "Khu vực này được biết đến trên toàn quốc như một địa danh nổi tiếng về hoa anh đào." },
      { jp: "社会人としてのマナーを身につけなければならない。", vi: "Phải rèn luyện cho mình tác phong ứng xử với tư cách là một người đi làm." }
    ],
    quiz: [
      {
        q: "私は来年、交換留学生（　　）大阪の大学へ行く予定だ。",
        options: ["として", "にとって", "について", "に対して"],
        answer: 0,
        explain: "Đi học ở đại học tại Osaka 'với tư cách là du học sinh trao đổi' → 交換留学生として.",
        why: ["Đúng: N + として xác định tư cách, danh phận khi thực hiện hành động 行く.", "Sai: にとって chỉ góc nhìn đánh giá, không đi với động từ hành động 行く予定だ.", "Sai: について là 'về chủ đề du học sinh', không hợp ngữ cảnh.", "Sai: に対して là 'hướng tới du học sinh', sai hoàn toàn ý nghĩa."]
      },
      {
        q: "医者（　　）責任を忘れずに、患者と向き合いたい。",
        options: ["とした", "とする", "としての", "としてな"],
        answer: 2,
        explain: "Khi 〜として bổ nghĩa cho danh từ 責任 phía sau thì thêm の → 医者としての責任 (trách nhiệm với tư cách một bác sĩ).",
        why: ["Sai: とした ở đây không mang nghĩa 'với tư cách là'.", "Sai: 医者とする責任 không diễn tả 'trách nhiệm trên cương vị bác sĩ'.", "Đúng: N1 + としての + N2 = 'trách nhiệm với tư cách là bác sĩ'.", "Sai: として không kết hợp với な."]
      }
    ]
  },
  {
    id: "g6-2-3",
    week: 6, day: 2, dayTitle: "Lập trường",
    pattern: "〜に代わって",
    meaning: "thay mặt cho…, thay thế cho…",
    form: "N + に代わって ／ N + に代わり（ましては）",
    note: "Dùng khi một người đại diện làm thay nhiệm vụ của người khác (thường trong bối cảnh trang trọng như phát biểu, giảng dạy, họp hành), hoặc khi công nghệ/phương tiện mới thay thế cái cũ. So với 〜のかわりに, 〜に代わって trang trọng hơn và KHÔNG dùng cho nghĩa 'đánh đổi/bù lại' (×高いに代わっておいいしい) hay 'thay vì làm V1 thì làm V2'.",
    examples: [
      { jp: "入院中の社長に代わって、副社長があいさつをした。", vi: "Thay mặt giám đốc đang nhập viện, phó giám đốc đã phát biểu chào mừng." },
      { jp: "手紙に代わって、メールやチャットが連絡の中心になった。", vi: "Thay thế cho thư tay, email và tin nhắn chat đã trở thành phương thức liên lạc chính." },
      { jp: "新郎新婦に代わりまして、一言お礼を申し上げます。", vi: "Thay mặt cô dâu chú rể, tôi xin gửi đôi lời cảm ơn." }
    ],
    quiz: [
      {
        q: "本日は病気の田中先生（　　）、佐藤先生が授業を担当します。",
        options: ["について", "にとって", "にしたがって", "に代わって"],
        answer: 3,
        explain: "Thầy Sato phụ trách tiết học thay cho thầy Tanaka bị ốm → 田中先生に代わって.",
        why: ["Sai: について là 'về thầy Tanaka', không hợp với việc đứng lớp dạy thay.", "Sai: にとって là 'đối với thầy Tanaka', không đi với động từ phụ trách tiết học.", "Sai: にしたがって là 'tuân theo / cùng với sự biến đổi', sai nghĩa.", "Đúng: N + に代わって = 'thay cho thầy Tanaka đang bị ốm'."]
      },
      {
        q: "近年、紙の切符（　　）代わって、ICカードが広く使われている。",
        options: ["を", "に", "で", "が"],
        answer: 1,
        explain: "Cấu trúc cái mới thay thế cái cũ: N(cũ) + に代わって、N(mới)が〜.",
        why: ["Sai: 代わる là tự động từ nên không lấy tân ngữ trực tiếp với を (phải là 〜に代わる).", "Đúng: N + に代わって = 'thay thế cho vé giấy, thẻ IC được sử dụng rộng rãi'.", "Sai: で không đi với 代わって trong mẫu thay thế đối tượng.", "Sai: nếu dùng が代わって thì chính vé giấy là chủ thể đi thay thế cái khác, ngược nghĩa câu."]
      }
    ]
  },

  // ===== TUẦN 6 – NGÀY 3 =====
  {
    id: "g6-3-1",
    week: 6, day: 3, dayTitle: "Chủ thể & phạm vi",
    pattern: "〜によって（chủ thể câu bị động）",
    meaning: "bởi…, do… (tác giả, người phát minh, thiết kế trong câu bị động)",
    form: "N + によって + V(ら)れる ／ N1 + による + N2",
    note: "Trong câu bị động nói về sự sáng tạo, phát minh, khám phá, thiết kế, viết tác phẩm, xây dựng… (書かれる、作られる、発明される、設計される), tác nhân thực hiện dùng 〜によって thay vì 〜に để văn phong trang trọng và làm rõ chủ thể sáng tạo. Không dùng 〜によって cho câu bị động phiền toái đời thường (例: 犬に噛まれた, không nói 犬によって噛まれた). Khi bổ nghĩa danh từ thì đổi thành 〜による＋N.",
    examples: [
      { jp: "この小説は、100年以上前に有名な作家によって書かれた。", vi: "Cuốn tiểu thuyết này được viết bởi một nhà văn nổi tiếng cách đây hơn 100 năm." },
      { jp: "電話はベルによって発明されたと言われている。", vi: "Người ta nói rằng điện thoại được phát minh bởi Bell." },
      { jp: "この美術館は、世界的な建築家によって設計された建物だ。", vi: "Bảo tàng mỹ thuật này là tòa nhà được thiết kế bởi một kiến trúc sư tầm cỡ thế giới." }
    ],
    quiz: [
      {
        q: "この新しい橋は、日本の技術者たち（　　）建設された。",
        options: ["について", "にとって", "によって", "に対して"],
        answer: 2,
        explain: "Chỉ chủ thể thực hiện việc xây dựng trong câu bị động 建設された → 技術者たちによって.",
        why: ["Sai: について là 'về các kỹ sư', không chỉ tác nhân xây cầu.", "Sai: にとって là 'đối với các kỹ sư' (đánh giá), không đi với động từ bị động 建設された.", "Đúng: N + によって nêu chủ thể tạo ra công trình trong câu bị động.", "Sai: に対して là 'hướng tới các kỹ sư', sai vai trò ngữ pháp."]
      },
      {
        q: "市民ボランティア（　　）清掃活動が毎月行われている。",
        options: ["による", "によった", "によって", "によりな"],
        answer: 0,
        explain: "Khi 〜によって bổ nghĩa cho danh từ 清掃活動 (hoạt động dọn vệ sinh do tình nguyện viên thực hiện) thì đổi thành 〜による＋N.",
        why: ["Đúng: N1 + による + N2 = 'hoạt động dọn vệ sinh do các tình nguyện viên thực hiện'.", "Sai: không dùng dạng quá khứ によった để bổ nghĩa chỉ chủ thể thực hiện.", "Sai: によって bổ nghĩa cho động từ, không đứng trực tiếp trước danh từ.", "Sai: によりな không tồn tại trong ngữ pháp tiếng Nhật."]
      }
    ]
  },
  {
    id: "g6-3-2",
    week: 6, day: 3, dayTitle: "Chủ thể & phạm vi",
    pattern: "〜をはじめ",
    meaning: "trước hết phải kể đến…, tiêu biểu là… (rồi đến các ví dụ khác)",
    form: "N + をはじめ（として） ／ N1 + をはじめとする + N2",
    note: "Đưa ra một đại diện nổi bật, tiêu biểu nhất (N), sau đó mở rộng ra cả tập hợp cùng loại ở phía sau (thường đi kèm các từ chỉ số nhiều như 多くの〜、さまざまな〜、いくつも). Không dùng được nếu chỉ có duy nhất một sự vật mà không có các thành phần khác cùng nhóm đi kèm.",
    examples: [
      { jp: "京都には、金閣寺をはじめ、歴史のあるお寺がたくさんある。", vi: "Ở Kyoto có rất nhiều ngôi chùa lịch sử, tiêu biểu phải kể đến chùa Kinkakuji." },
      { jp: "結婚式には、校長先生をはじめとして、多くの先生方が出席してくださった。", vi: "Tại lễ cưới, rất nhiều thầy cô đã đến tham dự, trước hết phải kể đến thầy hiệu trưởng." },
      { jp: "この祭りには、アジアをはじめとする世界各国から観光客が集まる。", vi: "Lễ hội này thu hút du khách từ các nước trên thế giới, tiêu biểu là khu vực châu Á." }
    ],
    quiz: [
      {
        q: "日本には、富士山（　　）、美しい山がいくつもある。",
        options: ["について", "をはじめ", "をかわりに", "によって"],
        answer: 1,
        explain: "Nêu núi Phú Sĩ làm ví dụ tiêu biểu nhất cho nhóm 'nhiều ngọn núi đẹp ở Nhật' → 富士山をはじめ.",
        why: ["Sai: について là 'về núi Phú Sĩ', không nối với vế liệt kê 'có nhiều ngọn núi đẹp'.", "Đúng: N + をはじめ đưa ra đại diện tiêu biểu mở đầu cho một tập hợp cùng loại.", "Sai: かわりに nối với danh từ bằng の (のかわりに), không dùng をかわりに và cũng sai nghĩa.", "Sai: によって chỉ nguyên nhân/phương tiện/chủ thể, không dùng để nêu ví dụ đại diện."]
      },
      {
        q: "サッカー（　　）スポーツは、チームワークがとても大切だ。",
        options: ["をはじめの", "をはじめな", "をはじめした", "をはじめとする"],
        answer: 3,
        explain: "Khi bổ nghĩa trực tiếp cho danh từ chỉ nhóm lớn phía sau (スポーツ), dùng dạng N1 + をはじめとする + N2.",
        why: ["Sai: không nối をはじめ trực tiếp với の.", "Sai: をはじめ không phải tính từ đuôi な nên không thêm な.", "Sai: thiếu trợ từ と và dùng した là sai cấu trúc (phải là をはじめとする).", "Đúng: N1 + をはじめとする + N2 = 'các môn thể thao tiêu biểu là bóng đá'."]
      }
    ]
  },
  {
    id: "g6-3-3",
    week: 6, day: 3, dayTitle: "Chủ thể & phạm vi",
    pattern: "〜を中心に",
    meaning: "lấy… làm trung tâm, xoay quanh…, chủ yếu là…",
    form: "N + を中心に（して／として） ／ N1 + を中心とした（／とする） + N2",
    note: "Diễn tả N là hạt nhân chính (về địa điểm, nhân vật, chủ đề hoặc nhóm đối tượng chủ lực) mà hoạt động hay hiện tượng xoay quanh đó. Khác với 〜をはじめ (nêu 1 ví dụ tiêu biểu để liệt kê thêm nhiều thành phần cùng nhóm), 〜を中心に nhấn mạnh N chiếm phần cốt lõi, trọng tâm nhất.",
    examples: [
      { jp: "この映画は、10代から20代の若者を中心に人気を集めている。", vi: "Bộ phim này đang thu hút sự yêu thích chủ yếu ở giới trẻ từ độ tuổi 10 đến 20." },
      { jp: "駅を中心に、新しい商業施設が次々と建てられている。", vi: "Lấy nhà ga làm trung tâm, các khu thương mại mới đang lần lượt được xây dựng." },
      { jp: "午後の会議では、来年度の計画を中心に話し合いたいと思います。", vi: "Trong cuộc họp chiều nay, tôi muốn thảo luận xoay quanh trọng tâm là kế hoạch năm tới." }
    ],
    quiz: [
      {
        q: "明日は東京地方（　　）強い雨が降るでしょう。",
        options: ["を中心に", "をはじめ", "にとって", "のかわりに"],
        answer: 0,
        explain: "Dự báo thời tiết: mưa lớn tập trung chủ yếu ở khu vực Tokyo (và vùng lân cận) → 東京地方を中心に.",
        why: ["Đúng: N + を中心に chỉ khu vực trọng tâm nơi hiện tượng tập trung mạnh nhất.", "Sai: をはじめ đòi hỏi phía sau có từ chỉ nhiều khu vực khác cùng nhóm (như 各地で), không đi lẻ với 強い雨が降る.", "Sai: にとって là lập trường đánh giá, không đi với hiện tượng thời tiết 雨が降る.", "Sai: のかわりに là 'thay cho khu vực Tokyo', sai ngữ cảnh dự báo thời tiết."]
      },
      {
        q: "キャプテン（　　）中心に、チーム全員が一つにまとまった。",
        options: ["が", "に", "を", "で"],
        answer: 2,
        explain: "Mẫu cố định N + を中心に(して) = 'lấy đội trưởng làm trung tâm, cả đội đoàn kết thành một khối'.",
        why: ["Sai: が中心に thiếu động từ như なる (キャプテンが中心になって), không đứng độc lập như mẫu を中心に.", "Sai: không dùng に trước 中心に.", "Đúng: N + を中心に (rút gọn từ Nを中心にして) nên bắt buộc dùng trợ từ を.", "Sai: trợ từ で không kết hợp với 中心に."]
      }
    ]
  },

  // ===== TUẦN 6 – NGÀY 4 =====
  {
    id: "g6-4-1",
    week: 6, day: 4, dayTitle: "Sai khiến & kính ngữ",
    pattern: "〜させてもらう／〜させていただく",
    meaning: "xin phép được làm… (được cho phép làm và thấy biết ơn)",
    form: "V thể sai khiến chia sang て (V(さ)せて) + もらう／いただく",
    note: "Kết hợp thể sai khiến với もらう／いただく (khiêm nhường ngữ của もらう) để xin phép lịch sự hoặc thông báo nhã nhặn hành động do CHÍNH người nói thực hiện (例: 説明させていただきます). Tránh lỗi thừa さ ('さ入れ言葉') với động từ nhóm 1 và する: 休む → 休ませてもらう (×休まさせてもらう), する → させてもらう (×ささせてもらう).",
    examples: [
      { jp: "今日は少し熱があるので、早めに帰らせていただきます。", vi: "Hôm nay tôi hơi sốt nên xin phép được về sớm ạ." },
      { jp: "とてもいい勉強になりました。次回もぜひ参加させてください。", vi: "Thật sự rất bổ ích. Lần tới nhất định xin hãy cho phép tôi được tham gia." },
      { jp: "まず私から、今回の企画について説明させていただきます。", vi: "Trước tiên, từ phía tôi xin phép được trình bày về dự án lần này." }
    ],
    quiz: [
      {
        q: "体調が悪いので、午後の授業を（　　）いただけませんか。",
        options: ["休まれて", "休んで", "休ませて", "休まさせて"],
        answer: 2,
        explain: "Người nói bị mệt nên xin phép thầy cho MÌNH được nghỉ học → sai khiến + いただけませんか: 休ませていただけませんか.",
        why: ["Sai: 休まれる là bị động/tôn kính ngữ, không ghép với いただけませんか.", "Sai: 休んでいただけませんか có nghĩa là 'nhờ thầy nghỉ hộ tôi', sai chủ thể hành động.", "Đúng: 休む (nhóm 1) chia sai khiến là 休ませて + いただけませんか = 'xin phép cho tôi được nghỉ'.", "Sai: lỗi thừa さ (さ入れ言葉); 休む là nhóm 1 nên chia 休ませる chứ không phải 休まさせる."]
      },
      {
        q: "来週の発表会では、私たちのグループから先に（　　）もらった。",
        options: ["発表させて", "発表ささせて", "発表されて", "発表しさせて"],
        answer: 0,
        explain: "Động từ nhóm 3 発表する chia sang thể sai khiến là 発表させる → 発表させてもらった (được cho phép thuyết trình trước).",
        why: ["Đúng: する → させて + もらった = 'nhóm chúng tôi đã được cho phép thuyết trình trước'.", "Sai: する đổi thành させる, không nói ささせる (lỗi thừa さ).", "Sai: 発表されて là thể bị động, không đi với もらった.", "Sai: không chia しさせる cho động từ する."]
      }
    ]
  },
  {
    id: "g6-4-2",
    week: 6, day: 4, dayTitle: "Sai khiến & kính ngữ",
    pattern: "〜させられる（sai khiến bị động）",
    meaning: "bị bắt phải làm…, bất đắc dĩ phải làm…",
    form: "V1(cột あ + せられる ／ rút gọn: cột あ + される, trừ đuôi す) ／ V2(bỏ る + させられる) ／ する→させられる、くる→こさせられる",
    note: "Diễn tả việc chủ ngữ bị ép buộc làm điều mình không muốn (毎日残業させられる), hoặc tự nhiên nảy sinh cảm xúc/suy nghĩ trước một tác động (考えさせられる = khiến tôi phải suy ngẫm). Động từ nhóm 1 (trừ đuôi す như 話させられる) thường rút gọn 〜せられる thành 〜される: 書かせられる → 書かされる, 待たせられる → 待たされる. Động từ nhóm 2 KHÔNG rút gọn kiểu này (×食べされる → ○食べさせられる).",
    examples: [
      { jp: "子どものころ、嫌いな野菜を毎日食べさせられた。", vi: "Hồi nhỏ ngày nào tôi cũng bị bắt ăn rau mà mình ghét." },
      { jp: "電車が遅れて、寒いホームで1時間も待たされた。", vi: "Tàu đến muộn khiến tôi bị bắt phải đợi suốt 1 tiếng trên sân ga lạnh giá." },
      { jp: "この映画を見て、家族の大切さについて深く考えさせられた。", vi: "Xem bộ phim này khiến tôi phải suy ngẫm sâu sắc về tầm quan trọng của gia đình." }
    ],
    quiz: [
      {
        q: "先輩に誘われて断れず、夜遅くまでお酒を（　　）。",
        options: ["飲みさせられた", "飲まれさせた", "飲ませてもらった", "飲まされた"],
        answer: 3,
        explain: "Không từ chối được đàn anh nên bị ép uống rượu → sai khiến bị động của 飲む là 飲ませられた, rút gọn thành 飲まされた.",
        why: ["Sai: 飲む là động từ nhóm 1 nên chuyển sang cột あ (飲ま-), không dùng 飲みさせられた.", "Sai: trật tự đúng của sai khiến bị động là sai khiến trước rồi mới bị động (飲ませられる), không có 飲まれさせる.", "Sai: 飲ませてもらった là 'xin phép được uống và thấy biết ơn', trái hẳn với 断れず (không từ chối được).", "Đúng: 飲まされた là dạng rút gọn tự nhiên của 飲ませられた (bị bắt uống)."]
      },
      {
        q: "ミスをした罰として、みんなの前で反省文を（　　）。",
        options: ["読まさせてくれた", "読まされた", "読まれた", "読ませてあげた"],
        answer: 1,
        explain: "Như hình phạt vì mắc lỗi, bị bắt đọc bản kiểm điểm trước mặt mọi người → 読まされた (rút gọn của 読ませられた).",
        why: ["Sai: vừa chia sai 読まさせて vừa dùng くれた (mang ơn), mâu thuẫn với 罰として (như hình phạt).", "Đúng: 読む → 読ませられた → 読まされた = 'bị bắt phải đọc'.", "Sai: 読まれた là bị động đơn thuần ('bị ai đó đọc'), không diễn tả việc mình bị ép phải tự đọc.", "Sai: 読ませてあげた là 'cho phép người khác đọc', ngược hoàn toàn vai trò."]
      }
    ]
  },
  {
    id: "g6-4-3",
    week: 6, day: 4, dayTitle: "Sai khiến & kính ngữ",
    pattern: "〜(ら)れる／お〜になる（tôn kính ngữ）",
    meaning: "ngài/thầy/quý khách làm… (nâng cao hành động của người trên)",
    form: "V thể bị động 〜(ら)れる ／ お + Vます(bỏ ます) + になる（hoặc ご + Nする + になる）",
    note: "Dùng để bày tỏ sự kính trọng đối với hành động của bề trên, thầy cô, khách hàng (tuyệt đối không dùng cho bản thân). お〜になる trang trọng hơn 〜(ら)れる. Không dùng お〜になる cho động từ có gốc ます chỉ 1 âm tiết (見る、いる、寝る、来る) hoặc động từ đã có tôn kính ngữ đặc biệt (行く/来る/いる→いらっしゃる, 食べる/飲む→召し上がる, 言う→おっしゃる, 見る→ご覧になる, する→なさる).",
    examples: [
      { jp: "社長は毎朝6時に起きて、新聞を読まれるそうです。", vi: "Nghe nói giám đốc sáng nào cũng dậy lúc 6 giờ và đọc báo." },
      { jp: "先生はもうお帰りになりましたか。", vi: "Thầy giáo đã về rồi ạ?" },
      { jp: "お客様、どちらの席にお座りになりますか。", vi: "Thưa quý khách, quý khách muốn ngồi ở chỗ nào ạ?" }
    ],
    quiz: [
      {
        q: "山本先生は来月、新しい本を出版（　　）そうです。",
        options: ["いたす", "される", "おしになる", "させていただく"],
        answer: 1,
        explain: "Nâng cao hành động của thầy Yamamoto: 出版する → tôn kính ngữ dạng 〜(ら)れる là 出版される.",
        why: ["Sai: いたす là khiêm nhường ngữ của する (dùng cho hành động của mình), không dùng cho thầy giáo.", "Đúng: する chia sang tôn kính ngữ dạng 〜(ら)れる là される (出版される).", "Sai: động từ する không chia thành おしになる (phải dùng 出版なさる hoặc ご出版になる).", "Sai: させていただく là khiêm nhường ngữ xin phép làm việc của bản thân, không dùng cho thầy."]
      },
      {
        q: "お客様、こちらのパンフレットはもう（　　）か。",
        options: ["お見になりました", "拝見しました", "ご覧になりました", "見せていただきました"],
        answer: 2,
        explain: "Hỏi khách hàng xem đã xem tờ rơi chưa: 見る có gốc ます 1 âm tiết nên không nói お見になる mà dùng tôn kính ngữ đặc biệt ご覧になる.",
        why: ["Sai: 見る có gốc ます chỉ 1 âm tiết (見) và có từ đặc biệt nên không dùng お見になる.", "Sai: 拝見する là khiêm nhường ngữ ('tôi xin phép xem'), dùng cho khách hàng là sai.", "Đúng: ご覧になる là tôn kính ngữ đặc biệt chuẩn xác của 見る dành cho khách hàng.", "Sai: 見せていただく là khiêm nhường ngữ ('tôi được cho xem'), sai chủ thể là お客様."]
      }
    ]
  },

  // ===== TUẦN 6 – NGÀY 5 =====
  {
    id: "g6-5-1",
    week: 6, day: 5, dayTitle: "Thói quen & quy định",
    pattern: "〜ようにしている",
    meaning: "luôn cố gắng duy trì thói quen…",
    form: "V thể từ điển／Vない + ようにしている",
    note: "Diễn tả nỗ lực có ý thức và duy trì đều đặn hằng ngày để rèn thói quen tốt (hoặc tránh thói quen xấu với 〜ないようにしている). Khác với 〜ようにする (quyết tâm tại một thời điểm hoặc lời nhắc nhở 'hãy cố gắng…') và 〜ことにしている (quy tắc cá nhân đã quyết định dứt khoát). Chỉ đi với động từ có ý chí.",
    examples: [
      { jp: "健康のために、なるべくエレベーターを使わず階段で上るようにしている。", vi: "Vì sức khỏe, tôi luôn cố gắng hạn chế dùng thang máy mà leo bằng cầu thang bộ." },
      { jp: "夜10時以降は、甘いものを食べないようにしています。", vi: "Sau 10 giờ tối tôi luôn cố gắng không ăn đồ ngọt." },
      { jp: "新しく覚えた単語は、その日のうちに文を作って使うようにしている。", vi: "Từ vựng mới học được, tôi luôn cố gắng đặt câu và dùng ngay trong ngày hôm đó." }
    ],
    quiz: [
      {
        q: "目を悪くしないために、暗い部屋では本を（　　）ようにしている。",
        options: ["読まない", "読んだ", "読んで", "読み"],
        answer: 0,
        explain: "Duy trì thói quen tránh làm gì: Vない + ようにしている → 読まないようにしている.",
        why: ["Đúng: Vない + ようにしている = 'luôn cố gắng không đọc sách trong phòng tối'.", "Sai: 読んだようにしている mang nghĩa 'giả vờ như đã đọc', sai hoàn toàn ngữ cảnh.", "Sai: thể て không đứng trước ようにしている.", "Sai: gốc ます không nối trực tiếp với ようにしている."]
      },
      {
        q: "最近野菜が足りないので、毎食サラダを（　　）。",
        options: ["食べるようになっている", "食べることに決まった", "食べるはずだ", "食べるようにしている"],
        answer: 3,
        explain: "Nỗ lực chủ động tạo thói quen ăn salad mỗi bữa → 食べるようにしている.",
        why: ["Sai: ようになっている chỉ sự biến đổi trạng thái/khả năng khách quan, không diễn tả nỗ lực chủ động mỗi bữa.", "Sai: ことに決まった dùng cho quy định/lịch trình do tập thể ấn định, không tự nhiên cho thói quen ăn rau cá nhân.", "Sai: はずだ là suy luận 'chắc chắn là…', không dùng cho hành động có ý chí của bản thân.", "Đúng: Vる + ようにしている diễn tả việc bản thân luôn ý thức duy trì thói quen."]
      }
    ]
  },
  {
    id: "g6-5-2",
    week: 6, day: 5, dayTitle: "Thói quen & quy định",
    pattern: "〜ことになっている",
    meaning: "theo quy định là…, theo lịch trình đã thống nhất là…",
    form: "V thể từ điển／Vない + ことになっている",
    note: "Diễn tả nội quy, luật lệ, tập quán xã hội hoặc kế hoạch/thỏa thuận đã được ấn định sẵn một cách khách quan (không phụ thuộc ý muốn nhất thời của người nói). Khác với 〜ことにしている (nguyên tắc chủ quan do tự cá nhân đặt ra: 私は毎朝走ることにしている). Cũng dùng để thông báo lịch trình đã được sắp xếp của bản thân ('tôi có lịch sẽ…').",
    examples: [
      { jp: "この寮では、夜11時までに門を閉めることになっている。", vi: "Ở ký túc xá này, theo quy định phải đóng cổng trước 11 giờ đêm." },
      { jp: "日本の多くの学校では、教室に入る前に靴を履き替えることになっています。", vi: "Ở nhiều trường học tại Nhật, theo quy định phải thay giày trước khi vào lớp." },
      { jp: "来月、大阪の支店へ転勤することになっている。", vi: "Theo lịch đã định, tháng sau tôi sẽ chuyển công tác đến chi nhánh Osaka." }
    ],
    quiz: [
      {
        q: "この美術館の中では、写真を（　　）ことになっている。",
        options: ["撮らないようにした", "撮るまい", "撮ってはいけない", "撮ろうとする"],
        answer: 2,
        explain: "Nêu nội quy khách quan trong bảo tàng mỹ thuật: 'theo quy định là không được chụp ảnh' → 撮ってはいけないことになっている.",
        why: ["Sai: ようにした không ghép trước ことになっている.", "Sai: thể ý chí phủ định 撮るまい không đứng trước ことになっている.", "Đúng: 撮ってはいけない＋ことになっている (hoặc 撮らないことになっている) nêu quy định cấm của bảo tàng.", "Sai: 撮ろうとすることになっている vô nghĩa ('theo quy định là cố chụp ảnh')."]
      },
      {
        q: "会社の規則で、出張の後は3日以内に報告書を出す（　　）。",
        options: ["ことにしている", "ことになっている", "ようにしている", "ところだった"],
        answer: 1,
        explain: "Có cụm 会社の規則で (theo nội quy công ty) → quy định khách quan của tổ chức, bắt buộc dùng ことになっている.",
        why: ["Sai: ことにしている là thói quen/nguyên tắc tự cá nhân đặt ra, không khớp với 会社の規則で.", "Đúng: ことになっている diễn tả quy tắc, luật lệ đã được tổ chức ấn định.", "Sai: ようにしている là sự cố gắng cá nhân, không diễn tả quy định bắt buộc của công ty.", "Sai: ところだった là 'suýt nữa thì…', sai cả thời lẫn nghĩa."]
      }
    ]
  },
  {
    id: "g6-5-3",
    week: 6, day: 5, dayTitle: "Thói quen & quy định",
    pattern: "〜ずに",
    meaning: "mà không… (làm V2 trong trạng thái không làm V1)",
    form: "Vない(bỏ ない) + ずに （riêng する → せずに）",
    note: "Tương đương với 〜ないで khi diễn tả việc thực hiện hành động vế sau mà không làm hành động vế trước (朝ご飯を食べずに出かける), hoặc chọn phương án B thay vì A (バスに乗らずに歩く), nhưng 〜ずに trang trọng và giàu tính văn viết hơn. Đặc biệt chú ý ngoại lệ duy nhất: する chia thành せずに (×しずに). Không dùng 〜ずに cho câu yêu cầu 〜ないでください (×行かずにください).",
    examples: [
      { jp: "今朝は寝坊して、朝ご飯を食べずに家を飛び出した。", vi: "Sáng nay ngủ quên nên tôi lao ra khỏi nhà mà không ăn sáng." },
      { jp: "辞書を使わずに、この日本語の新聞記事が読めますか。", vi: "Bạn có thể đọc bài báo tiếng Nhật này mà không dùng từ điển không?" },
      { jp: "予約をせずに行ったら、満席で入れなかった。", vi: "Đi mà không đặt chỗ trước nên quán kín bàn, không vào được." }
    ],
    quiz: [
      {
        q: "テストの前日はほとんど（　　）勉強した。",
        options: ["寝ないでで", "寝ないずに", "寝るずに", "寝ずに"],
        answer: 3,
        explain: "Động từ 寝る → thể ない là 寝ない → bỏ ない thêm ずに: 寝ずに勉強した (học mà hầu như không ngủ).",
        why: ["Sai: thừa trợ từ で (chỉ nói 寝ないで, không có 寝ないでで).", "Sai: phải bỏ ない rồi mới thêm ずに, không nói 寝ないずに.", "Sai: ずに không ghép sau thể từ điển 寝る.", "Đúng: 寝ない bỏ ない + ずに → 寝ずに."]
      },
      {
        q: "誰にも相談（　　）、一人で会社を辞めることを決めてしまった。",
        options: ["せずに", "しずに", "さずに", "するずに"],
        answer: 0,
        explain: "Ngoại lệ của 〜ずに: động từ する (相談する) phải chia thành せずに (相談せずに), không nói しずに.",
        why: ["Đúng: する chia bất quy tắc với ずに thành せずに → 相談せずに (mà không bàn bạc với ai).", "Sai: lỗi chia phổ biến — する không chia thành しずに.", "Sai: さずに là dạng của động từ nhóm 1 đuôi す (như 話さずに), không phải của する.", "Sai: không ghép thể từ điển する trực tiếp với ずに."]
      }
    ]
  }
);

