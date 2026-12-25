window.SOUMATOME_N3 = window.SOUMATOME_N3 || { grammar: [], vocab: [], vocabQuiz: [] };
window.SOUMATOME_N3.grammar.push(
  // ===================== TUẦN 1: Văn nói & rút gọn =====================
  {
    id: "g1-1-1",
    week: 1, day: 1, dayTitle: "Rút gọn trong văn nói (1)",
    pattern: "〜ちゃう／〜じゃう",
    meaning: "lỡ… mất / … xong hết (dạng nói của 〜てしまう)",
    form: "Vて → Vちゃう ／ Vで → Vじゃう（quá khứ: 〜ちゃった／〜じゃった）",
    note: "Là dạng rút gọn của 〜てしまう／〜でしまう, dùng trong hội thoại thân mật. Có hai sắc thái: làm xong trọn vẹn một việc, hoặc tiếc nuối vì lỡ xảy ra điều không mong muốn. Động từ có thể て kết thúc bằng 〜で (読んで, 飲んで, 死んで) thì đổi thành 〜じゃう. Không dùng trong văn viết trang trọng.",
    examples: [
      { jp: "宿題、もう全部やっちゃった。", vi: "Bài tập mình làm xong hết rồi." },
      { jp: "ケーキ、一人で全部食べちゃったの？", vi: "Cậu ăn hết cái bánh một mình rồi à?" },
      { jp: "昨日の夜、お酒を飲みすぎて、電車で寝ちゃった。", vi: "Tối qua uống quá chén nên lỡ ngủ quên trên tàu." }
    ],
    quiz: [
      {
        q: "財布を電車に（　　）。",
        options: ["忘れちゃった", "忘れじゃった", "忘れてちゃった", "忘れといた"],
        answer: 0,
        explain: "Câu nghĩa: “Lỡ để quên ví trên tàu mất rồi.” 忘れる có thể て là 忘れて → rút gọn thành 忘れちゃった, mang sắc thái tiếc nuối.",
        why: ["Đúng: 忘れて → 忘れちゃった (〜てしまった), diễn tả việc lỡ xảy ra.", "Sai: 〜じゃう chỉ dùng khi thể て kết thúc bằng 〜で (読んで, 飲んで); 忘れて kết thúc bằng て.", "Sai: thừa て; ちゃう đã thay cho cả phần 〜てしまう.", "Sai: 忘れといた = cố ý để quên sẵn (〜ておいた), không hợp với việc vô tình đánh rơi."]
      },
      {
        q: "この本、面白くて一晩で全部（　　）よ。",
        options: ["読んちゃった", "読みちゃった", "読んじゃった", "読んどいた"],
        answer: 2,
        explain: "読む có thể て là 読んで nên 〜でしまった → 〜じゃった. Câu nghĩa: “Cuốn sách này hay quá nên mình đọc hết trong một đêm.”",
        why: ["Sai: thể て của 読む là 読んで, nên phải dùng じゃう chứ không phải ちゃう.", "Sai: ちゃう không nối với thể ます (読み).", "Đúng: 読んで → 読んじゃった, nhấn mạnh đọc xong hết.", "Sai: 読んどいた = đọc sẵn để chuẩn bị, không hợp với lý do “vì hay quá”."]
      }
    ]
  },
  {
    id: "g1-1-2",
    week: 1, day: 1, dayTitle: "Rút gọn trong văn nói (1)",
    pattern: "〜とく",
    meaning: "làm sẵn, làm trước / cứ để nguyên (dạng nói của 〜ておく)",
    form: "Vて → Vとく ／ Vで → Vどく（〜といた, 〜といて, 〜とこう）",
    note: "Rút gọn của 〜ておく: làm trước để chuẩn bị cho việc sau, hoặc giữ nguyên một trạng thái. 〜でおく → 〜どく (読んどく, 飲んどく). Khác 〜ちゃう (hoàn thành/tiếc nuối): 〜とく nhấn mạnh mục đích chuẩn bị. Đừng nhầm 〜とく (ておく) với 〜てく (ていく).",
    examples: [
      { jp: "明日の会議の資料、コピーしとくね。", vi: "Tài liệu họp ngày mai để mình photo sẵn nhé." },
      { jp: "寒いから、窓は閉めといて。", vi: "Lạnh nên cứ đóng cửa sổ lại nhé." },
      { jp: "旅行の前に、地図を読んどいたほうがいいよ。", vi: "Trước chuyến đi nên xem bản đồ trước thì hơn." }
    ],
    quiz: [
      {
        q: "パーティーの飲み物は私が（　　）から、心配しないで。",
        options: ["買っちゃう", "買っとく", "買いとく", "買ってる"],
        answer: 1,
        explain: "Người nói hứa sẽ mua sẵn đồ uống để chuẩn bị cho bữa tiệc → 買っておく → 買っとく.",
        why: ["Sai: 〜ちゃう nhấn mạnh làm xong/lỡ làm, không mang ý chuẩn bị trước.", "Đúng: 買っておく → 買っとく = mua sẵn.", "Sai: とく nối với thể て (買って), không nối với thể ます.", "Sai: 買ってる = đang mua / thường mua, không hợp với lời hứa “tôi sẽ lo”."]
      },
      {
        q: "テストの前に、この単語を（　　）ほうがいいよ。",
        options: ["覚えちゃった", "覚えてった", "覚えじゃった", "覚えといた"],
        answer: 3,
        explain: "Khuyên làm trước để chuẩn bị cho bài kiểm tra: 〜ておいたほうがいい → 〜といたほうがいい.",
        why: ["Sai: 〜ちゃった mang sắc thái hoàn tất/tiếc nuối, không thể hiện ý chuẩn bị trước.", "Sai: 覚えてった = 覚えていった (nhớ rồi mang đi), không hợp nghĩa.", "Sai: 覚える có thể て là 覚えて nên không dùng じゃう.", "Đúng: 覚えておいた → 覚えといた + ほうがいい = nên học thuộc trước."]
      }
    ]
  },
  {
    id: "g1-1-3",
    week: 1, day: 1, dayTitle: "Rút gọn trong văn nói (1)",
    pattern: "〜てる／〜てく",
    meaning: "đang… / đã… rồi (〜ている) ; … đi, … dần (〜ていく)",
    form: "Vて → Vてる（〜ている）／ Vて → Vてく（〜ていく; quá khứ 〜てった）; Vで → Vでる／Vでく",
    note: "Trong văn nói thường lược âm い: 〜ている → 〜てる, 〜ていく → 〜てく. 〜てる chỉ hành động đang diễn ra hoặc trạng thái kết quả (結婚してる). 〜てく chỉ mang/đi ra xa hoặc sự thay đổi tiếp diễn. Chú ý 〜てく (ていく) khác 〜とく (ておく).",
    examples: [
      { jp: "今、何してるの？――テレビ見てる。", vi: "Giờ đang làm gì đấy? — Đang xem TV." },
      { jp: "駅まで送ってくよ。", vi: "Mình đưa cậu ra ga nhé." },
      { jp: "傘、持ってったほうがいいよ。雨が降りそうだから。", vi: "Nên mang ô theo đi. Trời có vẻ sắp mưa." }
    ],
    quiz: [
      {
        q: "田中さんなら、もう結婚（　　）よ。",
        options: ["してる", "しとく", "してく", "しちゃう"],
        answer: 0,
        explain: "Câu nói về trạng thái hiện tại “anh Tanaka đã kết hôn rồi” → 結婚している → 結婚してる.",
        why: ["Đúng: 〜てる (ている) diễn tả trạng thái kết quả: đã kết hôn.", "Sai: しとく = làm sẵn để chuẩn bị, không dùng cho việc kết hôn.", "Sai: してく = ていく (đi/thay đổi dần), không diễn tả trạng thái.", "Sai: しちゃう chỉ hành động (lỡ) làm trong tương lai, không nói được trạng thái hiện tại."]
      },
      {
        q: "出かけるとき、傘を（　　）ね。雨が降るって。",
        options: ["持ってちゃって", "持ってって", "持っちゃって", "持っでって"],
        answer: 1,
        explain: "Dặn mang ô theo khi ra ngoài → 持っていって → 持ってって.",
        why: ["Sai: thừa て, không có dạng kết hợp 持ってちゃう như vậy.", "Đúng: 持っていって rút gọn thành 持ってって = mang đi theo.", "Sai: 持っちゃって = lỡ cầm mất, không hợp với lời dặn.", "Sai: 持つ có thể て là 持って, không phải 〜で."]
      }
    ]
  },
  {
    id: "g1-2-1",
    week: 1, day: 2, dayTitle: "Rút gọn trong văn nói (2)",
    pattern: "〜なきゃ／〜なくちゃ",
    meaning: "phải… (dạng nói của 〜なければならない／〜なくてはいけない)",
    form: "Vない → Vなきゃ／Vなくちゃ; Aい → Aくなきゃ; Aな／N → 〜じゃなきゃ",
    note: "〜なければ → 〜なきゃ, 〜なくては → 〜なくちゃ. Trong hội thoại thường lược luôn phần ならない／いけない phía sau. Dùng khi nói về nghĩa vụ của bản thân hoặc nhắc nhở thân mật. Không dùng với cấp trên trong tình huống trang trọng. Đừng nhầm với 〜ちゃ (=ては) mang nghĩa cấm đoán.",
    examples: [
      { jp: "もう11時だ。帰らなきゃ。", vi: "11 giờ rồi. Phải về thôi." },
      { jp: "明日までにレポートを出さなくちゃいけない。", vi: "Phải nộp báo cáo trước ngày mai." },
      { jp: "薬は毎日飲まなきゃだめだよ。", vi: "Thuốc thì phải uống mỗi ngày đấy." }
    ],
    quiz: [
      {
        q: "明日は朝6時の電車だから、早く（　　）。",
        options: ["寝なきゃ", "寝なくて", "寝ないちゃ", "寝ちゃ"],
        answer: 0,
        explain: "Mai đi tàu 6 giờ sáng nên “phải ngủ sớm” → 寝なければ → 寝なきゃ.",
        why: ["Đúng: 寝なきゃ (ならない) = phải ngủ.", "Sai: 寝なくて = vì không ngủ / không ngủ và…, không biểu thị nghĩa vụ.", "Sai: không có dạng ないちゃ; dạng đúng là なくちゃ.", "Sai: 寝ちゃ (=寝ては) thường đi với だめ, mang nghĩa cấm “không được ngủ”, ngược ý."]
      },
      {
        q: "テスト、来週なんだ。そろそろ勉強（　　）。",
        options: ["しちゃう", "しなくちゃ", "しとかない", "しなくても"],
        answer: 1,
        explain: "Tuần sau thi nên “phải bắt đầu học thôi” → しなくては → しなくちゃ.",
        why: ["Sai: しちゃう = làm xong/lỡ làm, không thể hiện nghĩa vụ.", "Đúng: しなくちゃ (いけない) = phải học.", "Sai: しとかない = không làm sẵn, trái với ý của câu.", "Sai: しなくても cần vế sau (いい) và mang nghĩa “không cần”, trái ngữ cảnh."]
      }
    ]
  },
  {
    id: "g1-2-2",
    week: 1, day: 2, dayTitle: "Rút gọn trong văn nói (2)",
    pattern: "〜って（trích dẫn／nghe nói）",
    meaning: "(ai đó) nói là… / nghe nói… (dạng nói của 〜と／〜という／〜そうだ)",
    form: "Thể thường ＋ って（N／Aな: 〜だって; hay dùng 〜んだって）",
    note: "って thay cho と khi trích dẫn (〜って言った), hoặc đặt cuối câu để truyền đạt tin nghe được (= 〜そうだ). 〜んだって rất hay dùng. Danh từ ở cuối câu dùng N＋だって. Đừng nhầm với って nêu chủ đề (mẫu tiếp theo).",
    examples: [
      { jp: "田中さん、今日は来られないって。", vi: "Anh Tanaka nói hôm nay không đến được." },
      { jp: "明日は雨が降るんだって。", vi: "Nghe nói mai trời mưa đấy." },
      { jp: "母に「早く帰ってきなさい」って言われた。", vi: "Bị mẹ bảo “về sớm đi”." }
    ],
    quiz: [
      {
        q: "山田さん、来月アメリカに（　　）って。",
        options: ["行き", "行けば", "行く", "行くこと"],
        answer: 2,
        explain: "Truyền đạt lại thông tin: “Nghe nói tháng sau anh Yamada đi Mỹ.” って đứng sau thể thường.",
        why: ["Sai: thể ます bỏ ます (行き) không nối với って.", "Sai: 行けば là thể điều kiện, không phải nội dung được truyền đạt.", "Đúng: thể thường 行く ＋ って = nghe nói sẽ đi.", "Sai: 行くことって biến thành chủ đề, câu bị dang dở."]
      },
      {
        q: "天気予報によると、明日は雪（　　）。",
        options: ["だって", "って言う", "っぽい", "じゃん"],
        answer: 0,
        explain: "によると (theo…) đi với cách nói truyền đạt; danh từ cuối câu dùng N＋だって = nghe nói là tuyết.",
        why: ["Đúng: 雪だって = nghe nói (trời sẽ có) tuyết.", "Sai: 雪って言う = gọi là “tuyết”, không phải truyền đạt tin.", "Sai: っぽい = giống như, không đi với によると để báo tin.", "Sai: じゃん dùng để khẳng định/nhắc lại với người nghe, không dùng để truyền tin nghe được."]
      }
    ]
  },
  {
    id: "g1-2-3",
    week: 1, day: 2, dayTitle: "Rút gọn trong văn nói (2)",
    pattern: "〜って（nêu chủ đề）",
    meaning: "… là… / cái gọi là… (dạng nói của 〜とは／〜というのは)",
    form: "N ＋ って; Vる／thể thường ＋ のって",
    note: "Dùng để nêu chủ đề cần định nghĩa, hỏi nghĩa hoặc đánh giá: 「〜って何？」「〜って本当？」. Tương đương 〜とは (văn viết) và 〜というのは. Khi chủ đề là một hành động, cần danh từ hóa: Vのって (早起きするのって大変).",
    examples: [
      { jp: "「積ん読」って何？", vi: "“Tsundoku” là gì vậy?" },
      { jp: "一人暮らしって、思ったより大変だね。", vi: "Sống một mình vất vả hơn mình nghĩ nhỉ." },
      { jp: "毎朝早く起きるのって、つらくない？", vi: "Sáng nào cũng dậy sớm không thấy mệt à?" }
    ],
    quiz: [
      {
        q: "「ドタキャン」（　　）何ですか。",
        options: ["っけ", "って", "だって", "っぽい"],
        answer: 1,
        explain: "Hỏi định nghĩa một từ: “‘Dotakyan’ là gì?” → N＋って (= とは／というのは).",
        why: ["Sai: っけ đứng cuối câu để hỏi lại điều đã quên, không nêu chủ đề.", "Đúng: って nêu chủ đề cần giải thích nghĩa.", "Sai: だって = nghe nói / ngay cả, không dùng để hỏi định nghĩa.", "Sai: っぽい = giống như, không đi với 何ですか."]
      },
      {
        q: "毎日満員電車に（　　）って、本当に疲れるよね。",
        options: ["乗る", "乗るの", "乗った", "乗り"],
        answer: 1,
        explain: "Chủ đề là một hành động “việc đi tàu chật mỗi ngày” → cần danh từ hóa bằng の: 乗るのって.",
        why: ["Sai: thiếu の; hành động làm chủ đề chuẩn phải danh từ hóa (乗るのって).", "Đúng: 乗るのって = việc đi tàu thì….", "Sai: 乗ったって = dù có đi (〜たって nhượng bộ), sai nghĩa.", "Sai: thể ます bỏ ます không nối với って."]
      }
    ]
  },
  {
    id: "g1-3-1",
    week: 1, day: 3, dayTitle: "Cuối câu văn nói",
    pattern: "〜じゃん",
    meaning: "… còn gì / … đấy chứ, đúng không (dạng nói của 〜じゃないか)",
    form: "Thể thường ＋ じゃん（N／Aな bỏ だ: 学生じゃん, 静かじゃん）",
    note: "Dùng để xác nhận, nhắc lại điều người nghe đã biết, hoặc bày tỏ ngạc nhiên/khen. Ngữ điệu đi xuống, không phải câu hỏi thật. Rất thân mật, không dùng với người trên. Dễ nhầm với 〜じゃない (phủ định) — 〜じゃん luôn mang nghĩa khẳng định.",
    examples: [
      { jp: "この服、いいじゃん！どこで買ったの？", vi: "Cái áo này đẹp đấy chứ! Mua ở đâu vậy?" },
      { jp: "だから言ったじゃん。傘持っていけって。", vi: "Đã bảo rồi còn gì. Mang ô theo đi mà." },
      { jp: "駅まで歩けばすぐじゃん。", vi: "Đi bộ ra ga là tới ngay còn gì." }
    ],
    quiz: [
      {
        q: "え、このカレー、すごくおいしい（　　）！誰が作ったの？",
        options: ["っけ", "もん", "じゃん", "なきゃ"],
        answer: 2,
        explain: "Người nói ngạc nhiên và khen món cà ri: “Ơ, cà ri này ngon quá còn gì!” → じゃん.",
        why: ["Sai: っけ dùng để hỏi lại điều đã quên.", "Sai: もん dùng để biện minh lý do, không hợp câu cảm thán ngạc nhiên.", "Đúng: じゃん thể hiện ngạc nhiên, khen ngợi.", "Sai: なきゃ = phải…, không nối sau tính từ để cảm thán."]
      },
      {
        q: "A：鍵がない！　B：さっき机の上に置いた（　　）。",
        options: ["じゃん", "ちゃう", "ほど", "なきゃ"],
        answer: 0,
        explain: "B nhắc lại điều A đã biết: “Lúc nãy cậu để trên bàn còn gì.” → 置いたじゃん.",
        why: ["Đúng: じゃん dùng để nhắc lại sự thật người nghe đã biết.", "Sai: ちゃう nối với thể て (置いちゃう), không nối với thể た.", "Sai: ほど chỉ mức độ, câu trở nên vô nghĩa.", "Sai: なきゃ nối với thể ない, không nối với thể た."]
      }
    ]
  },
  {
    id: "g1-3-2",
    week: 1, day: 3, dayTitle: "Cuối câu văn nói",
    pattern: "〜っけ",
    meaning: "… nhỉ? (hỏi lại điều đã quên / tự nhớ lại)",
    form: "Thể thường（hay dùng thể た）＋ っけ; N／Aな ＋ だっけ／だったっけ; 〜ましたっけ／でしたっけ",
    note: "Dùng khi người nói không nhớ chắc và hỏi lại để xác nhận, hoặc tự nói khi hồi tưởng chuyện cũ. Thường gắn với だ hoặc thể た: 何時だっけ, 言ったっけ. Không dùng để hỏi thông tin hoàn toàn mới. Có thể nói lịch sự: 〜でしたっけ.",
    examples: [
      { jp: "会議は何時からだっけ？", vi: "Cuộc họp bắt đầu lúc mấy giờ nhỉ?" },
      { jp: "あの人、名前何て言ったっけ。", vi: "Người đó tên là gì ấy nhỉ." },
      { jp: "子供のころ、よくこの川で泳いだっけ。", vi: "Hồi nhỏ mình hay bơi ở con sông này nhỉ." }
    ],
    quiz: [
      {
        q: "すみません、お名前、何と（　　）っけ。",
        options: ["おっしゃって", "おっしゃいました", "おっしゃろう", "おっしゃれば"],
        answer: 1,
        explain: "Lịch sự hỏi lại tên đã được nghe nhưng quên: 何とおっしゃいましたっけ.",
        why: ["Sai: thể て không nối với っけ.", "Đúng: 〜ましたっけ = hỏi lại lịch sự điều đã nghe nhưng quên.", "Sai: thể ý chí không dùng với っけ.", "Sai: thể điều kiện ば không nối với っけ."]
      },
      {
        q: "あれ、今日って何曜日（　　）？",
        options: ["だもん", "っぽい", "じゃん", "だっけ"],
        answer: 3,
        explain: "Người nói quên mất hôm nay thứ mấy và hỏi lại → 何曜日だっけ.",
        why: ["Sai: もん dùng để biện minh lý do, không dùng để hỏi.", "Sai: っぽい = giống như, không dùng trong câu hỏi thứ ngày.", "Sai: じゃん dùng để khẳng định/nhắc, không phải hỏi điều mình quên.", "Đúng: N＋だっけ = … nhỉ? (hỏi lại điều đã quên)."]
      }
    ]
  },
  {
    id: "g1-3-3",
    week: 1, day: 3, dayTitle: "Cuối câu văn nói",
    pattern: "〜もん／〜もの",
    meaning: "vì… mà (biện minh, giải thích lý do mang tính cá nhân)",
    form: "Thể thường ＋ もん／もの（N／Aな ＋ だもん; hay dùng 〜んだもん）; thường đi với だって〜",
    note: "Đặt cuối câu để đưa ra lý do mang tính chủ quan, biện hộ hoặc hờn dỗi; thường gặp ở trẻ em, phụ nữ hoặc trong quan hệ thân. Hay đi kèm だって ở đầu câu. Không dùng trong văn viết hay với cấp trên; khi đó dùng 〜からです／〜ので. Khác 〜もんか (phủ định mạnh: đời nào…).",
    examples: [
      { jp: "「どうして食べないの？」「だって、ピーマン嫌いなんだもん。」", vi: "“Sao không ăn?” “Tại con ghét ớt chuông mà.”" },
      { jp: "遅れてごめん。電車が止まっちゃったんだもの。", vi: "Xin lỗi đến muộn. Tại tàu bị dừng mà." },
      { jp: "行きたくない。まだ宿題終わってないもん。", vi: "Không muốn đi đâu. Bài tập còn chưa xong mà." }
    ],
    quiz: [
      {
        q: "「早く寝なさい」「だって、まだ眠くない（　　）。」",
        options: ["っけ", "もん", "ところ", "ばかり"],
        answer: 1,
        explain: "Đứa trẻ biện minh: “Tại con vẫn chưa buồn ngủ mà.” → だって〜もん.",
        why: ["Sai: っけ dùng để hỏi lại điều đã quên.", "Đúng: もん đưa ra lý do biện minh, hay đi với だって.", "Sai: 眠くないところ không có nghĩa trong câu này.", "Sai: ばかり (toàn là/chỉ) không dùng để nêu lý do sau tính từ phủ định."]
      },
      {
        q: "A：どうして泣いてるの？　B：だって、みんな私のこと笑う（　　）。",
        options: ["だもん", "んだもん", "もんか", "っけ"],
        answer: 1,
        explain: "B giải thích lý do khóc: “Tại mọi người cười mình mà.” Động từ nối 〜んだもん.",
        why: ["Sai: động từ không nối trực tiếp với だ (×笑うだもん).", "Đúng: 笑うんだもん = vì (mọi người) cười mà.", "Sai: もんか là phủ định mạnh “đời nào…”, trái nghĩa.", "Sai: っけ là hỏi lại, không dùng để giải thích lý do."]
      }
    ]
  },
  {
    id: "g1-4-1",
    week: 1, day: 4, dayTitle: "Giống như / có vẻ",
    pattern: "〜っぽい",
    meaning: "trông như…, hơi… / hay…, dễ… (khuynh hướng)",
    form: "N ＋ っぽい; Vます(bỏ ます) ＋ っぽい; Aい(bỏ い) ＋ っぽい; chia như Aい (っぽく, っぽくない)",
    note: "Diễn tả cảm giác “trông giống / có tính chất” (子供っぽい, 白っぽい) hoặc khuynh hướng dễ xảy ra (忘れっぽい, 怒りっぽい). Thường mang sắc thái tiêu cực hoặc đánh giá chủ quan. Khác 〜らしい (đúng chất): 子供っぽい = người lớn mà như trẻ con; 子供らしい = trẻ con đúng kiểu trẻ con.",
    examples: [
      { jp: "彼は30歳なのに、考え方が子供っぽい。", vi: "Anh ấy 30 tuổi mà suy nghĩ như trẻ con." },
      { jp: "最近忘れっぽくて困る。", vi: "Dạo này hay quên, khổ thật." },
      { jp: "あの白っぽいシャツを着ている人が店長です。", vi: "Người mặc áo sơ mi màu trăng trắng kia là cửa hàng trưởng." }
    ],
    quiz: [
      {
        q: "祖父は年を取って、怒り（　　）なった。",
        options: ["らしく", "っぽく", "みたいに", "っぽい"],
        answer: 1,
        explain: "怒りっぽい = dễ nổi nóng; trước なる tính từ đuôi い chuyển thành 〜く → 怒りっぽくなった.",
        why: ["Sai: らしい không nối với thể ます bỏ ます (怒り).", "Đúng: 怒りっぽい → 怒りっぽくなる = trở nên dễ cáu.", "Sai: みたい không nối với thể ます bỏ ます.", "Sai: trước なる phải chia thành 〜っぽく, không để nguyên っぽい."]
      },
      {
        q: "もう大学生なんだから、そんな（　　）ことを言うのはやめなさい。",
        options: ["子供らしい", "子供ばかり", "子供ほど", "子供っぽい"],
        answer: 3,
        explain: "Phê bình sinh viên mà nói năng như trẻ con → 子供っぽい (sắc thái chê).",
        why: ["Sai: 子供らしい mang nghĩa tích cực “đúng chất trẻ con”, không dùng để chê người lớn.", "Sai: 子供ばかり = toàn trẻ con, không bổ nghĩa cho こと như vậy.", "Sai: 子供ほど chỉ mức độ, câu trở nên vô nghĩa.", "Đúng: 子供っぽい = trẻ con (người lớn mà như trẻ con)."]
      }
    ]
  },
  {
    id: "g1-4-2",
    week: 1, day: 4, dayTitle: "Giống như / có vẻ",
    pattern: "〜みたい(だ)",
    meaning: "hình như…, có vẻ… / giống như… (văn nói của 〜ようだ)",
    form: "Thể thường ＋ みたい(だ)（N／Aな bỏ だ: 雨みたい, 静かみたい）; みたいな N／みたいに V",
    note: "Hai nghĩa chính: suy đoán dựa trên cảm nhận của người nói (風邪をひいたみたい) và so sánh ví von (夢みたい). Là dạng thân mật của 〜ようだ. N và Aな nối trực tiếp, không có だ hay の trước みたい (×雨だみたい, ×雨のみたい). Bổ nghĩa danh từ dùng みたいな, bổ nghĩa động từ/tính từ dùng みたいに.",
    examples: [
      { jp: "熱があるみたい。ちょっと休むね。", vi: "Hình như mình bị sốt. Mình nghỉ chút nhé." },
      { jp: "田中さん、今日は休みみたいだよ。", vi: "Có vẻ anh Tanaka hôm nay nghỉ đấy." },
      { jp: "まるで夢みたいな話だ。", vi: "Câu chuyện cứ như mơ vậy." }
    ],
    quiz: [
      {
        q: "道が濡れている。夜中に雨が（　　）みたいだ。",
        options: ["降り", "降った", "降って", "降る"],
        answer: 1,
        explain: "Căn cứ vào đường ướt, người nói suy đoán đêm qua đã mưa → quá khứ 降ったみたいだ.",
        why: ["Sai: thể ます bỏ ます không nối với みたい.", "Đúng: 降った＋みたいだ = hình như đã mưa.", "Sai: thể て không nối với みたい.", "Sai: 降る = sẽ mưa, mâu thuẫn với việc đường đã ướt và 夜中に (đêm qua)."]
      },
      {
        q: "あの二人、本当の姉妹（　　）仲がいいね。",
        options: ["みたいに", "みたいな", "っぽい", "らしい"],
        answer: 0,
        explain: "So sánh ví von “thân như chị em ruột”, bổ nghĩa cho cụm tính từ 仲がいい → みたいに.",
        why: ["Đúng: みたいに bổ nghĩa cho vị ngữ (仲がいい).", "Sai: みたいな chỉ bổ nghĩa cho danh từ đứng sau.", "Sai: っぽい là tính từ, không bổ nghĩa trực tiếp cho 仲がいい như trạng từ.", "Sai: らしい = có vẻ / đúng chất, không dùng cho so sánh ví von “như thể”."]
      }
    ]
  },
  {
    id: "g1-4-3",
    week: 1, day: 4, dayTitle: "Giống như / có vẻ",
    pattern: "〜らしい（đúng chất, điển hình）",
    meaning: "đúng chất…, ra dáng…, đúng kiểu…",
    form: "N ＋ らしい（chia như Aい: らしく, らしくない）",
    note: "Diễn tả sự vật có đầy đủ đặc trưng vốn có của N: 男らしい, 春らしい, 彼らしい. Phủ định 〜らしくない = không giống thường ngày/không ra dáng. Khác với らしい suy đoán (thể thường + らしい = nghe nói, hình như) và khác っぽい (giống như nhưng thực chất không phải, thường mang ý chê).",
    examples: [
      { jp: "今日は暖かくて、春らしい天気ですね。", vi: "Hôm nay ấm áp, đúng là thời tiết mùa xuân nhỉ." },
      { jp: "時間に遅れるなんて、真面目な彼らしくない。", vi: "Đến muộn thì không giống anh ấy – một người nghiêm túc – chút nào." },
      { jp: "学生なら学生らしく、もっと勉強しなさい。", vi: "Đã là học sinh thì cư xử cho ra học sinh, học nhiều vào." }
    ],
    quiz: [
      {
        q: "いつも元気な彼女が黙っているなんて、彼女（　　）ね。",
        options: ["っぽい", "ばかりじゃない", "らしくない", "ほどない"],
        answer: 2,
        explain: "Cô ấy vốn luôn vui vẻ mà lại im lặng → “không giống cô ấy chút nào” → 彼女らしくない.",
        why: ["Sai: っぽい mang nghĩa khẳng định “có vẻ giống”, trái với ý câu.", "Sai: ばかりじゃない = không chỉ có…, không nói về tính cách thường ngày.", "Đúng: らしくない = không đúng với tính cách vốn có.", "Sai: ほどない không phải cấu trúc đúng ở đây."]
      },
      {
        q: "もっと子供（　　）元気に遊びなさい。",
        options: ["らしい", "っぽく", "らしく", "みたいな"],
        answer: 2,
        explain: "Bổ nghĩa cho động từ 遊ぶ: “Hãy chơi đùa hồn nhiên cho đúng chất trẻ con” → 子供らしく.",
        why: ["Sai: bổ nghĩa cho động từ phải dùng dạng trạng từ 〜らしく.", "Sai: っぽく mang ý chê (như trẻ con), không hợp lời khuyên tích cực với trẻ.", "Đúng: 子供らしく = đúng chất trẻ con.", "Sai: みたいな chỉ bổ nghĩa cho danh từ."]
      }
    ]
  },
  {
    id: "g1-5-1",
    week: 1, day: 5, dayTitle: "Mức độ",
    pattern: "〜ば〜ほど",
    meaning: "càng… càng…",
    form: "Vば ＋ Vる ほど; Aければ ＋ Aい ほど; Aなら(であれば) ＋ Aな ほど; Nであれば Nであるほど",
    note: "Diễn tả mức độ vế sau tăng theo vế trước. Lặp lại cùng một từ: 読めば読むほど, 高ければ高いほど. Có thể lược phần ば: 考えるほどわからなくなる. Vế sau thường là nhận xét hoặc sự thay đổi, không phải mệnh lệnh.",
    examples: [
      { jp: "この本は読めば読むほど面白くなる。", vi: "Cuốn sách này càng đọc càng thấy hay." },
      { jp: "練習すればするほど上手になります。", vi: "Càng luyện tập càng giỏi." },
      { jp: "部屋は駅に近ければ近いほど家賃が高い。", vi: "Phòng càng gần ga thì tiền thuê càng đắt." }
    ],
    quiz: [
      {
        q: "日本語は勉強（　　）するほど難しく感じる。",
        options: ["したら", "すれば", "すると", "して"],
        answer: 1,
        explain: "Mẫu “càng… càng…”: Vば＋Vるほど → 勉強すればするほど.",
        why: ["Sai: 〜たら là điều kiện thông thường, không tạo thành cặp 〜ほど.", "Đúng: すれば＋するほど = càng học càng….", "Sai: 〜と là điều kiện tất yếu, không kết hợp với ほど.", "Sai: thể て không dùng trong mẫu này."]
      },
      {
        q: "スマホは画面が大きければ（　　）ほど便利だが、重くなる。",
        options: ["大きく", "大きければ", "大きな", "大きい"],
        answer: 3,
        explain: "Aければ＋Aいほど: 大きければ大きいほど = càng lớn càng tiện.",
        why: ["Sai: dạng 〜く không nối với ほど.", "Sai: không lặp ば hai lần; vế sau phải ở thể từ điển.", "Sai: 大きな là liên thể từ, chỉ đứng trước danh từ.", "Đúng: 大きい＋ほど."]
      }
    ]
  },
  {
    id: "g1-5-2",
    week: 1, day: 5, dayTitle: "Mức độ",
    pattern: "〜ほど／〜くらい（mức độ）",
    meaning: "đến mức… / (ít nhất) cỡ…, chừng…",
    form: "V(thể thường)／Aい／Aな／N ＋ ほど・くらい(ぐらい)",
    note: "Đưa ra ví dụ cụ thể để diễn tả mức độ của trạng thái: 泣きたいほど嬉しい. ほど nhấn mạnh mức độ cao; くらい dùng được cả với mức độ thấp, coi nhẹ (そのくらい自分でやって). Với nghĩa “ít nhất thì cũng…, chỉ cỡ…” chỉ dùng くらい, không dùng ほど.",
    examples: [
      { jp: "一歩も歩けないほど疲れた。", vi: "Mệt đến mức không bước nổi một bước." },
      { jp: "お腹が痛くなるほど笑った。", vi: "Cười đến đau cả bụng." },
      { jp: "自分の部屋くらい自分で掃除しなさい。", vi: "Ít ra phòng mình thì tự dọn đi." }
    ],
    quiz: [
      {
        q: "テストの結果を見て、泣きたい（　　）悔しかった。",
        options: ["ばかり", "ように", "ほど", "ところ"],
        answer: 2,
        explain: "Diễn tả mức độ tiếc nuối: “tiếc đến mức muốn khóc” → 泣きたいほど.",
        why: ["Sai: ばかり = toàn là / vừa mới, không chỉ mức độ ở đây.", "Sai: ように không dùng để diễn tả mức độ cảm xúc như vậy.", "Đúng: ほど = đến mức….", "Sai: ところ chỉ thời điểm hành động, không chỉ mức độ."]
      },
      {
        q: "挨拶（　　）、ちゃんとしなさい。",
        options: ["ほど", "くらい", "ばかり", "まま"],
        answer: 1,
        explain: "Ý “ít nhất thì việc chào hỏi cũng phải làm cho đàng hoàng” → mức tối thiểu dùng くらい.",
        why: ["Sai: ほど không dùng với nghĩa mức tối thiểu “ít ra thì…”.", "Đúng: くらい = ít ra thì cũng….", "Sai: ばかり = toàn là / chỉ toàn, sai nghĩa.", "Sai: まま = để nguyên trạng thái, không hợp."]
      }
    ]
  },
  {
    id: "g1-5-3",
    week: 1, day: 5, dayTitle: "Mức độ",
    pattern: "AはBほど〜ない",
    meaning: "A không… bằng B",
    form: "A は B ほど ＋ Aくない／Aじゃない／Vない",
    note: "So sánh phủ định: A kém B về mức độ. Vế sau luôn ở thể phủ định; không dùng ほど với khẳng định để so sánh hơn (×AはBほど高い → AはBより高い). Mở rộng: N ほど〜ものはない = không gì… bằng N.",
    examples: [
      { jp: "今年の夏は去年ほど暑くない。", vi: "Mùa hè năm nay không nóng bằng năm ngoái." },
      { jp: "私は姉ほど料理が上手じゃない。", vi: "Tôi nấu ăn không giỏi bằng chị." },
      { jp: "電車はバスほど遅れない。", vi: "Tàu điện không hay bị trễ như xe buýt." }
    ],
    quiz: [
      {
        q: "東京の冬は北海道の冬（　　）寒くない。",
        options: ["ばかり", "だけに", "ほど", "まで"],
        answer: 2,
        explain: "So sánh phủ định: “Mùa đông Tokyo không lạnh bằng Hokkaido” → Bほど〜ない.",
        why: ["Sai: ばかり = toàn là, không dùng để so sánh.", "Sai: だけに = chính vì…, không phải so sánh.", "Đúng: ほど＋phủ định = không… bằng.", "Sai: まで = đến tận, không tạo nghĩa so sánh."]
      },
      {
        q: "この店のラーメンは、うわさ（　　）おいしくなかった。",
        options: ["らしく", "っぽく", "より", "ほど"],
        answer: 3,
        explain: "“Ramen quán này không ngon như lời đồn” → うわさほど〜なかった.",
        why: ["Sai: らしく = đúng chất, không dùng để so sánh mức độ.", "Sai: っぽく = trông như, không mang nghĩa so sánh.", "Sai: より thường đi với khẳng định để so sánh hơn; ý “không… bằng” tự nhiên phải dùng ほど.", "Đúng: うわさほど＋phủ định = không bằng lời đồn."]
      }
    ]
  },

  // ===================== TUẦN 2: Thời gian & trạng thái =====================
  {
    id: "g2-1-1",
    week: 2, day: 1, dayTitle: "Trong khoảng thời gian",
    pattern: "〜うちに",
    meaning: "nhân lúc…, tranh thủ khi… / trong lúc… thì (tự nhiên biến đổi)",
    form: "Vる／Vている／Vない ＋ うちに; Aい ＋ うちに; Aな ＋ うちに; Nの ＋ うちに",
    note: "Có hai cách dùng chính: (1) tranh thủ làm việc gì có chủ ý trước khi trạng thái hiện tại thay đổi (温かいうちに食べる, 雨が降らないうちに帰る); (2) trong quá trình làm A thì kết quả B tự nhiên xảy ra ngoài chủ đích (話を聞いているうちに眠くなった). Khác với 〜間に chỉ nêu khoảng thời gian khách quan, 〜うちに hàm ý “nếu qua lúc này sẽ muộn/khó làm” hoặc sự chuyển biến dần dần.",
    examples: [
      { jp: "スープが温かいうちに、どうぞ召し上がってください。", vi: "Xin mời dùng súp nhân lúc còn nóng ạ." },
      { jp: "暗くならないうちに、テントを張ってしまおう。", vi: "Tranh thủ lúc trời chưa tối, chúng mình dựng lều xong luôn đi." },
      { jp: "静かな音楽を聴いているうちに、いつの間にか眠ってしまった。", vi: "Trong lúc nghe nhạc êm dịu, tôi đã ngủ thiếp đi tự lúc nào." }
    ],
    quiz: [
      {
        q: "忘れない（　　）、手帳にメモしておこう。",
        options: ["あいだ", "うちに", "最中に", "たびに"],
        answer: 1,
        explain: "Ý “tranh thủ lúc chưa quên thì ghi chú sẵn vào sổ tay” → Vない＋うちに.",
        why: ["Sai: 〜あいだ diễn tả hành động kéo dài suốt khoảng thời gian và không đi với Vない để chỉ ý tranh thủ.", "Đúng: Vないうちに = tranh thủ lúc chưa… (trước khi quên mất).", "Sai: 〜最中に = đúng lúc đang cao trào làm gì thì có sự cố xen ngang, không nối với Vない.", "Sai: 〜たびに = cứ mỗi lần…, không đi với Vない và sai nghĩa."]
      },
      {
        q: "何度も練習している（　　）、少しずつ自転車に乗れるようになった。",
        options: ["とたんに", "ばかりに", "最中に", "うちに"],
        answer: 3,
        explain: "Trong quá trình luyện tập nhiều lần thì tự nhiên dần đi được xe đạp → Vているうちに.",
        why: ["Sai: 〜とたんに nối với Vた, chỉ sự việc xảy ra tức khắc ngay khoảnh khắc vừa làm xong.", "Sai: 〜ばかりに chỉ nguyên nhân dẫn đến hậu quả đáng tiếc, không chỉ quá trình biến đổi.", "Sai: 〜最中に chỉ biến cố bất ngờ cắt ngang lúc đang làm dở, không dùng cho sự tiến bộ dần dần.", "Đúng: Vているうちに diễn tả sự thay đổi tự nhiên hình thành trong quá trình hành động tiếp diễn."]
      }
    ]
  },
  {
    id: "g2-1-2",
    week: 2, day: 1, dayTitle: "Trong khoảng thời gian",
    pattern: "〜間／〜間に",
    meaning: "suốt trong lúc… (〜間) / trong khoảng thời gian… (〜間に)",
    form: "Vている（hoặc V trạng thái）／Aい／Aな／Nの ＋ 間（は）／間に",
    note: "〜間 diễn tả hành động ở vế sau kéo dài liên tục suốt toàn bộ khoảng thời gian của vế trước (夏休みの間、毎日泳いだ). 〜間に diễn tả một sự việc xảy ra tại một thời điểm nào đó nằm trong khoảng thời gian ấy (留守の間に宅配便が来た). Lưu ý động từ đi trước thường là Vている hoặc いる／ある, không dùng Vない như với 〜うちに.",
    examples: [
      { jp: "夏休みの間、毎日図書館へ通って勉強していた。", vi: "Suốt kỳ nghỉ hè, ngày nào tôi cũng đến thư viện học bài." },
      { jp: "私がシャワーを浴びている間に、スマホに連絡があったらしい。", vi: "Hình như trong lúc tôi đang tắm thì có người liên lạc vào điện thoại." },
      { jp: "子どもが昼寝をしている間に、夕飯の支度を済ませた。", vi: "Trong lúc con đang ngủ trưa, tôi đã chuẩn bị xong bữa tối." }
    ],
    quiz: [
      {
        q: "私が留守の（　　）、誰か荷物を届けに来ましたか。",
        options: ["間に", "間ずっと", "最中", "とたんに"],
        answer: 0,
        explain: "Việc “ai đó đến giao đồ” xảy ra tại một thời điểm trong khoảng thời gian tôi vắng nhà → Nの間に.",
        why: ["Đúng: 〜間に chỉ một sự việc đơn lẻ diễn ra trong phạm vi khoảng thời gian vế trước.", "Sai: 〜間ずっと dùng cho hành động kéo dài liên tục từ đầu đến cuối, không hợp với 届けに来ましたか.", "Sai: 留守 không phải hành động đang ở đỉnh điểm để đi với 最中, và thiếu trợ từ に.", "Sai: 〜とたんに chỉ nối với Vた, không nối với Nの."]
      },
      {
        q: "映画が上映されている（　　）、会場の照明はずっと暗くなっていた。",
        options: ["とたん", "ばかり", "間", "ついでに"],
        answer: 2,
        explain: "Đèn hội trường tắt tối liên tục suốt toàn bộ thời gian bộ phim được chiếu → Vている間.",
        why: ["Sai: 〜とたん phải nối với Vた, không nối với Vている.", "Sai: 〜ているばかり không mang nghĩa khoảng thời gian.", "Đúng: Vている間 diễn tả trạng thái kéo dài xuyên suốt thời gian vế trước（ずっと）.", "Sai: 〜ついでに = nhân tiện khi làm A thì làm B, sai nghĩa và không nối với Vている."]
      }
    ]
  },
  {
    id: "g2-1-3",
    week: 2, day: 1, dayTitle: "Trong khoảng thời gian",
    pattern: "〜最中に",
    meaning: "đúng vào lúc đang… (thì có việc bất ngờ xen vào)",
    form: "Vている ＋ 最中に ／ Nの ＋ 最中に（さいちゅうに）",
    note: "Nhấn mạnh thời điểm hành động hoặc sự kiện đang ở đúng cao trào thì một sự việc bất ngờ, thường là phiền toái hoặc ngoài dự kiến, ập đến làm gián đoạn. Vế sau không dùng câu thể hiện ý chí, rủ rê hay mệnh lệnh của người nói. Danh từ đi trước phải là danh từ mang tính sự kiện hoặc hoạt động (会議, 試合, 食事).",
    examples: [
      { jp: "大事なオンライン会議の最中に、突然ネットが切れてしまった。", vi: "Đúng lúc đang họp trực tuyến quan trọng thì đột nhiên mất mạng." },
      { jp: "気持ちよく歌っている最中に、隣の部屋から苦情が来た。", vi: "Đúng lúc đang hát rất sảng khoái thì bị phòng bên cạnh sang phàn nàn." },
      { jp: "引っ越しの作業をしている最中に、激しい雨が降りだした。", vi: "Đúng giữa lúc đang dọn đồ chuyển nhà thì mưa lớn đổ xuống." }
    ],
    quiz: [
      {
        q: "面接の（　　）、緊張のあまり頭が真っ白になってしまった。",
        options: ["うちに", "ついでに", "最中に", "たびに"],
        answer: 2,
        explain: "Đúng giữa lúc đang phỏng vấn căng thẳng thì đầu óc bỗng trống rỗng → Nの最中に.",
        why: ["Sai: 〜うちに dùng để tranh thủ làm gì hoặc chỉ biến đổi dần dần, không nhấn mạnh sự cố đúng lúc cao trào.", "Sai: 〜ついでに = nhân tiện làm thêm việc phụ, sai hoàn toàn ngữ cảnh.", "Đúng: Nの最中に = đúng giữa lúc sự kiện đang diễn ra thì gặp tình huống ngoài ý muốn.", "Sai: 〜たびに = cứ mỗi lần đều như vậy, không khớp với sự cố cụ thể trong quá khứ."]
      },
      {
        q: "家族で夕食を食べている（　　）、急に停電になった。",
        options: ["とたんに", "最中に", "ばかりに", "あげく"],
        answer: 1,
        explain: "Đang giữa bữa ăn tối cùng gia đình thì bất ngờ bị cúp điện → Vている最中に.",
        why: ["Sai: 〜とたんに nối với Vた（食べた）, không nối với Vている.", "Đúng: Vている最中に diễn tả sự cố bất ngờ cắt ngang hành động đang diễn ra.", "Sai: 〜ばかりに chỉ nguyên nhân gây hậu quả đáng tiếc（“chỉ tại vì…”）, không chỉ thời điểm.", "Sai: 〜あげく nối với Vた／Nの, nghĩa là “sau bao vất vả rốt cuộc lại…”, sai cấu trúc và nghĩa."]
      }
    ]
  },
  {
    id: "g2-2-1",
    week: 2, day: 2, dayTitle: "Thời điểm của hành động",
    pattern: "〜ところだ",
    meaning: "sắp sửa… (Vるところ) / đang… (Vているところ) / vừa mới… (Vたところ)",
    form: "Vる ＋ ところだ ／ Vている ＋ ところだ ／ Vた ＋ ところだ",
    note: "Ý nghĩa thay đổi theo thể của động từ đứng trước: Vるところだ = chuẩn bị làm ngay bây giờ (hay đi với これから, 今から); Vているところだ = đang làm ngay lúc này (今); Vたところだ = vừa mới kết thúc tức thì (たった今, さっき). Khác với 〜たばかり, 〜たところだ chỉ dùng cho việc vừa xong cách đây vài giây hoặc vài phút thực tế, không đi với 先週 hay 先月.",
    examples: [
      { jp: "今からちょうど昼ご飯を食べるところですが、一緒にどうですか。", vi: "Bây giờ tôi vừa hay sắp ăn trưa, bạn ăn cùng luôn không?" },
      { jp: "現在、担当者が原因を調べているところですので、少々お待ちください。", vi: "Hiện người phụ trách đang kiểm tra nguyên nhân, xin vui lòng đợi một chút ạ." },
      { jp: "たった今、空港に着いたところだよ。", vi: "Mình vừa mới tới sân bay tức thì đây." }
    ],
    quiz: [
      {
        q: "「レポートはもう提出した？」「ううん、今から（　　）だよ。」",
        options: ["出すところ", "出したところ", "出しているところ", "出したばかり"],
        answer: 0,
        explain: "Trả lời 「ううん」（chưa）kèm 「今から」（từ bây giờ）→ sắp sửa đi nộp: Vるところだ.",
        why: ["Đúng: 今から＋Vるところだ = bây giờ chuẩn bị thực hiện hành động.", "Sai: 出したところ = vừa mới nộp xong rồi, mâu thuẫn với 「ううん」.", "Sai: 出しているところ = đang nộp dở, không tự nhiên với động từ tức thời 出す và từ 「今から」.", "Sai: 出したばかり = vừa mới nộp xong, trái với câu trả lời phủ định 「ううん」."]
      },
      {
        q: "電車はたった今、（　　）ですから、次の便をお待ちください。",
        options: ["出るばかり", "出るところ", "出ているところ", "出たところ"],
        answer: 3,
        explain: "Có 「たった今」 và lời nhắc “xin đợi chuyến sau” → tàu vừa mới chạy mất ngay tức thì: Vたところだ.",
        why: ["Sai: Vるばかり không dùng để chỉ hành động vừa mới kết thúc.", "Sai: 出るところ = tàu sắp chạy (vẫn còn kịp lên), mâu thuẫn với việc phải đợi chuyến sau.", "Sai: 出ているところ không tự nhiên với 「たった今」 trong ngữ cảnh tàu vừa rời ga.", "Đúng: たった今＋Vたところだ = vừa mới rời ga ngay tức khắc."]
      }
    ]
  },
  {
    id: "g2-2-2",
    week: 2, day: 2, dayTitle: "Thời điểm của hành động",
    pattern: "〜たばかり",
    meaning: "vừa mới… (theo cảm nhận chủ quan của người nói)",
    form: "Vた ＋ ばかりだ（bổ nghĩa danh từ: Vたばかりの ＋ N）",
    note: "Diễn tả một việc mà theo cảm nhận chủ quan của người nói là chưa trôi qua bao lâu. Vì dựa vào cảm nhận chủ quan nên 〜たばかり dùng được cả với mốc thời gian khá xa như 先月, 去年 (先月入社したばかり = mới vào công ty tháng trước), trong khi 〜たところだ không thể dùng như vậy. Khi bổ nghĩa cho danh từ phía sau thì thêm の: 〜たばかりのN.",
    examples: [
      { jp: "さっき朝ご飯を食べたばかりなのに、もうお腹が空いてきた。", vi: "Vừa mới ăn sáng lúc nãy thế mà bụng đã lại thấy đói rồi." },
      { jp: "先月この町に引っ越してきたばかりで、まだ道がよく分かりません。", vi: "Tôi mới chuyển đến thị trấn này hồi tháng trước nên vẫn chưa rành đường." },
      { jp: "淹れたばかりのコーヒーは香りがとてもいい。", vi: "Cà phê vừa mới pha có mùi thơm rất tuyệt." }
    ],
    quiz: [
      {
        q: "妹は今年の春に大学を卒業した（　　）で、まだ新入社員だ。",
        options: ["ところ", "とたん", "ばかり", "最中"],
        answer: 2,
        explain: "Tốt nghiệp từ mùa xuân năm nay nhưng theo cảm nhận của người nói thì vẫn còn rất mới → Vたばかり.",
        why: ["Sai: 〜たところ chỉ dùng cho việc vừa kết thúc ngay tức khắc (vài giây/phút trước), không đi với 「今年の春」.", "Sai: 〜たとたん chỉ phản ứng xảy ra tức khắc ngay sau một hành động, không làm vị ngữ giải thích trạng thái.", "Đúng: Vたばかり diễn tả cảm nhận “mới… chưa lâu”, đi được với mốc thời gian xa.", "Sai: 最中 không nối với thể Vた（卒業した）."]
      },
      {
        q: "昨日買った（　　）傘を、どこかに置き忘れてしまった。",
        options: ["ばかりだ", "ばかりの", "ところな", "とたんの"],
        answer: 1,
        explain: "Bổ nghĩa cho danh từ 傘 (“chiếc ô vừa mới mua hôm qua”) → VたばかりのN.",
        why: ["Sai: ばかりだ là dạng kết câu, không đứng trực tiếp trước danh từ 傘.", "Đúng: ばかり nối với danh từ phía sau bằng の: 買ったばかりの傘.", "Sai: ところ không nối bằng な, và 〜たところ cũng không đi với 「昨日」.", "Sai: とたん không dùng để bổ nghĩa đồ vật vừa mua như vậy."]
      }
    ]
  },
  {
    id: "g2-2-3",
    week: 2, day: 2, dayTitle: "Thời điểm của hành động",
    pattern: "〜たとたん(に)",
    meaning: "vừa mới… thì ngay lập tức…",
    form: "Vた ＋ とたん（に）",
    note: "Diễn tả ngay khoảnh khắc hành động vế trước vừa hoàn tất thì sự việc vế sau lập tức xảy ra. Vế sau luôn là sự thay đổi bất ngờ, phản xạ tự nhiên hoặc sự cố ngoài dự kiến; tuyệt đối không dùng câu thể hiện ý chí, dự định, rủ rê hay mệnh lệnh của người nói ở vế sau (×家に着いたとたん、宿題をしよう). Thường mô tả sự việc đã thực sự xảy ra trong quá khứ.",
    examples: [
      { jp: "玄関のドアを開けたとたん、冷たい風が吹き込んできた。", vi: "Vừa mới mở cửa ra vào thì gió lạnh lập tức thổi ùa vào." },
      { jp: "急に立ち上がったとたんに、めまいがしてふらついた。", vi: "Vừa đột ngột đứng dậy thì tôi bị chóng mặt loạng choạng." },
      { jp: "赤ちゃんは母親の顔を見たとたん、ぴたりと泣きやんだ。", vi: "Em bé vừa nhìn thấy mặt mẹ là nín khóc ngay tắp lự." }
    ],
    quiz: [
      {
        q: "とても疲れていたので、布団に入った（　　）、眠ってしまった。",
        options: ["最中に", "とたんに", "うちに", "ついでに"],
        answer: 1,
        explain: "Vừa chui vào chăn một cái là ngủ thiếp đi ngay lập tức → Vたとたんに.",
        why: ["Sai: 最中に nối với Vている／Nの, không nối với Vた（入った）.", "Đúng: Vたとたんに = ngay khoảnh khắc vừa… thì sự việc không chủ ý xảy ra liền.", "Sai: うちに không nối với thể quá khứ Vた.", "Sai: ついでに = nhân tiện làm thêm một việc có chủ ý, không hợp với 眠ってしまった."]
      },
      {
        q: "猫は私の足音を聞いた（　　）、物陰に隠れてしまった。",
        options: ["ばかりで", "あいだに", "ところで", "とたん"],
        answer: 3,
        explain: "Con mèo vừa nghe thấy tiếng bước chân tôi là lập tức trốn ngay vào chỗ khuất → 聞いたとたん.",
        why: ["Sai: 聞いたばかりで = vì mới nghe chưa lâu, không diễn tả phản xạ tức thời.", "Sai: あいだに nối với Vている, không nối với Vた.", "Sai: Vたところで mang nghĩa “dù có… đi nữa cũng vô ích”, sai nghĩa hoàn toàn.", "Đúng: 聞いたとたん = vừa mới nghe thấy thì phản ứng bất ngờ lập tức nối tiếp."]
      }
    ]
  },
  {
    id: "g2-3-1",
    week: 2, day: 3, dayTitle: "Trình tự & tần suất",
    pattern: "〜てからでないと",
    meaning: "nếu không… trước thì không thể…",
    form: "Vて ＋ からでないと（／からでなければ）＋ câu phủ định",
    note: "Nhấn mạnh điều kiện tiên quyết theo trình tự thời gian: bắt buộc phải làm xong vế trước thì mới có thể thực hiện hoặc phán đoán việc ở vế sau. Vế sau luôn ở dạng phủ định hoặc mang nghĩa không thể / không được phép (分からない, 決められない, 入れない, だめだ). Văn viết trang trọng thường dùng dạng 〜てからでなければ.",
    examples: [
      { jp: "実物を見てからでないと、買うかどうか決められません。", vi: "Nếu chưa xem tận mắt đồ thật trước thì tôi không thể quyết định có mua hay không." },
      { jp: "店長に確認してからでなければ、詳しいお返事はできません。", vi: "Nếu chưa xác nhận với cửa hàng trưởng trước thì tôi chưa thể trả lời chi tiết được." },
      { jp: "宿題を終わらせてからでないと、ゲームをしてはいけませんよ。", vi: "Phải làm xong bài tập trước đã, nếu không thì không được chơi game đâu nhé." }
    ],
    quiz: [
      {
        q: "一度自分でやってみて（　　）、この仕事の大変さは分からない。",
        options: ["からでないと", "とたんに", "ついでに", "ばかりで"],
        answer: 0,
        explain: "Nếu chưa tự mình làm thử một lần trước thì không thể hiểu nổi sự vất vả của công việc này → Vてからでないと…分からない.",
        why: ["Đúng: Vてからでないと＋phủ định = nếu không… trước thì không thể….", "Sai: とたんに nối với Vた, không nối với Vて và không đi với nhận định phủ định chung.", "Sai: ついでに nối với Vる／Vた／Nの, không nối với Vて.", "Sai: ばかりで không nối với Vて để tạo nghĩa điều kiện tiên quyết."]
      },
      {
        q: "予約番号を入力してからでなければ、座席の指定は（　　）。",
        options: ["してください", "するつもりだ", "できません", "したばかりだ"],
        answer: 2,
        explain: "Vế sau của 〜てからでなければ bắt buộc phải mang nghĩa phủ định / không thể → できません.",
        why: ["Sai: 〜てからでなければ đòi hỏi vế sau phủ định, không đi với câu yêu cầu khẳng định.", "Sai: するつもりだ là dự định khẳng định, mâu thuẫn với điều kiện “nếu không… trước thì…”.", "Đúng: できません（không thể chỉ định chỗ ngồi）khớp hoàn toàn với cấu trúc điều kiện phủ định.", "Sai: したばかりだ là khẳng định quá khứ, không tạo thành câu có nghĩa."]
      }
    ]
  },
  {
    id: "g2-3-2",
    week: 2, day: 3, dayTitle: "Trình tự & tần suất",
    pattern: "〜たびに",
    meaning: "cứ mỗi lần… thì lại…",
    form: "Vる ＋ たびに ／ Nの ＋ たびに",
    note: "Diễn tả sự lặp lại có tính quy luật hoặc gây ấn tượng: hễ mỗi lần A diễn ra thì B lại xảy ra, hoặc qua mỗi lần lại càng biến đổi rõ hơn (会うたびに成長している). Không dùng cho các sinh hoạt thường nhật quá hiển nhiên kiểu “mỗi lần thức dậy đều rửa mặt” (khi đó dùng 〜とき／いつも). Động từ đứng trước luôn ở thể từ điển Vる.",
    examples: [
      { jp: "この歌を聴くたびに、学生時代の思い出がよみがえる。", vi: "Cứ mỗi lần nghe bài hát này là kỷ niệm thời sinh viên lại ùa về." },
      { jp: "叔父は旅行のたびに、珍しい絵はがきを送ってくれる。", vi: "Mỗi lần đi du lịch, chú tôi đều gửi bưu thiếp lạ về cho." },
      { jp: "甥は会うたびに背が伸びていてびっくりする。", vi: "Cháu trai tôi cứ mỗi lần gặp lại cao lên khiến tôi ngạc nhiên." }
    ],
    quiz: [
      {
        q: "卒業アルバムを開く（　　）、当時の懐かしい記憶を思い出す。",
        options: ["最中に", "とたんに", "っぱなしで", "たびに"],
        answer: 3,
        explain: "Hễ mỗi lần mở cuốn album tốt nghiệp ra là lại nhớ về ký ức xưa → Vる＋たびに.",
        why: ["Sai: 最中に nối với Vている／Nの, không nối với Vる（開く）.", "Sai: とたんに nối với Vた（開いた）cho một lần cụ thể, không nối với Vる.", "Sai: っぱなし nối với gốc Vます（開きっぱなし）, sai quy tắc nối và sai nghĩa.", "Đúng: Vるたびに = cứ mỗi lần… là lại…."]
      },
      {
        q: "失敗の（　　）原因を反省して、少しずつ上達していった。",
        options: ["うちに", "たびに", "ままに", "かけに"],
        answer: 1,
        explain: "Cứ mỗi lần thất bại lại tự nhìn nhận nguyên nhân và tiến bộ dần → Nの＋たびに.",
        why: ["Sai: 失敗のうちに không tự nhiên để chỉ nhiều lần thất bại lặp đi lặp lại.", "Đúng: Nのたびに = cứ mỗi lần thất bại thì lại….", "Sai: まま chỉ trạng thái giữ nguyên, không mang nghĩa tần suất lặp lại.", "Sai: かけ chỉ nối với gốc Vます, không có cấu trúc Nのかけに."]
      }
    ]
  },
  {
    id: "g2-3-3",
    week: 2, day: 3, dayTitle: "Trình tự & tần suất",
    pattern: "〜ついでに",
    meaning: "nhân tiện…, tiện thể…",
    form: "Vる／Vた ＋ ついでに ／ Nの ＋ ついでに",
    note: "Khi thực hiện hành động chính ở vế trước, người nói tranh thủ làm kèm thêm một việc phụ ở vế sau để đỡ mất công đi lại nhiều lần. Vế trước luôn là việc chính, vế sau là việc tiện tay làm thêm — không được đảo ngược vai trò chính phụ. Cả hai hành động đều mang tính chủ ý và có cùng chủ ngữ.",
    examples: [
      { jp: "コンビニへ行くついでに、この荷物も出してきてくれない？", vi: "Tiện đường ra cửa hàng tiện lợi, cậu gửi luôn giúp mình kiện hàng này được không?" },
      { jp: "犬の散歩のついでに、駅前の花屋で小さな花束を買った。", vi: "Nhân tiện dắt chó đi dạo, tôi ghé tiệm hoa trước ga mua một bó hoa nhỏ." },
      { jp: "本棚を整理したついでに、読まなくなった雑誌をまとめた。", vi: "Tiện thể dọn lại giá sách, tôi gom luôn đám tạp chí không còn đọc nữa." }
    ],
    quiz: [
      {
        q: "市役所へ行った（　　）、近くの図書館で本を借りてきた。",
        options: ["とたんに", "最中に", "ついでに", "ばかりに"],
        answer: 2,
        explain: "Tiện chuyến đi đến tòa thị chính thì ghé thư viện gần đó mượn sách luôn → Vたついでに.",
        why: ["Sai: とたんに chỉ sự việc bất ngờ ngoài chủ ý xảy ra tức khắc, không dùng cho hành động chủ động đi mượn sách.", "Sai: 最中に không nối với Vた（行った）và chỉ sự cố xen ngang.", "Đúng: Vたついでに = nhân tiện chuyến đi chính thì làm kèm việc phụ.", "Sai: ばかりに = chỉ tại vì… mà chịu kết quả xấu, sai hoàn toàn ngữ cảnh."]
      },
      {
        q: "台所へ行く（　　）、このお皿も一緒に運んでもらえる？",
        options: ["ついでに", "たびに", "とたんに", "あげくに"],
        answer: 0,
        explain: "Nhờ người khác: tiện lúc đi xuống bếp thì bê giúp luôn chiếc đĩa này nhé → Vるついでに.",
        why: ["Đúng: Vるついでに = tiện thể lúc làm việc A thì làm giúp việc B.", "Sai: たびに = cứ mỗi lần xuống bếp đều phải bê chiếc đĩa này, không hợp với lời nhờ tại thời điểm nói.", "Sai: とたんに nối với Vた và không đi với câu nhờ vả ở vế sau.", "Sai: あげくに nối với Vた／Nの, chỉ kết cục đáng tiếc sau nhiều vất vả."]
      }
    ]
  },
  {
    id: "g2-4-1",
    week: 2, day: 4, dayTitle: "Trạng thái kéo dài",
    pattern: "〜まま",
    meaning: "cứ để nguyên trạng thái… mà…",
    form: "Vた／Vない ＋ まま; Aい ＋ まま; Aな ＋ まま; Nの ＋ まま",
    note: "Diễn tả việc giữ nguyên một trạng thái sẵn có trong khi làm hành động khác, hoặc một trạng thái không hề thay đổi theo thời gian (昔のままだ). Với động từ, cần dùng Vたまま để chỉ trạng thái kết quả đang lưu giữ (靴を履いたまま上がる = để nguyên giày đang đi mà bước lên, không nói 靴を履いているまま). Khác 〜っぱなし, 〜まま có sắc thái trung tính, dùng được cho cả ý tích cực lẫn khách quan.",
    examples: [
      { jp: "マスクをつけたまま飲み物を飲もうとして、笑ってしまった。", vi: "Tôi định uống nước trong lúc vẫn đeo nguyên khẩu trang nên tự bật cười." },
      { jp: "この村の景色は、子どもの頃に見たまま少しも変わっていない。", vi: "Phong cảnh ngôi làng này vẫn nguyên vẹn như hồi nhỏ tôi từng thấy, chẳng đổi khác chút nào." },
      { jp: "この果物は皮をむかず、そのまま食べられますよ。", vi: "Loại quả này không cần gọt vỏ, cứ để nguyên thế ăn được đấy." }
    ],
    quiz: [
      {
        q: "昨夜は疲れすぎて、電気を（　　）まま寝てしまった。",
        options: ["つける", "つけた", "つけている", "つけて"],
        answer: 1,
        explain: "Trạng thái đèn đã bật được giữ nguyên như thế khi ngủ quên → Vた＋まま.",
        why: ["Sai: Vる không đi với まま để chỉ trạng thái kết quả đã được bật sẵn.", "Đúng: Vたまま = giữ nguyên trạng thái sau khi hành động（bật đèn）đã diễn ra.", "Sai: まま nối với Vた（つけたまま）, không dùng つけているまま.", "Sai: まま không nối trực tiếp với thể Vて."]
      },
      {
        q: "弟は先週自転車で出かけた（　　）、まだ一度も連絡してこない。",
        options: ["ついでに", "とたんに", "最中に", "まま"],
        answer: 3,
        explain: "Em trai đi ra ngoài từ tuần trước rồi cứ giữ nguyên tình trạng bặt tin ấy đến giờ → 出かけたまま.",
        why: ["Sai: ついでに = nhân tiện làm thêm việc phụ, vô nghĩa với vế sau phủ định kéo dài.", "Sai: とたんに chỉ phản ứng tức thời ngay khoảnh khắc vừa ra ngoài, không đi với 「まだ一度も」.", "Sai: 最中に không nối với Vた.", "Đúng: Vたまま diễn tả trạng thái sau một hành động kéo dài mãi chưa thay đổi."]
      }
    ]
  },
  {
    id: "g2-4-2",
    week: 2, day: 4, dayTitle: "Trạng thái kéo dài",
    pattern: "〜っぱなし",
    meaning: "cứ bỏ mặc…, để suốt… (sắc thái chê trách / mệt mỏi)",
    form: "Vます（bỏ ます）＋ っぱなし（だ／にする／で／のN）",
    note: "Diễn tả việc làm xong một động tác ban đầu rồi cứ bỏ mặc trạng thái đó, không chịu dọn dẹp hay xử lý bước tiếp theo lẽ ra phải làm (開けっぱなし = mở toang không đóng), hoặc một trạng thái cực nhọc kéo dài liên tục (立ちっぱなし = đứng suốt). Khác 〜まま (trung tính, nối với Vた), 〜っぱなし nối với gốc Vます và luôn mang sắc thái tiêu cực, phàn nàn.",
    examples: [
      { jp: "エアコンをつけっぱなしで外出するのは電気の無駄だ。", vi: "Cứ để điều hòa bật suốt mà đi ra ngoài là lãng phí điện." },
      { jp: "脱いだ服を床に置きっぱなしにしないで、片づけなさい。", vi: "Đừng có vứt mặc quần áo đã cởi trên sàn như thế, hãy dọn đi." },
      { jp: "今日は朝から夕方まで立ちっぱなしで、足が棒のようだ。", vi: "Hôm nay tôi phải đứng suốt từ sáng tới chiều nên chân cứng đờ hết cả." }
    ],
    quiz: [
      {
        q: "冷蔵庫のドアを（　　）にすると、中の物が傷んでしまうよ。",
        options: ["開けたっぱなし", "開けるっぱなし", "開けっぱなし", "開けてっぱなし"],
        answer: 2,
        explain: "〜っぱなし nối với gốc Vます của 開ける là 開け → 開けっぱなし（để cửa tủ lạnh mở suốt）.",
        why: ["Sai: っぱなし không nối với thể Vた（開けた）.", "Sai: っぱなし không nối với thể từ điển Vる（開ける）.", "Đúng: 開ける → 開け＋っぱなしにする = cứ để mở toang không đóng lại.", "Sai: っぱなし không nối với thể Vて（開けて）."]
      },
      {
        q: "友達から借りた傘を何週間も（　　）にしているのは失礼だ。",
        options: ["借りっぱなし", "借りたっぱなし", "借りるまま", "借りてばかり"],
        answer: 0,
        explain: "Mượn ô của bạn rồi cứ để mặc hàng mấy tuần liền không trả (phê phán sự tắc trách) → 借りっぱなし.",
        why: ["Đúng: 借りる → 借り＋っぱなしにしている = cứ giữ mãi không trả, mang ý phê phán.", "Sai: sai quy tắc chia; っぱなし phải gắn sau gốc Vます chứ không gắn sau Vた.", "Sai: まま phải đi với Vた（借りたまま）, không nói 借りるまま.", "Sai: 借りてばかり = suốt ngày chỉ đi mượn, không đi với にしている và không khớp với “một chiếc ô suốt mấy tuần”."]
      }
    ]
  },
  {
    id: "g2-4-3",
    week: 2, day: 4, dayTitle: "Trạng thái kéo dài",
    pattern: "〜きる／〜きれない",
    meaning: "làm hết, làm trọn vẹn đến cùng (〜きる) / không thể… hết xuể (〜きれない)",
    form: "Vます（bỏ ます）＋ きる／きれない",
    note: "〜きる gắn sau gốc Vます để nhấn mạnh việc hoàn tất trọn vẹn 100% đến tận cuối (使いきる, 走りきる) hoặc đạt tới mức tột cùng của trạng thái (疲れきる, 困りきる). Dạng phủ định khả năng 〜きれない rất thông dụng để chỉ khối lượng quá nhiều nên không sao xử lý hết nổi (食べきれない, 数えきれない).",
    examples: [
      { jp: "途中で何度も苦しくなったが、最後まで42キロを走りきった。", vi: "Giữa chừng nhiều lúc rất mệt, nhưng tôi đã chạy trọn vẹn hết 42 km đến đích." },
      { jp: "料理を作りすぎて一人では食べきれないから、少し持って帰って。", vi: "Mình nấu nhiều quá một mình ăn không hết nổi, cậu mang về một ít nhé." },
      { jp: "山頂からは、数えきれないほどの星がきらめいて見えた。", vi: "Từ đỉnh núi có thể thấy vô vàn ngôi sao không sao đếm xuể đang lấp lánh." }
    ],
    quiz: [
      {
        q: "分厚い専門書を、一週間かけて最後まで（　　）。",
        options: ["読みかけた", "読みきった", "読みだした", "読みっぱなしだ"],
        answer: 1,
        explain: "Có 「最後まで」（đến tận trang cuối）→ đọc xong trọn vẹn cuốn sách dày: 読みきった.",
        why: ["Sai: 読みかけた = mới đọc dở dang, mâu thuẫn trực tiếp với 「最後まで」.", "Đúng: 読みきる = đọc hết trọn vẹn từ đầu tới cuối.", "Sai: 読みだした = mới bắt đầu đọc, không khớp với 「一週間かけて最後まで」.", "Sai: 読みっぱなし mang nghĩa bỏ mặc không dọn, không có nghĩa đọc hoàn tất."]
      },
      {
        q: "一度には（　　）ほどの洗濯物がたまっている。",
        options: ["洗いだせない", "洗いっぱなしの", "洗いかけない", "洗いきれない"],
        answer: 3,
        explain: "Đồ giặt tích lại nhiều đến mức một lần giặt không thể hết xuể → 洗いきれないほど.",
        why: ["Sai: 洗いだせない không mang nghĩa “nhiều quá không giặt hết trong một mẻ”.", "Sai: 洗いっぱなしの = cứ giặt bỏ đấy, không khớp với 「一度には…ほど」（mức không xuể trong một lần）.", "Sai: 〜かける không chia phủ định 洗いかけない để chỉ vượt quá khả năng.", "Đúng: Vます＋きれない = số lượng quá nhiều nên không thể làm hết xuể."]
      }
    ]
  },
  {
    id: "g2-5-1",
    week: 2, day: 5, dayTitle: "Bắt đầu – dở dang",
    pattern: "〜かけ／〜かける",
    meaning: "đang làm dở…, mới một nửa / suýt…",
    form: "Vます（bỏ ます）＋ かける／かけだ／かけのN",
    note: "Diễn tả hành động đã bắt đầu được một phần nhưng chưa hoàn thành mà tạm dừng giữa chừng (飲みかけのジュース = nước trái cây uống dở), hoặc một sự việc suýt chút nữa thì xảy ra (溺れかける = suýt chết đuối, 忘れかける = suýt quên). Khi bổ nghĩa danh từ rất hay dùng dạng 〜かけのN. Khác 〜っぱなし ở chỗ 〜かけ chỉ miêu tả khách quan trạng thái chưa xong, không hàm ý phê phán.",
    examples: [
      { jp: "机の上に読みかけの小説が開いたまま置いてある。", vi: "Trên bàn có cuốn tiểu thuyết đang đọc dở vẫn để mở nguyên." },
      { jp: "彼は何か言いかけて、急に口を閉じてしまった。", vi: "Anh ấy định nói điều gì đó dở rồi bỗng ngậm miệng lại." },
      { jp: "凍った道で足を滑らせて、危うく転びかけた。", vi: "Tôi bị trượt chân trên mặt đường đóng băng, suýt chút nữa thì ngã." }
    ],
    quiz: [
      {
        q: "冷蔵庫の中に（　　）のケーキが入っているよ。",
        options: ["食べかけ", "食べきり", "食べだし", "食べるかけ"],
        answer: 0,
        explain: "Chiếc bánh kem đang ăn dở để trong tủ lạnh → Vます＋かけのN（食べかけのケーキ）.",
        why: ["Đúng: 食べる → 食べ＋かけのケーキ = chiếc bánh đang ăn dở.", "Sai: 〜きる không dùng dạng 食べきりのケーキ（nếu ăn hết rồi thì không còn bánh trong tủ lạnh）.", "Sai: 食べだし không dùng làm danh từ bổ nghĩa đồ ăn dở dang như vậy.", "Sai: かけ phải nối với gốc Vます（食べ）, không nối với Vる（食べる）."]
      },
      {
        q: "忙しすぎて、大切な結婚記念日を（　　）焦った。",
        options: ["忘れきって", "忘れっぱなしで", "忘れかけて", "忘れたとたん"],
        answer: 2,
        explain: "Bận quá nên suýt quên mất ngày kỷ niệm cưới quan trọng làm một phen hết hồn → 忘れかけて.",
        why: ["Sai: 忘れきって = đã quên sạch sành sanh, không hợp sắc thái “suýt quên nên kịp giật mình”.", "Sai: 忘れっぱなし không dùng cho phản xạ suýt quên một ngày kỷ niệm.", "Đúng: 忘れかける = suýt quên, mém quên.", "Sai: 忘れたとたん = vừa quên xong thì lập tức…, không tự nhiên về nghĩa."]
      }
    ]
  },
  {
    id: "g2-5-2",
    week: 2, day: 5, dayTitle: "Bắt đầu – dở dang",
    pattern: "〜だす",
    meaning: "bắt đầu…, bật…, đổ… (thường bất ngờ, đột ngột)",
    form: "Vます（bỏ ます）＋ だす",
    note: "Diễn tả một hành động hoặc hiện tượng tự nhiên bất ngờ phát sinh (降りだす = đổ mưa, 泣きだす = bật khóc, 走りだす = vụt chạy). Khác với 〜はじめる dùng cho việc bắt đầu theo kế hoạch hay trình tự thông thường, 〜だす nhấn mạnh tính bộc phát ngoài dự tính nên không dùng trong câu mệnh lệnh hay rủ rê (×さあ、食べだそう → 食べはじめよう).",
    examples: [
      { jp: "さっきまで青空だったのに、急に大粒の雨が降りだした。", vi: "Vừa nãy trời còn xanh trong thế mà đột nhiên mưa nặng hạt đổ xuống." },
      { jp: "彼の冗談がおかしくて、会場のみんなが一斉に笑いだした。", vi: "Câu nói đùa của anh ấy buồn cười quá khiến mọi người trong hội trường đồng loạt bật cười." },
      { jp: "ベルが鳴ると、生徒たちは一斉に校庭へ駆けだした。", vi: "Chuông vừa reo là đám học sinh đồng loạt ùa chạy ra sân trường." }
    ],
    quiz: [
      {
        q: "冷たい風が吹いてきたと思ったら、急に雪が（　　）。",
        options: ["降りきった", "降りっぱなしだ", "降るばかりだ", "降りだした"],
        answer: 3,
        explain: "Vừa thấy gió lạnh thổi tới thì đột nhiên tuyết bắt đầu rơi → 降りだした.",
        why: ["Sai: 降りきった = rơi hết sạch, không dùng cho hiện tượng tuyết bắt đầu rơi.", "Sai: 降りっぱなしだ = cứ rơi suốt không dứt, không khớp với bước chuyển đột ngột 「急に」.", "Sai: 降るばかりだ không diễn tả khoảnh khắc hiện tượng tự nhiên bất ngờ bắt đầu.", "Đúng: Vます＋だす diễn tả hiện tượng tự nhiên đột ngột bắt đầu xảy ra."]
      },
      {
        q: "赤ちゃんの顔を見ていた女の子が、突然わっと泣き（　　）。",
        options: ["きった", "だした", "っぱなしだ", "おわった"],
        answer: 1,
        explain: "Cô bé đột nhiên òa lên bật khóc（突然わっと）→ 泣きだした.",
        why: ["Sai: 泣ききった không đi với 「突然わっと」（bất thần òa lên）.", "Đúng: 泣きだした = đột ngột bật khóc.", "Sai: っぱなしだ chỉ trạng thái bỏ mặc kéo dài, không đi với 「突然わっと」.", "Sai: 泣きおわった = khóc xong rồi, trái ngược với tiếng òa khóc 「わっと」."]
      }
    ]
  },
  {
    id: "g2-5-3",
    week: 2, day: 5, dayTitle: "Bắt đầu – dở dang",
    pattern: "〜(よ)うとする",
    meaning: "định…, chuẩn bị… / cố gắng…",
    form: "Vよう（thể ý chí）＋ とする",
    note: "Có hai cách dùng quan trọng: (1) 〜(よ)うとしたとき／ところ chỉ thời điểm ngay trước khi thực hiện một hành động (出かけようとしたとき = đúng lúc định đi ra ngoài); (2) 〜(よ)うとしている／〜(よ)うとしない diễn tả nỗ lực cố gắng làm gì, hoặc thái độ ngoan cố nhất quyết không chịu làm (謝ろうとしない = chẳng chịu xin lỗi). Khi chủ ngữ là sự vật vô tri, 〜(よ)うとしている chỉ việc sắp sửa diễn ra ngay trước mắt.",
    examples: [
      { jp: "ちょうど靴を履いて出かけようとしたとき、母に呼び止められた。", vi: "Đúng lúc tôi vừa xỏ giày định bước ra ngoài thì bị mẹ gọi giữ lại." },
      { jp: "何度説明しても、彼はこちらの意見を聞こうとしない。", vi: "Dù giải thích bao nhiêu lần, anh ta vẫn nhất quyết không chịu lắng nghe ý kiến bên này." },
      { jp: "ひな鳥が必死に飛び立とうとしている姿を静かに見守った。", vi: "Tôi lặng lẽ dõi theo hình ảnh chú chim non đang cố hết sức để bay lên." }
    ],
    quiz: [
      {
        q: "シャワーを（　　）としたとき、宅配便のチャイムが鳴った。",
        options: ["浴びる", "浴びた", "浴びよう", "浴び"],
        answer: 2,
        explain: "Mẫu “đúng lúc vừa định…” dùng thể ý chí Vよう＋としたとき. 浴びる（nhóm 2）→ 浴びよう.",
        why: ["Sai: 〜とする chỉ hành động sắp làm phải nối với thể ý chí Vよう, không nối với Vる.", "Sai: 浴びたとしたとき sai cấu trúc ngữ pháp.", "Đúng: 浴びようとしたとき = đúng lúc vừa định đi tắm thì….", "Sai: gốc Vます（浴び）không nối được với としたとき."]
      },
      {
        q: "弟は漫画に夢中で、声をかけても顔を上げ（　　）。",
        options: ["ようとしない", "かけない", "っぱなしだ", "ださない"],
        answer: 0,
        explain: "Mải đọc truyện tranh đến mức gọi cũng chẳng thèm ngẩng mặt lên → 上げようとしない.",
        why: ["Đúng: Vようとしない（上げる → 上げようとしない）diễn tả thái độ không hề có ý làm / chẳng chịu làm.", "Sai: 上げかけない không dùng để chỉ thái độ thờ ơ không phản ứng.", "Sai: 上げっぱなしだ = cứ ngẩng mặt suốt, trái nghĩa với việc cắm đầu đọc truyện.", "Sai: 上げださない không tự nhiên để mô tả thái độ phớt lờ."]
      }
    ]
  },

  // ===================== TUẦN 3: Mục đích, nguyên nhân, kết quả =====================
  {
    id: "g3-1-1",
    week: 3, day: 1, dayTitle: "Mục đích",
    pattern: "〜ように（mục đích）",
    meaning: "để…, sao cho… (hướng tới trạng thái / khả năng / việc không xảy ra)",
    form: "Vる（động từ khả năng / phi ý chí）＋ ように ／ Vない ＋ ように",
    note: "Dùng để nêu mục đích khi vế trước là trạng thái không thể tự quyết định trực tiếp bằng ý chí: động từ khả năng (聞こえる, 話せる), tự động từ (治る, わかる) hoặc dạng phủ định Vない (忘れない, 遅れない). Khác với 〜ために (đi với động từ có ý chí và bắt buộc cùng chủ ngữ), 〜ように dùng được cả khi chủ ngữ hai vế khác nhau.",
    examples: [
      { jp: "後ろの席の人にもよく聞こえるように、マイクを使って話した。", vi: "Tôi đã dùng micro nói để người ngồi hàng ghế sau cũng có thể nghe rõ." },
      { jp: "終電に乗り遅れないように、少し早めに店を出よう。", vi: "Để không bị trễ chuyến tàu cuối, chúng ta rời quán sớm một chút nhé." },
      { jp: "風邪が早く治るように、今夜は暖かくして休んでください。", vi: "Để mau khỏi cảm, tối nay bạn hãy giữ ấm rồi nghỉ ngơi nhé." }
    ],
    quiz: [
      {
        q: "大事な予定を（　　）ように、カレンダーに赤で丸をつけた。",
        options: ["忘れた", "忘れない", "忘れよう", "忘れて"],
        answer: 1,
        explain: "Mục đích phòng tránh “để không quên lịch hẹn quan trọng” → Vないように.",
        why: ["Sai: Vたように mang nghĩa so sánh ví von（“như thể đã quên”）, không chỉ mục đích.", "Đúng: Vないように = để không… (mục đích phòng ngừa).", "Sai: ように chỉ mục đích không nối với thể ý chí Vよう.", "Sai: ように không nối với thể Vて."]
      },
      {
        q: "日本語がもっと自然に話せる（　　）、毎日発音の練習をしている。",
        options: ["ために", "ことに", "せいで", "ように"],
        answer: 3,
        explain: "話せる là động từ thể khả năng（trạng thái năng lực, phi ý chí）nên chỉ mục đích phải dùng ように, không dùng ために.",
        why: ["Sai: 〜ために chỉ mục đích đi với động từ ý chí（話す）, không đi với động từ khả năng（話せる）.", "Sai: 〜ことに không mang nghĩa mục đích “để…”.", "Sai: 〜せいで chỉ nguyên nhân gây kết quả xấu（“tại vì…”）, sai nghĩa.", "Đúng: động từ khả năng 話せる ＋ ように = để có thể nói tiếng Nhật tự nhiên hơn."]
      }
    ]
  },
  {
    id: "g3-1-2",
    week: 3, day: 1, dayTitle: "Mục đích",
    pattern: "〜ために（mục đích）",
    meaning: "để…, vì… (mục đích chủ động hoặc vì lợi ích của ai/cái gì)",
    form: "Vる（động từ có ý chí）＋ ために ／ Nの ＋ ために",
    note: "Diễn tả mục tiêu rõ ràng mà chủ ngữ chủ động hướng tới và hành động để đạt được. Khi đi với động từ, động từ phía trước phải là động từ có ý chí ở dạng từ điển (留学する, 店を開く) và hai vế phải cùng một chủ ngữ. Danh từ nối bằng の (家族のために = vì gia đình, 健康のために = vì sức khỏe). Lưu ý 〜ために đi sau Vた／tính từ thì lại mang nghĩa nguyên nhân chứ không phải mục đích.",
    examples: [
      { jp: "将来自分の店を開くために、毎月少しずつ貯金している。", vi: "Để sau này mở cửa hàng của riêng mình, mỗi tháng tôi đều tiết kiệm từng chút một." },
      { jp: "健康のために、エレベーターではなく階段を使うようにしている。", vi: "Vì sức khỏe, tôi cố gắng dùng cầu thang bộ thay vì thang máy." },
      { jp: "志望校に合格するために、夏休みも毎日図書館で勉強した。", vi: "Để đỗ vào trường nguyện vọng, suốt kỳ nghỉ hè ngày nào tôi cũng học ở thư viện." }
    ],
    quiz: [
      {
        q: "新しいバイクを買う（　　）、先月からアルバイトを増やした。",
        options: ["ために", "ように", "おかげで", "みたいに"],
        answer: 0,
        explain: "買う là động từ có ý chí và cùng chủ ngữ với アルバイトを増やした → mục đích chủ động dùng Vるために.",
        why: ["Đúng: động từ ý chí 買う ＋ ために = để mua xe máy mới（cùng chủ ngữ）.", "Sai: 〜ように chỉ mục đích đi với động từ khả năng/phi ý chí hoặc Vない, không đi trực tiếp với 買う.", "Sai: 〜おかげで = nhờ vào…（nguyên nhân tốt đã xảy ra）, không chỉ mục đích tương lai.", "Sai: 〜みたいに = giống như…, hoàn toàn sai nghĩa."]
      },
      {
        q: "家族の（　　）、父はどんなに忙しくても休日は時間を作ってくれる。",
        options: ["ように", "せいに", "ために", "たびに"],
        answer: 2,
        explain: "“Vì gia đình” → danh từ nối với ために qua trợ từ の: 家族のために.",
        why: ["Sai: 家族のように = giống như gia đình, không hợp với ý người cha dành thời gian vì gia đình mình.", "Sai: 〜のせいに（する）= đổ lỗi cho…, sai cả cấu trúc lẫn ý nghĩa.", "Đúng: Nのために = vì lợi ích của N.", "Sai: 家族のたびに vô nghĩa vì 家族 không phải sự kiện lặp lại."]
      }
    ]
  },
  {
    id: "g3-1-3",
    week: 3, day: 1, dayTitle: "Mục đích",
    pattern: "〜ように言う／頼む",
    meaning: "nói / bảo / nhờ / nhắc nhở ai làm (hoặc không làm) gì",
    form: "Vる／Vない ＋ ように（と）＋ 言う／頼む／伝える／注意する",
    note: "Dùng để tường thuật gián tiếp một lời yêu cầu, mệnh lệnh, nhờ vả hoặc khuyên nhủ (thay cho cách trích dẫn trực tiếp 「〜てください」と言う). Khác với 〜ように chỉ mục đích (đi với động từ phi ý chí), mẫu truyền đạt này đi với động từ có ý chí vì đó là hành động mà người nghe được yêu cầu làm. Có thể thêm と thành 〜ようにと言う／頼む.",
    examples: [
      { jp: "医者に、しばらく激しい運動はしないように言われた。", vi: "Tôi được bác sĩ dặn là tạm thời không được vận động mạnh." },
      { jp: "佐藤さんに、明日は九時までに会議室へ来るように伝えてください。", vi: "Xin hãy nhắn lại với anh Sato là ngày mai đến phòng họp trước chín giờ nhé." },
      { jp: "廊下を走らないように、先生が生徒たちに注意した。", vi: "Giáo viên đã nhắc nhở học sinh không được chạy ngoài hành lang." }
    ],
    quiz: [
      {
        q: "母から、夜遅く一人で出歩かない（　　）注意された。",
        options: ["ために", "ことに", "ように", "ばかりに"],
        answer: 2,
        explain: "Tường thuật gián tiếp nội dung lời nhắc nhở “đừng đi ra ngoài một mình lúc khuya” → Vないように注意された.",
        why: ["Sai: 〜ために không dùng để dẫn lời nhắc nhở gián tiếp trước 注意された.", "Sai: 〜ことに không kết hợp với 注意する để truyền đạt yêu cầu.", "Đúng: Vないように＋注意する = nhắc nhở ai không được làm gì.", "Sai: 〜ばかりに chỉ nguyên nhân dẫn đến hậu quả đáng tiếc, không truyền đạt lời nói."]
      },
      {
        q: "後輩に、配布資料をもう一度確認（　　）頼んだ。",
        options: ["しように", "するように", "するために", "したように"],
        answer: 1,
        explain: "Nhờ đàn em kiểm tra lại tài liệu phát tay một lần nữa (trích dẫn gián tiếp lời nhờ) → Vるように頼んだ.",
        why: ["Sai: ように phải nối với thể từ điển する, không nối với gốc Vます（し）.", "Đúng: Vるように＋頼む = nhờ ai thực hiện việc gì.", "Sai: するために chỉ mục đích của chính người nói, không phải nội dung hành động nhờ đàn em làm.", "Sai: したように ở thì quá khứ（“giống như đã kiểm tra”）, không dùng cho lời nhờ làm việc sắp tới."]
      }
    ]
  },
  {
    id: "g3-2-1",
    week: 3, day: 2, dayTitle: "Nguyên nhân",
    pattern: "〜おかげで",
    meaning: "nhờ có…, nhờ vào… (mang lại kết quả tốt)",
    form: "Vる／Vた／Vない ＋ おかげで; Aい ＋ おかげで; Aな ＋ おかげで; Nの ＋ おかげで",
    note: "Diễn tả nguyên nhân đem lại một kết quả thuận lợi, tốt đẹp, luôn kèm sắc thái biết ơn hoặc nhẹ nhõm vui mừng (cuối câu dùng 〜おかげだ). Trái nghĩa trực tiếp với 〜せいで (dùng cho kết quả xấu). Trong hội thoại đôi khi có cách nói mỉa mai với kết quả xấu, nhưng trong chuẩn ngữ pháp N3 thì 〜おかげで luôn đi với kết quả tích cực.",
    examples: [
      { jp: "最後まで励ましてくれた先生のおかげで、試験に合格できました。", vi: "Nhờ có thầy cô động viên đến phút cuối mà tôi đã đỗ kỳ thi." },
      { jp: "家の近くにバス停ができたおかげで、通勤がとても楽になった。", vi: "Nhờ có trạm xe buýt mới mở gần nhà nên việc đi làm trở nên nhàn hơn hẳn." },
      { jp: "空気が澄んでいたおかげで、遠くの山まではっきり見渡せた。", vi: "Nhờ không khí trong lành nên có thể phóng tầm mắt nhìn rõ tận dãy núi phía xa." }
    ],
    quiz: [
      {
        q: "いつもより早く家を出た（　　）、電車の遅れに影響されずに済んだ。",
        options: ["おかげで", "せいで", "くせに", "ばかりに"],
        answer: 0,
        explain: "Kết quả may mắn “không bị ảnh hưởng bởi việc tàu trễ” là nhờ ra khỏi nhà sớm → Vた＋おかげで.",
        why: ["Đúng: 〜おかげで nêu nguyên nhân đưa tới kết quả tích cực, thuận lợi.", "Sai: 〜せいで chỉ dùng khi kết quả ở vế sau là điều tiêu cực, thiệt hại.", "Sai: 〜くせに = mặc dù… thế mà lại…（trách móc）, sai hoàn toàn về nghĩa.", "Sai: 〜ばかりに = chỉ tại vì… mà chịu hậu quả xấu, không đi với kết quả may mắn."]
      },
      {
        q: "イベントが無事に終わったのは、スタッフ全員の協力（　　）です。",
        options: ["のせい", "のまま", "のついで", "のおかげ"],
        answer: 3,
        explain: "Sự kiện kết thúc tốt đẹp là nhờ sự hợp tác của toàn bộ nhân viên (bày tỏ lòng cảm kích) → Nのおかげです.",
        why: ["Sai: のせい dùng để đổ lỗi cho thất bại, mâu thuẫn với 「無事に終わった」.", "Sai: のまま = giữ nguyên trạng thái, không giải thích nguyên nhân thành công.", "Sai: のついで = nhân tiện, không làm vị ngữ chỉ lý do.", "Đúng: Nのおかげです = là nhờ vào công sức / sự giúp đỡ của N."]
      }
    ]
  },
  {
    id: "g3-2-2",
    week: 3, day: 2, dayTitle: "Nguyên nhân",
    pattern: "〜せいで",
    meaning: "tại vì…, do… (dẫn đến kết quả xấu)",
    form: "Vる／Vた／Vない ＋ せいで; Aい ＋ せいで; Aな ＋ せいで; Nの ＋ せいで",
    note: "Diễn tả nguyên nhân gây ra kết quả không mong muốn, thất bại hoặc phiền toái, kèm sắc thái đổ lỗi, phàn nàn hay hối tiếc (cuối câu là 〜せいだ; cụm 〜のせいにする = đổ lỗi cho…). Khi người nói suy đoán nguyên nhân xấu nhưng chưa chắc chắn hoàn toàn thì dùng 〜せいか (“không biết có phải tại… không mà…”). Không dùng khi vế sau là kết quả tốt.",
    examples: [
      { jp: "昨日夜遅くまで起きていたせいで、今日は朝からひどく眠い。", vi: "Tại hôm qua thức tới tận khuya nên hôm nay từ sáng tôi đã buồn ngủ kinh khủng." },
      { jp: "大雪のせいで高速道路が通行止めになり、到着が遅れた。", vi: "Do tuyết rơi dày nên đường cao tốc bị cấm lưu thông, làm việc đến nơi bị trễ." },
      { jp: "自分のミスをすぐ他人のせいにする人は信頼されない。", vi: "Người hơi một chút là đổ lỗi sai sót của mình cho người khác thì sẽ không được tin tưởng." }
    ],
    quiz: [
      {
        q: "隣の部屋がうるさかった（　　）、昨夜はほとんど眠れなかった。",
        options: ["おかげで", "せいで", "ように", "ついでに"],
        answer: 1,
        explain: "Hậu quả xấu “hầu như không ngủ được” là tại phòng bên cạnh ồn ào → Aかった＋せいで.",
        why: ["Sai: 〜おかげで dùng cho kết quả tốt đẹp, trái ngược với việc mất ngủ cả đêm.", "Đúng: 〜せいで chỉ nguyên nhân gây ra hậu quả tiêu cực, khó chịu.", "Sai: 〜ように không nối sau quá khứ うるさかった để chỉ nguyên nhân.", "Sai: 〜ついでに = nhân tiện làm thêm việc phụ, sai cấu trúc và nghĩa."]
      },
      {
        q: "気温が急に下がった（　　）、今週は風邪をひく人が増えている。",
        options: ["おかげか", "ついでか", "せいか", "たびか"],
        answer: 2,
        explain: "Hiện tượng không tốt “nhiều người bị cảm” + suy đoán nguyên nhân nhẹ nhàng → Vた＋せいか.",
        why: ["Sai: おかげ đi với kết quả tích cực, không dùng cho việc nhiều người mắc bệnh.", "Sai: ついで không kết hợp với か để suy đoán nguyên nhân.", "Đúng: 〜せいか = có lẽ tại… mà（suy đoán nguyên nhân của một kết quả xấu）.", "Sai: たびか không tồn tại với chức năng chỉ nguyên nhân."]
      }
    ]
  },
  {
    id: "g3-2-3",
    week: 3, day: 2, dayTitle: "Nguyên nhân",
    pattern: "〜によって",
    meaning: "do… (nguyên nhân) / bằng… (phương tiện) / tùy theo… (sự khác nhau)",
    form: "N ＋ によって ／ N1 ＋ による ＋ N2（nhấn mạnh trường hợp cá biệt: 〜によっては）",
    note: "Đi sau danh từ với ba nghĩa cốt lõi ở N3: (1) nguyên nhân khách quan của tai nạn, biến đổi xã hội/tự nhiên (台風によって被害が出る); (2) phương tiện, cách thức thực hiện (話し合いによって解決する); (3) sự khác biệt tùy từng đối tượng (人によって考え方が違う; 〜によっては = tùy nơi/tùy người có trường hợp…). Khi bổ nghĩa cho danh từ phía sau thì đổi thành N1によるN2.",
    examples: [
      { jp: "激しい雨によって、山沿いの道路が一部崩れてしまった。", vi: "Do mưa dữ dội nên con đường ven núi đã bị sạt lở một phần." },
      { jp: "働き方や価値観は人によって違うから、押しつけてはいけない。", vi: "Cách làm việc và quan niệm sống tùy mỗi người mỗi khác nên không được áp đặt." },
      { jp: "インターネットの普及による生活スタイルの変化は非常に大きい。", vi: "Sự thay đổi lối sống do sự phổ cập của Internet là vô cùng lớn." }
    ],
    quiz: [
      {
        q: "挨拶の仕方や食事のマナーは国（　　）さまざまだ。",
        options: ["について", "にとって", "にたいして", "によって"],
        answer: 3,
        explain: "Cách chào hỏi và phép tắc ăn uống “tùy theo từng quốc gia mà đa dạng khác nhau” → Nによって＋さまざまだ／違う.",
        why: ["Sai: 〜について = về chủ đề…, không mang nghĩa “tùy theo từng nước mà khác nhau”.", "Sai: 〜にとって = đối với…（nêu lập trường đánh giá）, không đi với さまざまだ.", "Sai: 〜にたいして = hướng tới / đối lập với, không chỉ sự biến thiên theo từng đối tượng.", "Đúng: Nによって＋違う／さまざまだ = tùy theo N mà mỗi nơi mỗi khác."]
      },
      {
        q: "不注意（　　）事故をなくすため、作業前の確認を徹底している。",
        options: ["による", "によって", "のおかげの", "についでの"],
        answer: 0,
        explain: "Bổ nghĩa trực tiếp cho danh từ 事故（“tai nạn do bất cẩn”）→ dạng định ngữ N1によるN2.",
        why: ["Đúng: N1によるN2 bổ nghĩa trực tiếp cho danh từ 事故.", "Sai: によって bổ nghĩa cho động từ/vị ngữ, không đứng trực tiếp trước danh từ 事故.", "Sai: おかげ chỉ kết quả tốt, không bao giờ dùng cho 事故（tai nạn）.", "Sai: についでの không tồn tại trong ngữ pháp tiếng Nhật."]
      }
    ]
  },
  {
    id: "g3-3-1",
    week: 3, day: 3, dayTitle: "Quyết định & thay đổi",
    pattern: "〜ことにする",
    meaning: "quyết định sẽ… (do bản thân chủ động chọn)",
    form: "Vる／Vない ＋ ことにする（duy trì thành quy tắc cá nhân: 〜ことにしている）",
    note: "Diễn tả quyết định xuất phát từ ý chí chủ quan của chính người nói hoặc chủ ngữ (留学することにした). Khi chia ở dạng 〜ことにしている, mẫu này diễn tả một nguyên tắc hoặc thói quen có chủ ý mà người nói tự đặt ra và duy trì đều đặn (毎日歩くことにしている). Phân biệt với 〜ことになる là quyết định khách quan từ bên ngoài đưa tới.",
    examples: [
      { jp: "体のことを考えて、今日からエレベーターは使わないことにした。", vi: "Nghĩ cho sức khỏe, tôi đã quyết định từ hôm nay sẽ không dùng thang máy nữa." },
      { jp: "ずいぶん迷ったけれど、やはり大学院へ進学することにします。", vi: "Dù đã phân vân rất nhiều, cuối cùng tôi quyết định vẫn sẽ học lên cao học." },
      { jp: "寝る一時間前からはスマホの画面を見ないことにしている。", vi: "Tôi tự đặt thói quen là không nhìn màn hình điện thoại từ một tiếng trước khi đi ngủ." }
    ],
    quiz: [
      {
        q: "家族とも相談した結果、来年新しい仕事に挑戦する（　　）。",
        options: ["ようにした", "ことになった", "ことにした", "ようになった"],
        answer: 2,
        explain: "Sau khi bàn bạc và tự suy nghĩ thì bản thân chủ động đưa ra quyết định thử sức công việc mới → Vることにした.",
        why: ["Sai: 〜ようにする chỉ sự cố gắng điều chỉnh thói quen/trạng thái, không dùng cho quyết định lớn một lần.", "Sai: 〜ことになった nghiêng về việc được tổ chức/hoàn cảnh sắp đặt, không thể hiện quyết tâm tự chọn 「挑戦する」.", "Đúng: Vることにした = tự mình quyết định sẽ làm gì.", "Sai: 〜ようになった chỉ sự biến đổi năng lực hoặc thói quen tự nhiên, không chỉ quyết định."]
      },
      {
        q: "私は健康のため、毎朝起きたらコップ一杯の水を飲む（　　）。",
        options: ["ことになった", "ことにしている", "ようになる", "ことにするだろう"],
        answer: 1,
        explain: "Thói quen chủ động do chính bản thân đặt ra và thực hiện hằng sáng（毎朝）→ Vることにしている.",
        why: ["Sai: ことになった là một quyết định khách quan vừa xảy ra, không chỉ thói quen tự duy trì mỗi sáng.", "Đúng: Vることにしている = tự quy định và duy trì thói quen đều đặn.", "Sai: ようになる không mô tả thói quen có chủ ý đang duy trì ở hiện tại.", "Sai: ことにするだろう（suy đoán）không dùng cho nguyên tắc sinh hoạt của chính bản thân."]
      }
    ]
  },
  {
    id: "g3-3-2",
    week: 3, day: 3, dayTitle: "Quyết định & thay đổi",
    pattern: "〜ことになる",
    meaning: "được quyết định là…, thế là sẽ… (quyết định khách quan / quy định)",
    form: "Vる／Vない ＋ ことになる（nội quy, lịch trình ấn định sẵn: 〜ことになっている）",
    note: "Diễn tả kết quả hoặc quyết định được đưa ra bởi tập thể, cấp trên, quy định hoặc hoàn cảnh khách quan, không phụ thuộc riêng ý muốn cá nhân (転勤することになった). Người Nhật cũng hay dùng 〜ことになりました để thông báo khiêm tốn, nhẹ nhàng về chuyện trọng đại của mình (結婚することになりました). Dạng 〜ことになっている dùng để nêu nội quy, luật lệ hoặc kế hoạch đã ấn định.",
    examples: [
      { jp: "本社の決定で、来月から名古屋の支社で働くことになった。", vi: "Theo quyết định của trụ sở chính, từ tháng sau tôi sẽ làm việc ở chi nhánh Nagoya." },
      { jp: "このマンションでは、ペットを飼ってはいけないことになっている。", vi: "Ở khu chung cư này có quy định là không được nuôi thú cưng." },
      { jp: "話し合いの結果、文化祭の司会は田中さんが担当することになりました。", vi: "Kết quả sau khi bàn bạc là anh Tanaka được giao phụ trách dẫn chương trình lễ hội văn hóa." }
    ],
    quiz: [
      {
        q: "台風が近づいているため、明日の運動会は延期する（　　）。",
        options: ["ことにした", "ことになった", "ようにした", "ことにしている"],
        answer: 1,
        explain: "Do bão tiến gần nên hội thao ngày mai được quyết định hoãn lại（quyết định chung của ban tổ chức/nhà trường）→ 延期することになった.",
        why: ["Sai: ことにした là quyết định cá nhân của riêng người nói, không tự nhiên khi thông báo lịch chung của hội thao.", "Đúng: 〜ことになった diễn tả quyết định khách quan do tập thể hoặc hoàn cảnh đưa tới.", "Sai: ようにした = cố gắng sao cho…, sai cách dùng với 延期する.", "Sai: ことにしている chỉ thói quen lặp lại, không dùng cho sự việc cụ thể ngày mai."]
      },
      {
        q: "この図書館では、借りた本は二週間以内に返す（　　）。",
        options: ["ことにしている", "ことにした", "ようになった", "ことになっている"],
        answer: 3,
        explain: "Nội quy của thư viện đã được quy định sẵn（“sách mượn phải trả trong vòng hai tuần”）→ Vることになっている.",
        why: ["Sai: ことにしている là thói quen cá nhân tự đặt ra, không dùng cho nội quy chung của thư viện.", "Sai: ことにした là quyết định cá nhân vừa mới đưa ra.", "Sai: ようになった chỉ sự biến đổi trạng thái so với trước kia, không phải cách nêu quy định hiện hành.", "Đúng: Vることになっている diễn tả nội quy, quy tắc hoặc luật lệ đã được ấn định."]
      }
    ]
  },
  {
    id: "g3-3-3",
    week: 3, day: 3, dayTitle: "Quyết định & thay đổi",
    pattern: "〜ようになる",
    meaning: "trở nên (có thể)…, bắt đầu (hình thành thói quen)…",
    form: "Vる（khả năng / thói quen）＋ ようになる ／ Vない ＋ ようになる（hay rút thành 〜なくなる）",
    note: "Diễn tả sự chuyển biến dần dần về năng lực, trạng thái hoặc thói quen: từ chỗ trước kia chưa thể / không làm, nay đã có thể / thường xuyên làm (泳げるようになった, 自炊するようになった). Khác 〜ことになる (một quyết định hay quy tắc được ấn định), 〜ようになる nhấn mạnh quá trình thay đổi theo thời gian. Khi đi với khả năng, bắt buộc dùng 〜ようになる chứ không dùng 〜ことになる.",
    examples: [
      { jp: "毎日練習したおかげで、字幕なしで日本のドラマがわかるようになった。", vi: "Nhờ luyện tập mỗi ngày mà tôi đã có thể hiểu phim truyền hình Nhật không cần phụ đề." },
      { jp: "一人暮らしを始めてから、自分で弁当を作るようになった。", vi: "Từ khi bắt đầu sống một mình, tôi đã hình thành thói quen tự làm cơm hộp." },
      { jp: "手術をしてから、祖母は一人で近所を歩けるようになった。", vi: "Sau khi phẫu thuật, bà tôi đã có thể tự đi bộ quanh xóm một mình." }
    ],
    quiz: [
      {
        q: "半年間教室に通って、やっとピアノで好きな曲が弾ける（　　）。",
        options: ["ようになった", "ことになった", "ことにした", "ようにした"],
        answer: 0,
        explain: "Sự tiến bộ về năng lực từ chưa đàn được sang đàn được bản nhạc yêu thích（弾ける）→ Vるようになった.",
        why: ["Đúng: động từ khả năng 弾ける ＋ ようになった = đã trở nên có thể đàn được.", "Sai: ことになった chỉ quyết định/sắp xếp khách quan, không diễn tả sự thay đổi năng lực.", "Sai: ことにした là quyết định ý chí, không nối với động từ khả năng 弾ける.", "Sai: ようにした = cố gắng làm sao cho…, không đi với động từ khả năng kèm 「やっと」."]
      },
      {
        q: "体調を崩してから、父は夜遅くにお酒をあまり（　　）ようになった。",
        options: ["飲めない", "飲んだ", "飲まない", "飲もう"],
        answer: 2,
        explain: "Sự thay đổi thói quen sinh hoạt sau đợt ốm: bố trở nên ít uống rượu khuya hơn trước → あまり飲まないようになった.",
        why: ["Sai: あまり飲めないようになった nói về mất khả năng uống, kém tự nhiên hơn việc thay đổi thói quen sinh hoạt vào đêm khuya.", "Sai: ようになる không nối với thể quá khứ Vた（飲んだ）.", "Đúng: あまり＋Vないようになった = chuyển sang trạng thái/thói quen ít làm việc gì hơn trước.", "Sai: ようになる không nối với thể ý chí Vよう."]
      }
    ]
  },
  {
    id: "g3-4-1",
    week: 3, day: 4, dayTitle: "わけ",
    pattern: "〜わけだ",
    meaning: "thảo nào mà…, hèn gì…, tức là… (kết luận hợp lý)",
    form: "Thể thông thường（Aな → な／である）＋ わけだ",
    note: "Diễn tả kết luận tất yếu, hợp logic rút ra từ thông tin hoặc sự thật vừa biết: (1) “thảo nào / hèn gì!” khi ngộ ra nguyên nhân của điều mình thắc mắc, rất hay đi kèm どうりで hoặc なるほど; (2) diễn đạt lại một sự thật theo góc nhìn khác (“tức là…”, 例: 5割引きなら半額で買えるわけだ). Không dùng cho phỏng đoán mơ hồ không có căn cứ rõ ràng.",
    examples: [
      { jp: "彼はフランスに六年も住んでいたそうだ。どうりでフランス語が流暢なわけだ。", vi: "Nghe nói anh ấy từng sống ở Pháp tới sáu năm. Thảo nào mà tiếng Pháp trôi chảy thế." },
      { jp: "エアコンの設定が暖房になっていたのか。暑いわけだね。", vi: "Hóa ra điều hòa đang để chế độ sưởi à. Hèn gì mà nóng thế." },
      { jp: "一日十個ずつ単語を覚えれば、一か月で三百個覚えられるわけだ。", vi: "Nếu mỗi ngày nhớ mười từ vựng thì tức là trong một tháng sẽ nhớ được ba trăm từ." }
    ],
    quiz: [
      {
        q: "「今日、駅前で祭りがあるんですよ」「なるほど、それで人が多い（　　）ですね。」",
        options: ["わけがない", "はずがない", "わけ", "つもり"],
        answer: 2,
        explain: "Nghe thông tin có lễ hội trước ga liền hiểu ra lý do sao lại đông người（なるほど、それで…）→ 〜わけですね.",
        why: ["Sai: わけがない = làm gì có chuyện đông người, mâu thuẫn với thực tế đang thấy và 「なるほど」.", "Sai: はずがない = chắc chắn không thể nào đông, ngược nghĩa hoàn toàn.", "Đúng: なるほど、それで〜わけだ = à ra thế, thảo nào mà….", "Sai: つもり chỉ ý định chủ quan, không nối sau tính từ 多い."]
      },
      {
        q: "電源コードが抜けていたのか。どうりでスイッチを入れても（　　）わけだ。",
        options: ["動かない", "動く", "動こう", "動いて"],
        answer: 0,
        explain: "Dây nguồn bị tuột ra → thảo nào bật công tắc máy cũng không chạy: どうりで…動かないわけだ.",
        why: ["Đúng: dây điện tuột ra thì kết quả tất yếu là máy không chạy（動かない）＋ わけだ.", "Sai: dây điện tuột mà máy vẫn chạy（動く）là phi logic.", "Sai: わけだ không nối với thể ý chí Vよう.", "Sai: わけだ không nối với thể Vて."]
      }
    ]
  },
  {
    id: "g3-4-2",
    week: 3, day: 4, dayTitle: "わけ",
    pattern: "〜わけではない",
    meaning: "không hẳn là…, đâu phải là… (phủ định một phần)",
    form: "Thể thông thường（Aな → な; N → な／の／である）＋ わけではない（／わけじゃない）",
    note: "Dùng để phủ định một phần hoặc đính chính lại suy diễn cực đoan: sự việc không phải đúng 100% trong mọi trường hợp. Thường đi kèm các từ chỉ mức toàn bộ như みんな, 全部, いつも, 必ずしも (嫌いなわけではない = không hẳn là ghét). Tuyệt đối không nhầm với 〜わけがない là phủ định hoàn toàn 100% (“không đời nào có chuyện đó”).",
    examples: [
      { jp: "甘いお菓子が嫌いなわけではないが、健康のために控えている。", vi: "Không hẳn là tôi ghét bánh kẹo ngọt, nhưng vì sức khỏe nên tôi đang hạn chế." },
      { jp: "値段が高いものが、いつも品質がいいというわけではない。", vi: "Đâu phải cứ món đồ đắt tiền là lúc nào chất lượng cũng tốt." },
      { jp: "日本人だからといって、敬語が全部正しく使えるわけじゃない。", vi: "Đâu phải cứ là người Nhật thì ai cũng dùng đúng hết được kính ngữ." }
    ],
    quiz: [
      {
        q: "彼の意見に反対している（　　）が、もう少し慎重に考えたほうがいいと思う。",
        options: ["わけがない", "わけではない", "わけだ", "しかない"],
        answer: 1,
        explain: "Làm mềm nhận định: “Không hẳn là tôi phản đối ý kiến của anh ấy, nhưng tôi nghĩ nên cân nhắc cẩn trọng thêm chút nữa” → 〜わけではない.",
        why: ["Sai: わけがない = không đời nào tôi phản đối（khẳng định gay gắt 100%）, không hợp giọng điệu dè dặt nêu góp ý ở vế sau.", "Đúng: 〜わけではない = không hẳn là…（phủ định một phần để tránh hiểu lầm）.", "Sai: わけだ = thảo nào / tức là đang phản đối, lệch mạch liên từ 「が」 ở vế sau.", "Sai: しかない nối với động từ nguyên mẫu（反対するしかない）, không nối với 反対している theo nghĩa này."]
      },
      {
        q: "仕事が忙しいといっても、まったく自由な時間が（　　）わけではありません。",
        options: ["ある", "ないの", "なくて", "ない"],
        answer: 3,
        explain: "“Tuy nói công việc bận rộn, nhưng không phải là hoàn toàn không có thời gian tự do” → まったく…ないわけではない.",
        why: ["Sai: まったく đi với khẳng định ある là sai ngữ pháp, và cũng trái nghĩa với 「忙しいといっても」.", "Sai: tính từ ない nối trực tiếp với わけではない, không thêm の ở giữa.", "Sai: わけではない không nối với dạng なくて.", "Đúng: まったく時間がないわけではない = đâu phải là hoàn toàn không có chút thời gian nào."]
      }
    ]
  },
  {
    id: "g3-4-3",
    week: 3, day: 4, dayTitle: "わけ",
    pattern: "〜わけがない",
    meaning: "làm gì có chuyện…, không đời nào…, tuyệt đối không thể…",
    form: "Thể thông thường（Aな → な／である; N → の／である）＋ わけがない（／わけはない）",
    note: "Bày tỏ sự phủ định dứt khoát 100% dựa trên căn cứ, lẽ thường hoặc sự hiểu biết của người nói rằng chuyện đó hoàn toàn vô lý, không thể xảy ra. Tương đương 〜はずがない nhưng 〜わけがない mang giọng khẳng định chủ quan mạnh mẽ hơn trong giao tiếp. Hãy nhớ: 〜わけがない = chắc chắn không (0%), còn 〜わけではない = không hẳn là (vẫn có phần đúng).",
    examples: [
      { jp: "あんなに誠実な彼女が、友達をだますわけがない。", vi: "Một người chân thành như cô ấy thì đời nào có chuyện lừa dối bạn bè." },
      { jp: "ひらがなを覚えたばかりなのに、日本の小説が読めるわけがないよ。", vi: "Mới vừa học thuộc bảng chữ Hiragana thôi thì làm sao mà đọc tiểu thuyết Nhật được chứ." },
      { jp: "こんなに大量の仕事を、一人で今日中に終わらせられるわけはない。", vi: "Khối lượng công việc khổng lồ thế này thì không đời nào một mình làm xong trong hôm nay được." }
    ],
    quiz: [
      {
        q: "新品のスマートフォンが百円で買える（　　）。何か条件があるはずだ。",
        options: ["わけだ", "わけではない", "しかない", "わけがない"],
        answer: 3,
        explain: "Điện thoại thông minh mới tinh mà mua được với giá 100 yên là chuyện vô lý（“ắt hẳn phải có điều kiện ràng buộc gì đó”）→ 〜わけがない.",
        why: ["Sai: わけだ = thảo nào mua được với giá 100 yên, mâu thuẫn với sự hoài nghi ở câu sau.", "Sai: わけではない chỉ phủ định nhẹ một phần, không thể hiện được sự phi lý hoàn toàn của giá 100 yên.", "Sai: 買えるしかない sai ngữ pháp（しかない không đi sau động từ khả năng）.", "Đúng: 〜わけがない = làm gì có chuyện đó（phủ định tuyệt đối 100%）."]
      },
      {
        q: "まだ誰にも発表していない計画なのだから、社外の人が知っている（　　）よ。",
        options: ["わけがない", "わけだ", "ことはない", "せいだ"],
        answer: 0,
        explain: "Kế hoạch còn chưa công bố cho bất kỳ ai thì người ngoài công ty không đời nào biết được → 知っているわけがない.",
        why: ["Đúng: 知っているわけがない = không thể nào có chuyện người ngoài đã biết.", "Sai: わけだ = thảo nào họ biết, trái ngược hoàn toàn với lý do 「まだ誰にも発表していない」.", "Sai: 〜ことはない đi với Vる để khuyên “không cần phải…”, không đi với 知っている.", "Sai: 〜せいだ = là tại vì họ biết, vô nghĩa trong câu này."]
      }
    ]
  },
  {
    id: "g3-5-1",
    week: 3, day: 5, dayTitle: "Cần / không cần",
    pattern: "〜ことはない",
    meaning: "không cần phải…, chẳng việc gì phải…",
    form: "Vる ＋ ことはない（lịch sự: 〜ことはありません）",
    note: "Dùng khi khuyên nhủ, trấn an hoặc nhận xét rằng đối phương không cần thiết phải làm hành động đó, gần nghĩa với 〜必要はない (心配することはない = không cần phải lo đâu). Rất dễ nhầm với Vた＋ことがない (“chưa từng làm bao giờ” — kinh nghiệm) và Vる＋ことがある (“thỉnh thoảng có lúc…”): khi mang nghĩa “không cần thiết”, động từ luôn ở dạng nguyên mẫu Vる và đi với trợ từ は.",
    examples: [
      { jp: "ちょっとした誤解だから、そんなに気にすることはないよ。", vi: "Chỉ là hiểu lầm nhỏ thôi nên cậu không cần phải bận tâm đến thế đâu." },
      { jp: "開演までまだ一時間もあるから、急ぐことはありません。", vi: "Còn tận một tiếng nữa mới tới giờ diễn nên không việc gì phải vội cả." },
      { jp: "君が悪いわけじゃないんだから、君が謝ることはないよ。", vi: "Đâu phải lỗi tại cậu đâu, nên cậu chẳng việc gì phải xin lỗi cả." }
    ],
    quiz: [
      {
        q: "会場までは歩いてすぐだから、わざわざタクシーを呼ぶ（　　）よ。",
        options: ["わけがない", "ことはない", "しかない", "ところだ"],
        answer: 1,
        explain: "Đi bộ một chút là tới hội trường ngay nên “không cần phải mất công gọi taxi” → Vることはない.",
        why: ["Sai: わけがない = không đời nào gọi taxi（phủ định khả năng）, không mang nghĩa khuyên bảo “không cần thiết”.", "Đúng: Vることはない = không cần thiết phải….", "Sai: しかない = đành phải gọi taxi, ngược hoàn toàn với lý do “đi bộ tới ngay” và từ 「わざわざ」.", "Sai: ところだ = chuẩn bị gọi taxi, không hợp với lời khuyên can."]
      },
      {
        q: "最初は誰でも間違えるものだから、一度の失敗で（　　）ことはない。",
        options: ["落ち込んだ", "落ち込んで", "落ち込む", "落ち込もう"],
        answer: 2,
        explain: "Mẫu khuyên “chẳng việc gì phải suy sụp chỉ vì một lần thất bại” dùng động từ nguyên mẫu Vる ＋ ことはない.",
        why: ["Sai: Vた＋ことがない mang nghĩa kinh nghiệm “chưa từng buồn chán bao giờ”, sai ý câu khuyên.", "Sai: ことはない không nối với thể Vて.", "Đúng: Vる＋ことはない = không cần thiết phải buồn bã, nản lòng.", "Sai: ことはない không nối với thể ý chí Vよう."]
      }
    ]
  },
  {
    id: "g3-5-2",
    week: 3, day: 5, dayTitle: "Cần / không cần",
    pattern: "〜しかない",
    meaning: "chỉ còn cách…, đành phải…",
    form: "Vる ＋ しかない（văn viết trang trọng: Vる ＋ ほかない）",
    note: "Diễn tả tình thế không còn bất kỳ phương án lựa chọn nào khác, buộc phải làm cách duy nhất còn lại (待つしかない = đành chờ thôi, 自分でやるしかない = chỉ còn nước tự làm). Có thể thể hiện sự cam chịu trước hoàn cảnh bất đắc dĩ hoặc quyết tâm tiến lên khi không còn đường lùi. Động từ đứng trước luôn ở thể từ điển Vる.",
    examples: [
      { jp: "終バスが行ってしまったから、家まで三十分歩いて帰るしかない。", vi: "Chuyến xe buýt cuối đã chạy mất rồi nên chỉ còn cách đi bộ ba mươi phút về nhà." },
      { jp: "部品がもう作られていないなら、新しい機械に買い替えるしかないね。", vi: "Nếu linh kiện không còn được sản xuất nữa thì đành phải mua đổi sang máy mới thôi." },
      { jp: "試合に出る以上は、自分を信じて全力で戦うしかない。", vi: "Một khi đã ra sân thi đấu thì chỉ còn cách tin vào bản thân và chiến đấu hết sức mình." }
    ],
    quiz: [
      {
        q: "鍵を中に入れたままドアが閉まってしまったので、管理人を呼ぶ（　　）。",
        options: ["しかない", "ことはない", "わけがない", "わけではない"],
        answer: 0,
        explain: "Để quên chìa khóa bên trong mà cửa lại sập khóa mất → không còn cách nào khác ngoài gọi người quản lý: Vるしかない.",
        why: ["Đúng: Vるしかない = chỉ còn cách / đành phải….", "Sai: ことはない = không cần phải gọi quản lý, vô lý khi bị khóa ở ngoài không vào được.", "Sai: わけがない = không đời nào gọi quản lý, phi logic với tình huống cần trợ giúp.", "Sai: わけではない = không hẳn là gọi quản lý, không giải quyết được sự cố ở vế trước."]
      },
      {
        q: "相手のスマホが電源オフになっている以上、折り返しの連絡を（　　）しかない。",
        options: ["待った", "待って", "待とう", "待つ"],
        answer: 3,
        explain: "〜しかない luôn đi sau động từ nguyên mẫu Vる: 待つしかない（đành chờ liên lạc gọi lại）.",
        why: ["Sai: しかない không nối với thể quá khứ Vた.", "Sai: しかない không nối với thể Vて.", "Sai: しかない không nối với thể ý chí Vよう.", "Đúng: Vる＋しかない = chỉ còn cách chờ đợi."]
      }
    ]
  },
  {
    id: "g3-5-3",
    week: 3, day: 5, dayTitle: "Cần / không cần",
    pattern: "〜ないことはない",
    meaning: "không phải là không… (nếu cố / tùy điều kiện thì cũng có thể…)",
    form: "Vない／Aくない／Aじゃない／Nじゃない ＋ ことはない（／こともない）",
    note: "Cấu trúc phủ định kép dùng để khẳng định một cách dè dặt, chừng mực: tuy có khó khăn hoặc không mấy tích cực, nhưng nếu cố gắng hay kèm điều kiện nào đó thì vẫn khả thi (食べられないことはない = không phải là không ăn được; わからないこともない = cũng không phải là không hiểu). Không dùng cho những điều hiển nhiên thuận lợi 100% mà người nói muốn khẳng định hào hứng.",
    examples: [
      { jp: "辛い料理は苦手だが、少しなら食べられないことはない。", vi: "Tôi không giỏi ăn cay, nhưng nếu một chút thôi thì cũng không phải là không ăn được." },
      { jp: "彼が怒る気持ちも、事情を聞けばわからないこともない。", vi: "Tâm trạng tức giận của anh ấy, nếu nghe rõ sự tình thì cũng không phải là không hiểu được." },
      { jp: "駅から少し遠いが、自転車を使えば通えないことはない。", vi: "Tuy hơi xa ga một chút, nhưng nếu đi xe đạp thì cũng không phải là không đi lại được." }
    ],
    quiz: [
      {
        q: "画面に少し傷はあるが、まだ問題なく（　　）ことはないですよ。",
        options: ["使える", "使った", "使えない", "使おう"],
        answer: 2,
        explain: "“Màn hình tuy có hơi xước một chút, nhưng cũng không phải là không thể dùng bình thường được” → phủ định kép Vない＋ことはない: 使えないことはない.",
        why: ["Sai: 使えることはない = không cần thiết / không bao giờ dùng được, trái ngược với mạch nhượng bộ 「傷はあるが、まだ…」.", "Sai: 使ったことはない = chưa từng dùng bao giờ, lạc đề hoàn toàn.", "Đúng: 使えないことはない = không phải là không dùng được（khẳng định dè dặt: vẫn dùng ổn）.", "Sai: ことはない không nối với thể ý chí 使おう."]
      },
      {
        q: "今から急いでタクシーに乗れば、開演時間に（　　）こともないだろう。",
        options: ["間に合う", "間に合わない", "間に合った", "間に合って"],
        answer: 1,
        explain: "“Nếu vội bắt taxi ngay từ bây giờ thì có lẽ cũng không phải là không kịp giờ mở màn” → Vない＋こともない: 間に合わないこともない.",
        why: ["Sai: 間に合うこともない = chẳng bao giờ có chuyện kịp được, mâu thuẫn với giải pháp 「急いでタクシーに乗れば」.", "Đúng: 間に合わないこともない = không phải là hoàn toàn không thể kịp.", "Sai: 間に合ったこともない = chưa từng kịp bao giờ, sai thì và sai nghĩa.", "Sai: こともない không nối với thể Vて."]
      }
    ]
  }
);
