// Shinkanzen Master N3 聴解 style – ORIGINAL practice scripts (audio via browser Japanese TTS)
window.SHINKANZEN_N3 = {
  drills: [
    // ===== contraction 縮約形 =====
    { id: "d1", skill: "contraction", audio: "宿題、もうやっちゃった。", question: "Câu bạn nghe có nghĩa là gì?", options: ["Đã làm xong bài tập rồi.", "Chưa làm bài tập.", "Sắp làm bài tập.", "Không cần làm bài tập."], answer: 0, transcript: "宿題、もうやっちゃった。（＝やってしまった）", explain: "やっちゃった là dạng rút gọn của やってしまった → đã làm xong." },
    { id: "d2", skill: "contraction", audio: "明日までに、このレポート、出さなきゃ。", question: "Người nói muốn nói gì?", options: ["Không cần nộp báo cáo.", "Đã nộp báo cáo rồi.", "Phải nộp báo cáo trước ngày mai.", "Muốn nhờ người khác nộp báo cáo."], answer: 2, transcript: "明日までに、このレポート、出さなきゃ。（＝出さなければならない）", explain: "〜なきゃ là rút gọn của 〜なければ（ならない）→ phải làm." },
    { id: "d3", skill: "contraction", audio: "駅前に、新しいカフェができたんだって。", question: "Người nói muốn nói gì?", options: ["Mình đã mở một quán cà phê.", "Nghe nói trước ga có quán cà phê mới.", "Muốn rủ đi quán cà phê mới.", "Quán cà phê trước ga đã đóng cửa."], answer: 1, transcript: "駅前に、新しいカフェができたんだって。（＝できたそうだ）", explain: "〜んだって / 〜って ở cuối câu = 〜そうだ, 〜と聞いた → truyền đạt lại điều nghe được." },
    { id: "d4", skill: "contraction", audio: "飲み物、冷蔵庫に入れといて。", question: "Người nói nhờ làm gì?", options: ["Lấy đồ uống ra khỏi tủ lạnh.", "Đừng cho đồ uống vào tủ lạnh.", "Mua thêm đồ uống.", "Cho đồ uống vào tủ lạnh sẵn giùm."], answer: 3, transcript: "飲み物、冷蔵庫に入れといて。（＝入れておいて）", explain: "〜といて là rút gọn của 〜ておいて → làm sẵn, chuẩn bị trước." },
    // ===== length 長音 =====
    { id: "d5", skill: "length", audio: "おばあさんに、手紙を書きました。", question: "Người nói đã viết thư cho ai?", options: ["Cô / dì", "Bà", "Mẹ", "Chị gái"], answer: 1, transcript: "おばあさん（祖母・老婦人）に、手紙を書きました。", explain: "おばあさん (âm 'baa' kéo dài) = bà. おばさん (âm ngắn) = cô/dì." },
    { id: "d6", skill: "length", audio: "きのうは、ゆきが降りました。", question: "Hôm qua trời thế nào?", options: ["Tuyết rơi.", "Mưa to.", "Có gió mạnh.", "Trời nắng."], answer: 0, transcript: "きのうは、雪（ゆき）が降りました。", explain: "ゆき (ngắn) = tuyết. Đừng nhầm với ゆうき (勇気 – dũng khí)." },
    { id: "d7", skill: "length", audio: "妻は、びよういんに行きました。", question: "Vợ người nói đã đi đâu?", options: ["Bệnh viện", "Thư viện", "Tiệm làm tóc", "Trường học"], answer: 2, transcript: "妻は、美容院（びよういん）に行きました。", explain: "びよういん (美容院) = tiệm làm tóc. びょういん (病院, 'byo' dính liền) = bệnh viện." },
    { id: "d8", skill: "length", audio: "おじさんが、遊びに来ました。", question: "Ai đã đến chơi?", options: ["Ông", "Bố", "Anh trai", "Chú / bác"], answer: 3, transcript: "おじさん（叔父・伯父）が、遊びに来ました。", explain: "おじさん (ngắn) = chú/bác. おじいさん (kéo dài 'jii') = ông." },
    // ===== sokuon 促音 =====
    { id: "d9", skill: "sokuon", audio: "ここに、きってを貼ってください。", question: "Cần dán cái gì?", options: ["Tem", "Ảnh", "Vé", "Giấy ghi chú"], answer: 0, transcript: "ここに、切手（きって）を貼ってください。", explain: "きって (có っ) = tem. きて (không có っ) = 'đến (đi)'." },
    { id: "d10", skill: "sokuon", audio: "あの、さかを上がると、駅です。", question: "Đi lên cái gì thì đến ga?", options: ["Cầu thang", "Con dốc", "Cầu vượt", "Thang máy"], answer: 1, transcript: "あの、坂（さか）を上がると、駅です。", explain: "さか (không có っ) = con dốc. さっか (作家) = nhà văn." },
    { id: "d11", skill: "sokuon", audio: "席を、かえてもいいですか。", question: "Người nói xin phép làm gì?", options: ["Về nhà", "Mua chỗ ngồi", "Đổi chỗ ngồi", "Ngồi xuống"], answer: 2, transcript: "席を、変えて（かえて）もいいですか。", explain: "かえて (変えて) = đổi. かえって (帰って, có っ) = về." },
    { id: "d12", skill: "sokuon", audio: "昨日は、ずっと家にいたんです。", question: "Hôm qua người nói đã làm gì?", options: ["Đi ra ngoài cả ngày", "Đi đến nhà bạn", "Nói chuyện ở nhà", "Ở nhà suốt cả ngày"], answer: 3, transcript: "昨日は、ずっと家にいた（居た）んです。", explain: "いた (không có っ) = đã ở. いった (行った) = đã đi; いった (言った) = đã nói." },
    // ===== numbers 数字 =====
    { id: "d13", skill: "numbers", audio: "会議は、3時半からです。", question: "Cuộc họp bắt đầu lúc mấy giờ?", options: ["3:00", "3:30", "4:30", "13:30"], answer: 1, transcript: "会議は、3時半からです。", explain: "3時半 (さんじはん) = 3 giờ 30." },
    { id: "d14", skill: "numbers", audio: "全部で、2,800円です。", question: "Tổng cộng bao nhiêu tiền?", options: ["2.800 yên", "2.080 yên", "8.200 yên", "1.800 yên"], answer: 0, transcript: "全部で、2,800円（にせんはっぴゃくえん）です。", explain: "にせん はっぴゃく = 2.800. Chú ý はっぴゃく (800) biến âm." },
    { id: "d15", skill: "numbers", audio: "試験は、来月の、はつかです。", question: "Kỳ thi vào ngày mấy?", options: ["Ngày 2", "Ngày 8", "Ngày 20", "Ngày 10"], answer: 2, transcript: "試験は、来月の20日（はつか）です。", explain: "はつか = ngày 20 (cách đọc đặc biệt). とおか = ngày 10, ようか = ngày 8, ふつか = ngày 2." },
    { id: "d16", skill: "numbers", audio: "引っ越しは、ようかの土曜日です。", question: "Chuyển nhà vào ngày nào?", options: ["Thứ Bảy, ngày 4", "Thứ Bảy, ngày 14", "Thứ Bảy, ngày 18", "Thứ Bảy, ngày 8"], answer: 3, transcript: "引っ越しは、8日（ようか）の土曜日です。", explain: "ようか = ngày 8. Dễ nhầm với よっか = ngày 4." },
    // ===== intonation イントネーション =====
    { id: "d17", skill: "intonation", audio: "いえ、もう、いいです。", question: "Khi được mời thêm một tách cà phê, người này trả lời như trên. Ý là gì?", options: ["Vâng, cho tôi thêm.", "Cà phê ngon quá.", "Không, tôi đủ rồi (từ chối).", "Để tôi tự rót."], answer: 2, transcript: "いえ、もう、いいです。", explain: "いいです khi đi với いえ / もう là lời TỪ CHỐI lịch sự ('thôi, đủ rồi'), không phải 'được'." },
    { id: "d18", skill: "intonation", audio: "あした、一緒に映画、見に行かない？", question: "Người nói đang làm gì?", options: ["Rủ đi xem phim cùng.", "Nói rằng mai không đi xem phim.", "Hỏi xem phim có hay không.", "Từ chối lời mời."], answer: 0, transcript: "あした、一緒に映画、見に行かない？↗", explain: "〜ない？ lên giọng ở cuối = lời rủ rê ('đi … không?'), không phải câu phủ định." },
    { id: "d19", skill: "intonation", audio: "その日は、ちょっと。", question: "Khi được rủ đi chơi, người này trả lời như trên. Ý là gì?", options: ["Ngày đó được một chút.", "Ngày đó thì hơi khó (từ chối).", "Đi một chút thôi.", "Hãy chờ một chút."], answer: 1, transcript: "その日は、ちょっと…。", explain: "ちょっと… bỏ lửng = cách từ chối khéo của người Nhật." },
    { id: "d20", skill: "intonation", audio: "いいなあ、海外旅行。", question: "Người nói cảm thấy thế nào?", options: ["Không thích du lịch nước ngoài.", "Lo lắng về chuyến đi.", "Đồng ý cho đi du lịch.", "Ghen tị, ước gì mình cũng được đi."], answer: 3, transcript: "いいなあ、海外旅行。", explain: "いいなあ kéo dài = 'thích thật / sướng nhỉ' → bày tỏ sự ghen tị, mong muốn." },
    // ===== keigo 敬語 =====
    { id: "d21", skill: "keigo", audio: "部長は、もうお帰りになりました。", question: "Trưởng phòng hiện giờ thế nào?", options: ["Sắp về.", "Đã về rồi.", "Vừa mới đến.", "Đang trên đường đến."], answer: 1, transcript: "部長は、もうお帰りになりました。", explain: "お帰りになる = tôn kính ngữ của 帰る. お帰りになりました = đã về." },
    { id: "d22", skill: "keigo", audio: "こちらで、少々お待ちください。", question: "Nhân viên muốn bạn làm gì?", options: ["Đợi một chút ở đây.", "Đi theo họ.", "Quay lại sau.", "Ngồi chỗ khác."], answer: 0, transcript: "こちらで、少々お待ちください。", explain: "少々 = một chút, お待ちください = xin hãy đợi." },
    { id: "d23", skill: "keigo", audio: "先生は、何時ごろいらっしゃいますか。", question: "Người nói hỏi điều gì?", options: ["Thầy đã về lúc mấy giờ.", "Thầy đang ở đâu.", "Khoảng mấy giờ thầy sẽ đến.", "Thầy làm việc đến mấy giờ."], answer: 2, transcript: "先生は、何時ごろいらっしゃいますか。", explain: "いらっしゃる = tôn kính ngữ của 来る / 行く / いる. Ở đây hỏi giờ thầy đến." },
    { id: "d24", skill: "keigo", audio: "明日、そちらに伺います。", question: "Người nói sẽ làm gì?", options: ["Ngày mai sẽ gọi điện.", "Ngày mai sẽ hỏi.", "Ngày mai mời anh đến.", "Ngày mai tôi sẽ đến chỗ anh."], answer: 3, transcript: "明日、そちらに伺います（うかがいます）。", explain: "伺う = khiêm nhường ngữ của 行く / 訪ねる / 聞く. そちらに伺います = tôi sẽ đến chỗ quý vị." }
  ],

  items: [
    // ==================== 課題理解 ====================
    {
      id: "kadai-1", type: "kadai", title: "Chuẩn bị cuộc họp",
      situation: "会社で男の人と女の人が話しています。",
      question: "男の人はこのあとまず何をしますか。",
      lines: [
        { sp: "F", text: "田中さん、明日の会議の準備、どうなってる？" },
        { sp: "M", text: "資料はもうできました。これからコピーしようと思っていたところです。" },
        { sp: "F", text: "あ、コピーはあとでいいよ。それより、会議室の予約、確認した？" },
        { sp: "M", text: "いえ、まだです。" },
        { sp: "F", text: "会議の日が来週に変わるかもしれないって聞いたから、先に確認してくれる？" },
        { sp: "M", text: "はい、わかりました。あ、お茶の準備はどうしましょう。" },
        { sp: "F", text: "それは私がやっておくから、大丈夫。" },
        { sp: "M", text: "わかりました。じゃ、すぐ確認します。" }
      ],
      linesVi: [
        "Anh Tanaka, việc chuẩn bị cho cuộc họp ngày mai thế nào rồi?",
        "Tài liệu đã xong rồi ạ. Tôi đang định đi photo đây.",
        "À, photo để sau cũng được. Quan trọng hơn là anh đã kiểm tra việc đặt phòng họp chưa?",
        "Dạ, chưa ạ.",
        "Tôi nghe nói ngày họp có thể đổi sang tuần sau, nên anh kiểm tra trước giúp tôi nhé?",
        "Vâng, tôi hiểu rồi. À, còn việc chuẩn bị trà thì sao ạ?",
        "Việc đó để tôi làm, không sao đâu.",
        "Vâng. Vậy tôi kiểm tra ngay ạ."
      ],
      options: ["資料を作る", "資料をコピーする", "会議室の予約を確認する", "お茶を準備する"],
      optionsVi: ["Làm tài liệu", "Photo tài liệu", "Kiểm tra việc đặt phòng họp", "Chuẩn bị trà"],
      answer: 2,
      explain: "Tài liệu đã xong (loại 1). Người nam định photo nhưng người nữ nói 'コピーはあとでいい。それより…' → việc ưu tiên là kiểm tra đặt phòng họp. Trà thì người nữ sẽ làm (loại 4).",
      keyPhrases: ["〜ところです：đang định / vừa đúng lúc", "それより：quan trọng hơn thế / thay vào đó", "〜ておく：làm sẵn"]
    },
    {
      id: "kadai-2", type: "kadai", title: "Đi siêu thị giúp vợ",
      situation: "家で女の人と男の人が話しています。",
      question: "男の人は今日、何を買いますか。",
      lines: [
        { sp: "F", text: "ねえ、帰りにスーパーで牛乳、買ってきてくれる？" },
        { sp: "M", text: "いいよ。ほかに何かある？" },
        { sp: "F", text: "そうだなあ、たまごもお願い。あ、待って。たまごはまだあったかも。" },
        { sp: "M", text: "冷蔵庫、見てみて。" },
        { sp: "F", text: "うん、あった。たまごはいいや。あと、パンもなくなりそう。" },
        { sp: "M", text: "パンは明日の朝、ぼくが駅の前のパン屋で買うよ。" },
        { sp: "F", text: "そう？じゃ、お願いね。" },
        { sp: "M", text: "わかった。じゃ、今日はこれだけだね。" }
      ],
      linesVi: [
        "Này, trên đường về anh mua giúp em sữa ở siêu thị nhé?",
        "Được. Còn gì nữa không?",
        "Để xem... nhờ anh mua cả trứng. À khoan, hình như vẫn còn trứng.",
        "Em xem tủ lạnh thử đi.",
        "Ừ, còn. Trứng thì thôi. Với lại bánh mì cũng sắp hết.",
        "Bánh mì thì sáng mai anh sẽ mua ở tiệm bánh trước ga.",
        "Vậy à? Thế nhờ anh nhé.",
        "Được rồi. Vậy hôm nay chỉ có thế thôi nhỉ."
      ],
      options: ["牛乳とたまご", "牛乳とパン", "たまごとパン", "牛乳だけ"],
      optionsVi: ["Sữa và trứng", "Sữa và bánh mì", "Trứng và bánh mì", "Chỉ sữa"],
      answer: 3,
      explain: "Trứng vẫn còn nên 'たまごはいいや' (không cần). Bánh mì thì sáng MAI mới mua, không phải hôm nay. Câu hỏi là 'hôm nay' → chỉ mua sữa.",
      keyPhrases: ["〜かも（しれない）：có lẽ", "〜はいいや：cái đó thì thôi, không cần", "これだけ：chỉ có thế này"]
    },
    {
      id: "kadai-3", type: "kadai", title: "Nộp báo cáo cho cô giáo",
      situation: "大学で男の学生と先生が話しています。",
      question: "男の学生はこのあとまず何をしますか。",
      lines: [
        { sp: "M", text: "先生、レポートを持ってきたんですが。" },
        { sp: "F", text: "あ、ありがとう。あれ、名前が書いてないね。" },
        { sp: "M", text: "あっ、すみません。" },
        { sp: "F", text: "それから、最後のページに、参考にした本の名前も書いておいてね。" },
        { sp: "M", text: "はい。今ここで書いてもいいですか。" },
        { sp: "F", text: "名前はここで書いていいけど、本の名前は、図書館で調べてから書いたほうがいいよ。提出は金曜日まででいいから。" },
        { sp: "M", text: "わかりました。じゃ、名前だけ今書きます。" }
      ],
      linesVi: [
        "Thưa cô, em mang bài báo cáo đến ạ.",
        "À, cảm ơn em. Ơ, chưa ghi tên này.",
        "A, em xin lỗi.",
        "Còn nữa, ở trang cuối em ghi luôn tên sách đã tham khảo nhé.",
        "Vâng. Em viết ngay ở đây có được không ạ?",
        "Tên thì viết ở đây cũng được, nhưng tên sách thì nên tra ở thư viện rồi hẵng viết. Nộp đến thứ Sáu là được.",
        "Em hiểu rồi. Vậy giờ em chỉ viết tên thôi ạ."
      ],
      options: ["名前を書く", "本の名前を書く", "図書館に行く", "レポートを書き直す"],
      optionsVi: ["Viết tên", "Viết tên sách tham khảo", "Đi thư viện", "Viết lại báo cáo"],
      answer: 0,
      explain: "Cô nói tên thì viết ngay tại đây được, còn tên sách thì tra ở thư viện SAU. Sinh viên kết luận '名前だけ今書きます' → việc làm đầu tiên là viết tên.",
      keyPhrases: ["〜ておいてね：làm sẵn giúp nhé", "〜てから：sau khi … rồi mới", "〜たほうがいい：nên"]
    },
    {
      id: "kadai-4", type: "kadai", title: "Gọi điện đặt lịch khám",
      situation: "女の人が病院に電話をしています。",
      question: "女の人は病院に何を持っていきますか。",
      lines: [
        { sp: "F", text: "もしもし、診察の予約をお願いしたいんですが。" },
        { sp: "M", text: "はい。こちらは初めてですか。" },
        { sp: "F", text: "いいえ、去年一度行きました。" },
        { sp: "M", text: "では、診察券をお持ちください。それと、保険証もお願いします。" },
        { sp: "F", text: "あのう、診察券、なくしてしまったんですが。" },
        { sp: "M", text: "大丈夫ですよ。受付で新しいのを作りますので、保険証だけ忘れないでください。あ、今飲んでいる薬があれば、それも持ってきてください。" },
        { sp: "F", text: "薬は、今は飲んでいません。" },
        { sp: "M", text: "では、それで結構です。" }
      ],
      linesVi: [
        "A lô, tôi muốn đặt lịch khám ạ.",
        "Vâng. Chị đến đây lần đầu ạ?",
        "Không, năm ngoái tôi đã đến một lần.",
        "Vậy chị mang theo thẻ khám bệnh. Và cả thẻ bảo hiểm nữa ạ.",
        "À... tôi lỡ làm mất thẻ khám bệnh rồi.",
        "Không sao ạ. Quầy lễ tân sẽ làm thẻ mới, chị chỉ cần đừng quên thẻ bảo hiểm. À, nếu đang uống thuốc gì thì chị mang theo luôn.",
        "Hiện giờ tôi không uống thuốc gì.",
        "Vậy thế là được rồi ạ."
      ],
      options: ["診察券と保険証", "保険証だけ", "保険証と薬", "診察券と薬"],
      optionsVi: ["Thẻ khám bệnh và thẻ bảo hiểm", "Chỉ thẻ bảo hiểm", "Thẻ bảo hiểm và thuốc", "Thẻ khám bệnh và thuốc"],
      answer: 1,
      explain: "Thẻ khám bệnh đã mất → bệnh viện làm thẻ mới. Thuốc chỉ mang 'nếu có', mà cô ấy không uống thuốc. Vậy chỉ mang thẻ bảo hiểm.",
      keyPhrases: ["お持ちください：xin hãy mang theo", "〜てしまった：lỡ … mất rồi", "それで結構です：như vậy là được"]
    },
    {
      id: "kadai-5", type: "kadai", title: "Hẹn chỗ gặp nhau",
      situation: "男の人と女の人が電話で話しています。",
      question: "二人は明日どこで会いますか。",
      lines: [
        { sp: "M", text: "明日、何時にどこで待ち合わせる？" },
        { sp: "F", text: "10時に、駅の改札の前はどう？" },
        { sp: "M", text: "改札の前は人が多くて、わかりにくいんだよね。" },
        { sp: "F", text: "じゃあ、駅の中の本屋さんは？" },
        { sp: "M", text: "あそこ、10時はまだ開いてないと思うよ。" },
        { sp: "F", text: "そっか。じゃ、東口のバス乗り場の近くに、喫茶店があるでしょ。あそこは？" },
        { sp: "M", text: "ああ、いいね。中で座って待てるし。" },
        { sp: "F", text: "じゃ、そこにしよう。" }
      ],
      linesVi: [
        "Mai mình hẹn nhau mấy giờ, ở đâu?",
        "10 giờ, trước cửa soát vé ở ga thì sao?",
        "Trước cửa soát vé đông người, khó tìm lắm.",
        "Vậy hiệu sách trong ga thì sao?",
        "Chỗ đó 10 giờ chắc chưa mở cửa đâu.",
        "Ừ nhỉ. Vậy gần bến xe buýt cửa Đông có một quán cà phê đúng không? Chỗ đó thì sao?",
        "À, được đấy. Lại có thể ngồi bên trong chờ.",
        "Vậy chốt chỗ đó nhé."
      ],
      options: ["改札の前", "駅の中の本屋", "東口の喫茶店", "東口のバス乗り場"],
      optionsVi: ["Trước cửa soát vé", "Hiệu sách trong ga", "Quán cà phê ở cửa Đông", "Bến xe buýt cửa Đông"],
      answer: 2,
      explain: "Cửa soát vé bị loại vì đông, hiệu sách chưa mở. Bến xe buýt chỉ là mốc để chỉ vị trí quán cà phê – bẫy. Chốt: quán cà phê.",
      keyPhrases: ["待ち合わせる：hẹn gặp", "〜にしよう：quyết định chọn …", "〜し：vừa … lại (nêu lý do)"]
    },
    {
      id: "kadai-6", type: "kadai", title: "Gửi email cho đối tác",
      situation: "会社で男の人と女の人が話しています。",
      question: "女の人はこのあとまず何をしますか。",
      lines: [
        { sp: "M", text: "山田さん、さくら商事にメール、送ってくれた？" },
        { sp: "F", text: "いえ、これから送るところです。" },
        { sp: "M", text: "よかった。実は、打ち合わせの時間が変わって、2時から4時になったんだ。" },
        { sp: "F", text: "そうですか。じゃ、メールの内容を直してから送りますね。" },
        { sp: "M", text: "うん。あ、その前に、4時に会議室が空いているか見てくれる？空いてなかったら、場所も変えないといけないから。" },
        { sp: "F", text: "わかりました。すぐ見てみます。" }
      ],
      linesVi: [
        "Chị Yamada, chị đã gửi email cho công ty Sakura chưa?",
        "Chưa ạ, tôi đang chuẩn bị gửi đây.",
        "May quá. Thật ra giờ họp đã thay đổi, từ 2 giờ thành 4 giờ.",
        "Vậy ạ. Thế tôi sửa nội dung email rồi gửi nhé.",
        "Ừ. À, trước đó chị xem giúp phòng họp lúc 4 giờ có trống không nhé? Nếu không trống thì phải đổi cả địa điểm.",
        "Vâng. Tôi xem ngay ạ."
      ],
      options: ["会議室が空いているか確かめる", "メールの内容を直す", "メールを送る", "打ち合わせの時間を変える"],
      optionsVi: ["Kiểm tra phòng họp có trống không", "Sửa nội dung email", "Gửi email", "Đổi giờ họp"],
      answer: 0,
      explain: "Chuỗi việc: kiểm tra phòng → sửa email → gửi. Từ khóa 'その前に' cho biết việc kiểm tra phòng họp phải làm ĐẦU TIÊN. Giờ họp đã được đổi rồi (loại 4).",
      keyPhrases: ["これから〜ところです：sắp sửa làm", "その前に：trước việc đó", "〜ないといけない：phải"]
    },

    // ==================== ポイント理解 ====================
    {
      id: "point-1", type: "point", title: "Vì sao đến muộn?",
      situation: "男の人と女の人が話しています。",
      question: "男の人はどうして遅れましたか。",
      lines: [
        { sp: "F", text: "遅かったね。電車、止まってたの？" },
        { sp: "M", text: "ううん、電車は大丈夫だったんだけど。" },
        { sp: "F", text: "じゃ、寝坊？" },
        { sp: "M", text: "違うよ。ちゃんと起きたよ。家を出たら、隣のおばあさんに会ってさ。荷物が重そうだったから、家まで運んであげたんだ。" },
        { sp: "F", text: "へえ、優しいね。" },
        { sp: "M", text: "それで、いつものバスに乗れなかったんだ。" }
      ],
      linesVi: [
        "Muộn thế. Tàu bị dừng à?",
        "Không, tàu thì không sao.",
        "Vậy là ngủ quên?",
        "Không phải. Mình dậy đúng giờ mà. Ra khỏi nhà thì gặp bà cụ hàng xóm. Đồ của bà có vẻ nặng nên mình mang giúp về tận nhà.",
        "Ồ, tốt bụng ghê.",
        "Thế nên mình không kịp chuyến xe buýt mọi khi."
      ],
      options: ["電車が止まったから", "寝坊したから", "おばあさんの荷物を運んだから", "バスが来なかったから"],
      optionsVi: ["Vì tàu dừng", "Vì ngủ quên", "Vì mang đồ giúp bà cụ", "Vì xe buýt không đến"],
      answer: 2,
      explain: "Tàu không sao, cũng không ngủ quên. Lỡ xe buýt là KẾT QUẢ, còn nguyên nhân gốc là mang đồ giúp bà cụ. Xe buýt không phải 'không đến' mà là anh ấy không kịp.",
      keyPhrases: ["寝坊：ngủ quên", "〜てあげる：làm giúp ai", "それで：vì thế"]
    },
    {
      id: "point-2", type: "point", title: "Công việc mới",
      situation: "男の人と女の人が、女の人の新しい仕事について話しています。",
      question: "女の人は、新しい仕事で何が一番大変だと言っていますか。",
      lines: [
        { sp: "M", text: "新しい仕事、どう？慣れた？" },
        { sp: "F", text: "うん、だいぶね。仕事の内容は前の会社と似てるから、そんなに難しくないの。" },
        { sp: "M", text: "職場の人たちは？" },
        { sp: "F", text: "みんな親切だよ。ただ、会社が遠くなって、朝6時に起きなきゃいけないのが、ちょっとね。" },
        { sp: "M", text: "それは大変だね。" },
        { sp: "F", text: "うん。でも、電車で座れるから、本が読めるのはうれしいけど。" }
      ],
      linesVi: [
        "Công việc mới thế nào? Quen chưa?",
        "Ừ, khá quen rồi. Nội dung công việc giống công ty cũ nên không khó lắm.",
        "Còn đồng nghiệp?",
        "Mọi người đều tốt bụng. Chỉ có điều công ty xa hơn, phải dậy lúc 6 giờ sáng thì hơi mệt.",
        "Thế thì vất vả nhỉ.",
        "Ừ. Nhưng được ngồi trên tàu nên đọc sách được, cái đó thì vui."
      ],
      options: ["朝早く起きなければならないこと", "仕事の内容が難しいこと", "職場の人が厳しいこと", "電車で座れないこと"],
      optionsVi: ["Phải dậy sớm", "Nội dung công việc khó", "Đồng nghiệp khó tính", "Không có chỗ ngồi trên tàu"],
      answer: 0,
      explain: "'ただ、…のが、ちょっとね' là cách nói giảm nhẹ điều khó khăn → dậy lúc 6 giờ. Công việc không khó, đồng nghiệp tốt, tàu có chỗ ngồi.",
      keyPhrases: ["慣れる：quen", "ただ：chỉ có điều (nêu điểm trừ)", "〜のが、ちょっと：… thì hơi (khó/ngại)"]
    },
    {
      id: "point-3", type: "point", title: "Không chọn căn hộ",
      situation: "男の人と女の人が話しています。",
      question: "女の人はどうしてそのアパートに決めませんでしたか。",
      lines: [
        { sp: "M", text: "昨日見に行ったアパート、どうだった？" },
        { sp: "F", text: "駅から近いし、家賃も安かったんだけどね。" },
        { sp: "M", text: "いいじゃない。" },
        { sp: "F", text: "部屋も広くて、明るかったの。でも、すぐ前が大きな道路で、夜も車の音がうるさくて。" },
        { sp: "M", text: "ああ、それは困るね。" },
        { sp: "F", text: "私、音があると眠れないから。だから、やめたの。" }
      ],
      linesVi: [
        "Căn hộ hôm qua đi xem thế nào?",
        "Gần ga, tiền thuê cũng rẻ, nhưng mà...",
        "Thế chẳng tốt sao.",
        "Phòng cũng rộng và sáng. Nhưng ngay phía trước là đường lớn, ban đêm tiếng xe ồn ào lắm.",
        "À, thế thì phiền nhỉ.",
        "Mình có tiếng động là không ngủ được. Vì vậy mình bỏ."
      ],
      options: ["駅から遠いから", "家賃が高いから", "部屋が暗いから", "車の音がうるさいから"],
      optionsVi: ["Vì xa ga", "Vì tiền thuê đắt", "Vì phòng tối", "Vì tiếng xe ồn"],
      answer: 3,
      explain: "Các ưu điểm (gần ga, rẻ, rộng, sáng) đều được nói trước; sau 'でも' mới là lý do thật: tiếng xe ồn → không ngủ được.",
      keyPhrases: ["家賃：tiền thuê nhà", "〜んだけど：… nhưng mà (báo trước ý ngược lại)", "やめる：thôi, bỏ"]
    },
    {
      id: "point-4", type: "point", title: "Chuyến đi Hokkaido",
      situation: "女の人と男の人が話しています。",
      question: "男の人は旅行で何を一番楽しみにしていますか。",
      lines: [
        { sp: "F", text: "来週、北海道に行くんだって？" },
        { sp: "M", text: "うん。家族で4日間。" },
        { sp: "F", text: "いいなあ。おいしいもの、たくさん食べられるね。" },
        { sp: "M", text: "うん、それも楽しみなんだけど、実は、息子と一緒に釣りをするのが一番の楽しみなんだ。" },
        { sp: "F", text: "へえ、釣り。" },
        { sp: "M", text: "去年は雨でできなかったから、今年こそはね。温泉もあるけど、それはおまけかな。" }
      ],
      linesVi: [
        "Nghe nói tuần sau anh đi Hokkaido à?",
        "Ừ. Cả gia đình đi 4 ngày.",
        "Sướng thế. Được ăn nhiều món ngon nhỉ.",
        "Ừ, cái đó cũng mong lắm, nhưng thật ra điều mong nhất là đi câu cá với con trai.",
        "Ồ, câu cá à.",
        "Năm ngoái mưa nên không câu được, năm nay nhất định phải câu. Có cả suối nước nóng nhưng đó chỉ là phụ thôi."
      ],
      options: ["おいしいものを食べること", "息子と釣りをすること", "温泉に入ること", "雪を見ること"],
      optionsVi: ["Ăn món ngon", "Câu cá với con trai", "Tắm suối nước nóng", "Ngắm tuyết"],
      answer: 1,
      explain: "'それも楽しみなんだけど、実は…一番の楽しみ' → câu cá với con trai. Suối nước nóng chỉ là 'おまけ' (phụ). Tuyết không được nhắc đến.",
      keyPhrases: ["実は：thật ra", "〜こそ：chính … (nhấn mạnh)", "おまけ：phần thêm, phụ"]
    },
    {
      id: "point-5", type: "point", title: "Bỏ lớp học nấu ăn",
      situation: "男の人と女の人が話しています。",
      question: "女の人はどうして料理教室をやめましたか。",
      lines: [
        { sp: "M", text: "料理教室、まだ通ってるの？" },
        { sp: "F", text: "ううん、先月やめたの。" },
        { sp: "M", text: "え、どうして？楽しいって言ってたじゃない。" },
        { sp: "F", text: "うん、楽しかったよ。先生も上手だし。お金がかかるのも、まあ、しかたないと思ってた。" },
        { sp: "M", text: "じゃ、なんで？" },
        { sp: "F", text: "仕事が忙しくなって、土曜日も会社に行くことが多くなっちゃって。教室は土曜日しかないから。" }
      ],
      linesVi: [
        "Em vẫn đi học lớp nấu ăn à?",
        "Không, tháng trước em nghỉ rồi.",
        "Ơ, sao vậy? Em bảo là vui lắm mà.",
        "Vâng, vui lắm. Cô giáo cũng giỏi. Chuyện tốn tiền thì em cũng nghĩ là đành chịu.",
        "Thế sao lại nghỉ?",
        "Công việc bận lên, thứ Bảy cũng hay phải đến công ty. Mà lớp chỉ có vào thứ Bảy thôi."
      ],
      options: ["お金がかかるから", "土曜日に仕事が多くなったから", "先生が下手だったから", "楽しくなかったから"],
      optionsVi: ["Vì tốn tiền", "Vì thứ Bảy thường phải đi làm", "Vì cô giáo dạy kém", "Vì không vui"],
      answer: 1,
      explain: "Vui, cô giỏi, tiền thì 'しかたない' (chấp nhận được) → không phải lý do. Lý do: thứ Bảy phải đi làm mà lớp chỉ có thứ Bảy.",
      keyPhrases: ["通う：đi lại thường xuyên (học, làm)", "しかたない：đành chịu", "〜しかない：chỉ có"]
    },
    {
      id: "point-6", type: "point", title: "Đến bữa tiệc lúc mấy giờ?",
      situation: "女の人と男の人が話しています。",
      question: "男の人は何時ごろパーティーの会場に着きますか。",
      lines: [
        { sp: "F", text: "土曜日のパーティー、6時からだよね。" },
        { sp: "M", text: "うん。でも、ぼく、その日アルバイトがあって、終わるのが7時なんだ。" },
        { sp: "F", text: "そうなんだ。じゃ、少し遅れるね。" },
        { sp: "M", text: "うん。店から会場まで、30分ぐらいかかるから。" },
        { sp: "F", text: "あ、でも、パーティーは8時半までだよ。" },
        { sp: "M", text: "大丈夫。1時間はいられるから。" }
      ],
      linesVi: [
        "Bữa tiệc thứ Bảy bắt đầu từ 6 giờ nhỉ.",
        "Ừ. Nhưng hôm đó mình có ca làm thêm, 7 giờ mới xong.",
        "Vậy à. Thế thì đến hơi muộn nhỉ.",
        "Ừ. Từ quán đến hội trường mất khoảng 30 phút.",
        "À, nhưng tiệc chỉ đến 8 giờ rưỡi thôi đấy.",
        "Không sao. Mình vẫn ở được 1 tiếng."
      ],
      options: ["6時", "7時", "7時半", "8時半"],
      optionsVi: ["6 giờ", "7 giờ", "7 giờ 30", "8 giờ 30"],
      answer: 2,
      explain: "Làm thêm xong lúc 7 giờ + 30 phút di chuyển = 7 giờ 30. 6 giờ là giờ bắt đầu, 8 giờ 30 là giờ kết thúc (bẫy).",
      keyPhrases: ["会場：hội trường, địa điểm tổ chức", "〜かかる：mất (thời gian)", "〜はいられる：ít nhất cũng ở được"]
    },

    // ==================== 概要理解 ====================
    {
      id: "gaiyo-1", type: "gaiyo", title: "Bác sĩ nói về bữa sáng",
      situation: "ラジオで医者が話しています。",
      question: "医者が一番言いたいことは何ですか。",
      lines: [
        { sp: "M", text: "皆さんは、毎朝、朝ごはんを食べていますか。" },
        { sp: "M", text: "忙しくて食べない、という人も多いと思います。" },
        { sp: "M", text: "朝ごはんを食べないと、昼まで頭がよく働きません。" },
        { sp: "M", text: "でも、たくさん食べる必要はないんです。バナナ一本や、牛乳一杯でもいいんです。" },
        { sp: "M", text: "大切なのは、毎日続けることです。" },
        { sp: "M", text: "少しでいいので、何か口に入れてから出かけるようにしましょう。" }
      ],
      linesVi: [
        "Các bạn có ăn sáng mỗi ngày không?",
        "Tôi nghĩ nhiều người bận quá nên không ăn.",
        "Nếu không ăn sáng thì đến trưa đầu óc không làm việc tốt.",
        "Nhưng không cần ăn nhiều đâu. Một quả chuối hay một cốc sữa cũng được.",
        "Điều quan trọng là duy trì mỗi ngày.",
        "Chỉ một chút cũng được, hãy tập thói quen cho gì đó vào bụng rồi mới ra khỏi nhà."
      ],
      options: ["朝ごはんは、たくさん食べたほうがいい。", "朝ごはんは、少しでもいいから毎日食べたほうがいい。", "朝は、牛乳だけ飲めばいい。", "忙しい人は、朝ごはんを食べなくてもいい。"],
      optionsVi: ["Nên ăn sáng thật nhiều.", "Dù chỉ một chút cũng nên ăn sáng mỗi ngày.", "Buổi sáng chỉ cần uống sữa.", "Người bận thì không ăn sáng cũng được."],
      answer: 1,
      explain: "Ý chính nằm ở '大切なのは、毎日続けること' và câu kết '少しでいいので…'. Sữa chỉ là ví dụ, không phải 'chỉ cần sữa'.",
      keyPhrases: ["〜必要はない：không cần phải", "大切なのは〜ことです：điều quan trọng là", "〜ようにしましょう：hãy cố gắng (tạo thói quen)"]
    },
    {
      id: "gaiyo-2", type: "gaiyo", title: "Cảm nhận về bộ phim",
      situation: "男の人と女の人が映画について話しています。",
      question: "女の人は映画についてどう思っていますか。",
      lines: [
        { sp: "M", text: "昨日の映画、どうだった？" },
        { sp: "F", text: "うーん、俳優はみんな上手だったし、音楽もよかったんだけどね。" },
        { sp: "M", text: "うん。" },
        { sp: "F", text: "話がちょっと長すぎて、途中で眠くなっちゃった。最後も、なんだかよくわからなかったし。" },
        { sp: "M", text: "そっか。評判はよかったのにね。" },
        { sp: "F", text: "好きな人は好きだと思うよ。でも、私は、もう一度見たいとは思わないな。" }
      ],
      linesVi: [
        "Phim hôm qua thế nào?",
        "Ừm, diễn viên ai cũng giỏi, nhạc cũng hay, nhưng mà...",
        "Ừ.",
        "Nội dung hơi dài quá, giữa chừng mình buồn ngủ luôn. Đoạn cuối cũng chẳng hiểu lắm.",
        "Vậy à. Thế mà được khen nhiều lắm đấy.",
        "Người thích thì sẽ thích thôi. Nhưng mình thì không muốn xem lại lần nữa."
      ],
      options: ["俳優も話も、とてもよかった。", "音楽が、あまりよくなかった。", "話が長くて、あまりおもしろくなかった。", "もう一度、見たいと思っている。"],
      optionsVi: ["Cả diễn viên lẫn nội dung đều rất hay.", "Nhạc không hay lắm.", "Nội dung dài, không thú vị lắm.", "Muốn xem lại lần nữa."],
      answer: 2,
      explain: "Khen diễn viên và nhạc trước '〜けど', ý chính phía sau: nội dung dài, buồn ngủ, không muốn xem lại → đánh giá tiêu cực.",
      keyPhrases: ["〜すぎる：quá", "評判：tiếng tăm, đánh giá", "〜のに：thế mà"]
    },
    {
      id: "gaiyo-3", type: "gaiyo", title: "Quy định mới của công ty",
      situation: "会社で部長が話しています。",
      question: "部長は何について話していますか。",
      lines: [
        { sp: "M", text: "皆さん、来月から、毎週水曜日は、早く帰る日にします。" },
        { sp: "M", text: "最近、残業が多くて、体の調子が悪いという人が増えています。" },
        { sp: "M", text: "仕事は、もちろん大切です。でも、元気でなければ、いい仕事はできません。" },
        { sp: "M", text: "水曜日は、6時までに仕事を終わらせて、帰ってください。" },
        { sp: "M", text: "どうしても終わらない仕事があるときは、前の日までに、私に相談してください。" }
      ],
      linesVi: [
        "Thưa mọi người, từ tháng sau, thứ Tư hằng tuần sẽ là 'ngày về sớm'.",
        "Gần đây làm thêm giờ nhiều, số người bị mệt mỏi, sức khỏe không tốt đang tăng lên.",
        "Công việc tất nhiên là quan trọng. Nhưng nếu không khỏe thì không thể làm việc tốt.",
        "Thứ Tư, hãy kết thúc công việc trước 6 giờ rồi về.",
        "Khi có việc nhất định không thể xong, hãy trao đổi với tôi trước đó một ngày."
      ],
      options: ["残業代のこと", "新しい仕事の進め方", "体の調子が悪い人の休み方", "水曜日に早く帰るという新しい決まり"],
      optionsVi: ["Chuyện tiền làm thêm giờ", "Cách tiến hành công việc mới", "Cách nghỉ của người không khỏe", "Quy định mới: thứ Tư về sớm"],
      answer: 3,
      explain: "Câu đầu tiên nêu chủ đề: '水曜日は早く帰る日にします'. Các câu sau chỉ là lý do và chi tiết thực hiện. Không nói về tiền làm thêm hay cách nghỉ ốm.",
      keyPhrases: ["残業：làm thêm giờ", "〜にします：quyết định thành …", "どうしても：dù thế nào cũng"]
    },
    {
      id: "gaiyo-4", type: "gaiyo", title: "Kinh nghiệm học ngoại ngữ",
      situation: "女の人が、外国語の勉強について話しています。",
      question: "女の人が一番言いたいことは何ですか。",
      lines: [
        { sp: "F", text: "私は、英語を10年以上勉強してきました。" },
        { sp: "F", text: "教科書の文法は、よくわかっていました。でも、外国の人と話すと、全然言葉が出てこなかったんです。" },
        { sp: "F", text: "間違えるのが、怖かったんですね。" },
        { sp: "F", text: "そこで、間違えてもいいから、毎日少しでも話すことにしました。" },
        { sp: "F", text: "すると、だんだん話せるようになりました。" },
        { sp: "F", text: "外国語は、間違えながら覚えるものなんだと思います。" }
      ],
      linesVi: [
        "Tôi đã học tiếng Anh hơn 10 năm.",
        "Ngữ pháp trong sách giáo khoa tôi hiểu rất rõ. Nhưng khi nói chuyện với người nước ngoài thì hoàn toàn không nói được lời nào.",
        "Là vì tôi sợ nói sai.",
        "Vì vậy tôi quyết định dù sai cũng được, mỗi ngày nói một chút.",
        "Thế là dần dần tôi đã nói được.",
        "Tôi nghĩ ngoại ngữ là thứ vừa sai vừa học mà nhớ."
      ],
      options: ["間違いを怖がらずに話すことが大切だ。", "文法をしっかり勉強することが大切だ。", "外国語は、10年勉強しないと話せない。", "外国人の友達を作ったほうがいい。"],
      optionsVi: ["Quan trọng là nói mà không sợ sai.", "Quan trọng là học kỹ ngữ pháp.", "Phải học 10 năm mới nói được ngoại ngữ.", "Nên kết bạn với người nước ngoài."],
      answer: 0,
      explain: "Câu kết là ý chính: '外国語は、間違えながら覚えるもの'. Ngữ pháp giỏi nhưng vẫn không nói được → không phải ý chính. '10 năm' chỉ là kinh nghiệm cá nhân.",
      keyPhrases: ["そこで：vì vậy, thế là (chuyển sang giải pháp)", "〜ことにする：quyết định", "〜ものだ：bản chất là …"]
    },
    {
      id: "gaiyo-5", type: "gaiyo", title: "Quà chia tay đồng nghiệp",
      situation: "会社で男の人と女の人が話しています。",
      question: "女の人はプレゼントについてどう考えていますか。",
      lines: [
        { sp: "M", text: "来月、鈴木さんが会社をやめるでしょう。みんなで何かプレゼントしようと思うんだけど。" },
        { sp: "F", text: "いいですね。何がいいでしょう。" },
        { sp: "M", text: "花束はどうかな。" },
        { sp: "F", text: "花もいいですけど、すぐ枯れてしまいますよね。鈴木さん、料理が好きだから、使えるものがいいんじゃないでしょうか。" },
        { sp: "M", text: "ああ、エプロンとか、お皿とか？" },
        { sp: "F", text: "ええ。毎日使えるものなら、私たちのことも思い出してもらえるし。" },
        { sp: "M", text: "なるほど。じゃ、そうしよう。" }
      ],
      linesVi: [
        "Tháng sau anh Suzuki nghỉ việc nhỉ. Tôi định cả nhóm tặng gì đó.",
        "Hay đấy ạ. Tặng gì thì được nhỉ?",
        "Bó hoa thì sao?",
        "Hoa cũng được, nhưng nhanh héo lắm. Anh Suzuki thích nấu ăn, nên tặng đồ dùng được chắc tốt hơn?",
        "À, như tạp dề hay đĩa chẳng hạn?",
        "Vâng. Nếu là đồ dùng hằng ngày thì anh ấy cũng sẽ nhớ đến chúng ta.",
        "Ra vậy. Thế làm vậy nhé."
      ],
      options: ["花束が、いちばんいい。", "料理の本が、いい。", "毎日使えるものが、いい。", "プレゼントは、いらない。"],
      optionsVi: ["Bó hoa là tốt nhất.", "Sách nấu ăn thì tốt.", "Đồ dùng được hằng ngày thì tốt.", "Không cần quà."],
      answer: 2,
      explain: "Người nữ phản đối nhẹ bó hoa ('花もいいですけど…すぐ枯れる') và đề xuất 'đồ dùng được', 'dùng mỗi ngày'. Sách nấu ăn không được nhắc đến.",
      keyPhrases: ["枯れる：héo", "〜んじゃないでしょうか：chẳng phải là … sao (đề xuất mềm)", "なるほど：ra vậy"]
    },

    // ==================== 発話表現 ====================
    {
      id: "hatsuwa-1", type: "hatsuwa", title: "Mượn sách của bạn",
      situation: "友達の本を借りたいです。何と言いますか。",
      scene: "Bạn nhìn thấy một cuốn sách hay trên bàn của bạn mình và muốn mượn.",
      question: "",
      lines: [], linesVi: [],
      options: ["この本、貸してくれない？", "この本、借りてあげようか。", "この本、貸してあげるよ。"],
      optionsVi: ["Cho mình mượn cuốn sách này được không?", "Để mình mượn giúp cậu cuốn sách này nhé?", "Mình cho cậu mượn cuốn sách này nhé."],
      answer: 0,
      explain: "Mình muốn MƯỢN → nhờ người khác 'cho mượn': 貸してくれない？ Câu 3 là mình cho người khác mượn; câu 2 sai hướng hành động.",
      keyPhrases: ["貸す：cho mượn", "借りる：mượn", "〜てくれない？：… giúp mình được không?"]
    },
    {
      id: "hatsuwa-2", type: "hatsuwa", title: "Vào phòng giáo viên",
      situation: "先生の部屋に入ります。何と言いますか。",
      scene: "Bạn gõ cửa phòng giáo viên và chuẩn bị bước vào.",
      question: "",
      lines: [], linesVi: [],
      options: ["失礼しました。", "失礼します。", "お邪魔しました。"],
      optionsVi: ["Em xin phép (đã làm phiền) – nói khi ra về.", "Em xin phép (vào ạ).", "Cháu đã làm phiền ạ – nói khi rời nhà người khác."],
      answer: 1,
      explain: "Khi bước vào: 失礼します. 失礼しました và お邪魔しました dùng khi RỜI ĐI.",
      keyPhrases: ["失礼します：xin phép (khi vào / khi rời)", "失礼しました：xin phép (sau khi xong, ra về)", "お邪魔します：xin phép làm phiền (vào nhà người khác)"]
    },
    {
      id: "hatsuwa-3", type: "hatsuwa", title: "Món ăn mãi chưa ra",
      situation: "レストランで、注文した料理がなかなか来ません。店の人に何と言いますか。",
      scene: "Bạn ngồi trong nhà hàng, đã gọi món lâu rồi mà vẫn chưa có. Nhân viên đi ngang qua.",
      question: "",
      lines: [], linesVi: [],
      options: ["すみません、料理を注文してもいいですか。", "すみません、料理が遅くなって、ごめんなさい。", "すみません、注文した料理、まだでしょうか。"],
      optionsVi: ["Xin lỗi, tôi gọi món được không?", "Xin lỗi, món ăn ra chậm, thật ngại quá (câu của nhân viên).", "Xin lỗi, món tôi gọi vẫn chưa có ạ?"],
      answer: 2,
      explain: "Đã gọi món rồi → hỏi 'まだでしょうか'. Câu 1 là gọi món mới; câu 2 là lời xin lỗi của nhân viên.",
      keyPhrases: ["なかなか〜ない：mãi mà không", "まだでしょうか：vẫn chưa (có) ạ?", "注文：gọi món"]
    },
    {
      id: "hatsuwa-4", type: "hatsuwa", title: "Về trước đồng nghiệp",
      situation: "会社で、ほかの人より先に帰ります。何と言いますか。",
      scene: "Đã hết giờ làm, bạn thu dọn đồ ra về trong khi đồng nghiệp vẫn còn làm việc.",
      question: "",
      lines: [], linesVi: [],
      options: ["お先に失礼します。", "お疲れさまでした。", "ご苦労さまです。"],
      optionsVi: ["Tôi xin phép về trước.", "Anh/chị vất vả rồi (người ở lại nói với người về).", "Cảm ơn đã vất vả (cấp trên nói với cấp dưới)."],
      answer: 0,
      explain: "Người về trước nói お先に失礼します. お疲れさまでした là câu người ở lại đáp lại. ご苦労さま dùng cho người dưới, không phù hợp.",
      keyPhrases: ["お先に：trước (người khác)", "お疲れさまです：anh/chị vất vả rồi", "ご苦労さま：dùng với cấp dưới"]
    },
    {
      id: "hatsuwa-5", type: "hatsuwa", title: "Gọi hỏi thăm bạn ốm",
      situation: "友達が熱で学校を休みました。電話で、最後に何と言いますか。",
      scene: "Bạn gọi điện cho người bạn bị sốt phải nghỉ học, sắp kết thúc cuộc gọi.",
      question: "",
      lines: [], linesVi: [],
      options: ["お元気で。", "お世話になりました。", "大丈夫？お大事にね。"],
      optionsVi: ["Giữ gìn sức khỏe nhé (khi chia tay lâu dài).", "Cảm ơn vì đã giúp đỡ.", "Cậu ổn chứ? Giữ gìn sức khỏe nhé (nói với người ốm)."],
      answer: 2,
      explain: "Với người đang ốm: お大事に. お元気で dùng khi chia tay lâu dài; お世話になりました là lời cảm ơn khi rời đi.",
      keyPhrases: ["お大事に：mau khỏe nhé (người ốm)", "お元気で：giữ gìn sức khỏe (chia tay)", "熱：sốt"]
    },
    {
      id: "hatsuwa-6", type: "hatsuwa", title: "Hỏi đường đến ga",
      situation: "道がわかりません。駅への行き方を聞きたいです。何と言いますか。",
      scene: "Bạn bị lạc đường, cầm bản đồ, đến gần một người đi đường để hỏi.",
      question: "",
      lines: [], linesVi: [],
      options: ["駅は、どちらへいらっしゃいますか。", "すみません、駅へは、どう行けばいいですか。", "駅まで、案内してあげましょうか。"],
      optionsVi: ["Ga thì quý vị đi đâu ạ? (sai nghĩa)", "Xin lỗi, đến ga thì đi thế nào ạ?", "Để tôi dẫn bạn đến ga nhé?"],
      answer: 1,
      explain: "Hỏi cách đi: どう行けばいいですか. Câu 3 là đề nghị dẫn đường (vai người được hỏi). Câu 1 dùng kính ngữ sai chủ thể và vô nghĩa.",
      keyPhrases: ["どう行けばいいですか：nên đi thế nào", "行き方：cách đi", "案内する：hướng dẫn, dẫn đường"]
    },

    // ==================== 即時応答 ====================
    {
      id: "sokuji-1", type: "sokuji", title: "Chưa về à?",
      situation: "", question: "",
      lines: [{ sp: "M", text: "あれ、山田さん、まだ帰らないの？" }],
      linesVi: ["Ơ, chị Yamada vẫn chưa về à?"],
      options: ["うん、もうちょっとで終わるから。", "うん、もう帰ったよ。", "ええ、帰らないでください。"],
      optionsVi: ["Ừ, sắp xong rồi.", "Ừ, về rồi mà.", "Vâng, xin đừng về."],
      answer: 0,
      explain: "Được hỏi 'chưa về à?' → giải thích lý do còn ở lại. 'Về rồi' mâu thuẫn; 'xin đừng về' sai vai.",
      keyPhrases: ["まだ〜ないの？：vẫn chưa … à?", "もうちょっとで：chút nữa là"]
    },
    {
      id: "sokuji-2", type: "sokuji", title: "Nhờ khiêng đồ",
      situation: "", question: "",
      lines: [{ sp: "F", text: "この荷物、運ぶの、手伝ってもらえない？" }],
      linesVi: ["Giúp mình khiêng đống đồ này được không?"],
      options: ["うん、手伝ってもらうよ。", "いいよ。どこに運べばいい？", "ありがとう、助かった。"],
      optionsVi: ["Ừ, mình sẽ nhờ giúp.", "Được. Mang đến đâu?", "Cảm ơn, đỡ quá."],
      answer: 1,
      explain: "〜てもらえない？ = nhờ vả. Người được nhờ đồng ý: いいよ. Câu 1 sai chiều (もらう là người nhờ nói); câu 3 là lời người được giúp.",
      keyPhrases: ["〜てもらえない？：nhờ … được không?", "助かる：đỡ quá, được cứu"]
    },
    {
      id: "sokuji-3", type: "sokuji", title: "Chỗ này trống không?",
      situation: "", question: "",
      lines: [{ sp: "M", text: "すみません、この席、空いていますか。" }],
      linesVi: ["Xin lỗi, chỗ này còn trống không ạ?"],
      options: ["はい、空いてきました。", "いいえ、結構です。", "ええ、どうぞ。"],
      optionsVi: ["Vâng, đã trống dần ra.", "Không, tôi không cần.", "Vâng, mời anh."],
      answer: 2,
      explain: "Trả lời tự nhiên: ええ、どうぞ (mời ngồi). 結構です là từ chối lời mời, không hợp.",
      keyPhrases: ["空く：trống", "どうぞ：xin mời"]
    },
    {
      id: "sokuji-4", type: "sokuji", title: "Bài kiểm tra dễ hơn nghĩ",
      situation: "", question: "",
      lines: [{ sp: "F", text: "昨日のテスト、思ったより簡単だったね。" }],
      linesVi: ["Bài kiểm tra hôm qua dễ hơn mình nghĩ nhỉ."],
      options: ["え、そう？私は難しかったけど。", "うん、もっと勉強すればよかった。", "じゃあ、簡単にしようか。"],
      optionsVi: ["Ơ, vậy à? Mình thấy khó mà.", "Ừ, giá mà học nhiều hơn.", "Vậy làm cho dễ đi nhé?"],
      answer: 0,
      explain: "思ったより簡単 = dễ hơn tưởng. Câu 1 bày tỏ ý kiến khác hợp lý. Câu 2 (hối hận vì học ít) chỉ hợp khi bài khó.",
      keyPhrases: ["思ったより：hơn mình nghĩ", "〜ばよかった：giá mà đã …"]
    },
    {
      id: "sokuji-5", type: "sokuji", title: "Trưởng phòng đã xem tài liệu chưa?",
      situation: "", question: "",
      lines: [{ sp: "F", text: "部長、会議の資料、ご覧になりましたか。" }],
      linesVi: ["Thưa trưởng phòng, anh đã xem tài liệu cuộc họp chưa ạ?"],
      options: ["はい、ご覧になりました。", "ああ、さっき見たよ。", "いや、見せてあげるよ。"],
      optionsVi: ["Vâng, tôi đã xem (dùng kính ngữ cho mình – sai).", "À, lúc nãy tôi xem rồi.", "Không, tôi sẽ cho cô xem."],
      answer: 1,
      explain: "ご覧になる là tôn kính ngữ của 見る; người trả lời (trưởng phòng) KHÔNG dùng tôn kính ngữ cho chính mình → さっき見たよ.",
      keyPhrases: ["ご覧になる：(tôn kính) xem", "さっき：lúc nãy"]
    },
    {
      id: "sokuji-6", type: "sokuji", title: "Mang ô theo đi",
      situation: "", question: "",
      lines: [{ sp: "F", text: "雨、降りそうだから、傘、持っていったら？" }],
      linesVi: ["Trời có vẻ sắp mưa, mang ô theo đi?"],
      options: ["もう降ってきたんだね。", "傘を貸してくれて、ありがとう。", "そうだね、持っていくよ。"],
      optionsVi: ["Mưa rồi à.", "Cảm ơn đã cho mượn ô.", "Ừ nhỉ, mình sẽ mang theo."],
      answer: 2,
      explain: "〜たら？ = lời khuyên. Đáp: そうだね、持っていくよ. 降りそう = 'có vẻ sắp mưa', chưa mưa → câu 1 sai.",
      keyPhrases: ["〜そう：có vẻ sắp", "〜たら？：sao không … (khuyên)"]
    },
    {
      id: "sokuji-7", type: "sokuji", title: "Ăn bánh được không?",
      situation: "", question: "",
      lines: [{ sp: "M", text: "このケーキ、いただいてもいいですか。" }],
      linesVi: ["Tôi ăn cái bánh này được không ạ?"],
      options: ["ええ、いただいてください。", "どうぞ、召し上がってください。", "いいえ、まだ食べていません。"],
      optionsVi: ["Vâng, xin hãy 'nhận' (dùng khiêm nhường ngữ cho người khác – sai).", "Xin mời anh dùng.", "Không, tôi chưa ăn."],
      answer: 1,
      explain: "いただく là khiêm nhường ngữ, chỉ dùng cho bản thân. Mời người khác ăn phải dùng tôn kính ngữ 召し上がる.",
      keyPhrases: ["いただく：(khiêm nhường) ăn, nhận", "召し上がる：(tôn kính) ăn, uống"]
    },
    {
      id: "sokuji-8", type: "sokuji", title: "Đi nhậu được không?",
      situation: "", question: "",
      lines: [{ sp: "F", text: "田中さん、来週の飲み会、来られそう？" }],
      linesVi: ["Anh Tanaka, buổi nhậu tuần sau anh có đến được không?"],
      options: ["ごめん、その日はちょっと。", "うん、来てくれるといいね。", "うん、もう来たよ。"],
      optionsVi: ["Xin lỗi, hôm đó thì hơi...", "Ừ, mong là họ đến nhỉ.", "Ừ, đến rồi mà."],
      answer: 0,
      explain: "来られそう？ = có vẻ đến được không. ちょっと… là từ chối khéo. Câu 3 sai thì (tuần sau mới diễn ra).",
      keyPhrases: ["来られる：có thể đến", "その日はちょっと：hôm đó thì hơi khó"]
    },
    {
      id: "sokuji-9", type: "sokuji", title: "Quên ví",
      situation: "", question: "",
      lines: [{ sp: "M", text: "あ、しまった。財布、家に忘れてきちゃった。" }],
      linesVi: ["Ôi chết. Mình để quên ví ở nhà rồi."],
      options: ["忘れなくて、よかったね。", "財布、買ってあげたの？", "じゃ、今日は私が払っておくよ。"],
      optionsVi: ["May mà không quên nhỉ.", "Cậu mua ví tặng ai à?", "Vậy hôm nay để mình trả trước cho."],
      answer: 2,
      explain: "しまった + 〜ちゃった (てしまった) = lỡ quên ví. Phản ứng hợp lý: đề nghị trả giúp.",
      keyPhrases: ["しまった：chết rồi (khi lỡ làm gì)", "〜ちゃった：lỡ … mất"]
    },
    {
      id: "sokuji-10", type: "sokuji", title: "Xin gia hạn báo cáo",
      situation: "", question: "",
      lines: [{ sp: "F", text: "先生、レポートの締め切り、延ばしていただけませんか。" }],
      linesVi: ["Thưa thầy, thầy có thể gia hạn hạn nộp báo cáo cho em được không ạ?"],
      options: ["うん、延ばしてもらおう。", "しかたないね。じゃ、月曜日までだよ。", "はい、延ばしていただきます。"],
      optionsVi: ["Ừ, nhờ người ta gia hạn đi.", "Đành vậy. Vậy hạn đến thứ Hai nhé.", "Vâng, tôi xin được gia hạn."],
      answer: 1,
      explain: "〜ていただけませんか = nhờ rất lịch sự. Thầy (người được nhờ) đồng ý: しかたないね…. Câu 1 và 3 là lời của người đi nhờ.",
      keyPhrases: ["締め切り：hạn chót", "延ばす：kéo dài, gia hạn", "〜ていただけませんか：xin … giúp được không ạ"]
    }
  ]
};
