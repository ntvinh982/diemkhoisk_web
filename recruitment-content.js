'use strict';
const CONTENT_KEY = 'diem-khoi-recruitment-content-v1';
const DEFAULT_RECRUITMENT_CONTENT = {
  "version": 1,
  "revision": 1,
  "updatedAt": "2026-12-22T01:37:10.555Z",
  "faq": [
    {
      "id": "faq_1",
      "category": "Công việc",
      "question": "Host livestream làm những công việc gì?",
      "answer": "Host chuẩn bị chủ đề, trang phục, trang điểm, âm thanh, ánh sáng và đường truyền; dẫn dắt phiên LIVE, trò chuyện và thể hiện năng khiếu phù hợp; chăm sóc cộng đồng, theo dõi kết quả và phối hợp với vận hành. Mục tiêu là xây dựng hình ảnh tích cực và phát triển cộng đồng người xem.",
      "active": true
    },
    {
      "id": "faq_2",
      "category": "Công việc",
      "question": "Chưa biết PK hoặc chưa từng livestream có thể ứng tuyển không?",
      "answer": "Bạn có thể gửi hồ sơ để được phỏng vấn và LIVE thử. Năng lực và nhu cầu hướng dẫn được đánh giá trước khi thống nhất lộ trình. Nộp hồ sơ không đồng nghĩa chắc chắn được tiếp nhận; nội dung LIVE, bao gồm hoạt động PK nếu được bố trí, sẽ được hướng dẫn cụ thể.",
      "active": true
    },
    {
      "id": "faq_4",
      "category": "Công việc",
      "question": "Sử dụng tài khoản cá nhân hay tài khoản công ty?",
      "answer": "Tài liệu hiện tại chưa quy định quyền sở hữu, cấp quyền và bàn giao tài khoản LIVE. Bạn cần trao đổi với tuyển dụng trước khi nhận việc. Biểu mẫu ứng tuyển không yêu cầu mật khẩu mạng xã hội.",
      "active": true
    },
    {
      "id": "faq_6",
      "category": "Ứng tuyển",
      "question": "Không có kinh nghiệm có ứng tuyển được không?",
      "answer": "Bạn có thể ứng tuyển và được đánh giá qua phỏng vấn, LIVE thử. Công ty xem xét khả năng giao tiếp, lắng nghe, học hỏi và sự kiên trì; năng khiếu phù hợp là lợi thế.",
      "active": true
    },
    {
      "id": "faq_7",
      "category": "Ứng tuyển",
      "question": "Có bắt buộc biết hát, nhảy hoặc ngoại ngữ không?",
      "answer": "Tài liệu ưu tiên ứng viên có khả năng ca hát, nhảy, ngoại ngữ hoặc năng khiếu phù hợp. Khả năng giao tiếp, lắng nghe, học hỏi và kiên trì cũng được xem xét qua phỏng vấn và LIVE thử; tài liệu không đặt ngưỡng chiều cao hoặc cân nặng cụ thể.",
      "active": true
    },
    {
      "id": "faq_9",
      "question": "Bao nhiêu tuổi có thể ứng tuyển? Nam có được nộp hồ sơ không?",
      "active": true,
      "category": "Điều kiện ứng tuyển",
      "answer": "Đợt tuyển hiện tại dành cho độ tuổi lao động từ 18 tuổi trở lên và ưu tiên nữ."
    },
    {
      "id": "faq_10",
      "category": "Online tại nhà",
      "question": "Có thể làm online tại nhà không?",
      "answer": "Có. LIVE 4 giờ/ngày, đạt từ 350K coin/tháng nhận 3.500.000 đồng/tháng. Chưa đạt thì không nhận khoản lương này. Bạn cần chuẩn bị không gian, thiết bị và đường truyền phù hợp.",
      "active": true
    },
    {
      "id": "faq_11",
      "category": "Thử việc",
      "question": "Thử việc nhận bao nhiêu?",
      "answer": "Thử việc một tháng, thu nhập 7.770.000–9.250.000 đồng/tháng tùy từng ứng viên. Chính sách tại công ty áp dụng thử nghiệm cho 10 Host đầu tiên.",
      "active": true
    },
    {
      "id": "faq_12",
      "category": "Thử việc",
      "question": "Kết thúc thử việc sớm được thanh toán thế nào?",
      "answer": "Mức 259.000 đồng/ngày áp dụng khi kết thúc sớm do không đáp ứng thời gian hoặc trạng thái, phong độ làm việc. Các lý do khác và kỳ thanh toán cần được xác nhận riêng.",
      "active": true
    },
    {
      "id": "faq_13",
      "category": "Lương và KPI",
      "question": "Dưới 600K coin có mất toàn bộ lương không?",
      "answer": "Với Host chính thức tại công ty, dưới 600K coin/tháng không nhận thưởng doanh thu 1.110.000 đồng. Vẫn tính phần bảo đảm cơ bản và các thưởng khác đủ điều kiện; nếu đủ bốn khoản còn lại, tổng là 8.880.000–9.990.000 đồng. Online tại nhà áp dụng điều kiện riêng.",
      "active": true
    },
    {
      "id": "faq_14",
      "category": "Lương và KPI",
      "question": "Thu nhập chính thức gồm những khoản nào?",
      "answer": "Phần bảo đảm cơ bản 4.440.000–5.550.000 đồng/tháng + thưởng KPI đủ điều kiện, tối đa 5.550.000 đồng + thưởng thành tích 7.400.000 đồng khi đạt mốc 1M coin/tháng.",
      "active": true
    },
    {
      "id": "faq_16",
      "category": "Lương và KPI",
      "question": "Có những khoản thưởng hằng tháng nào?",
      "answer": "Thái độ tốt: 1.850.000 đồng; đạt từ 600K coin/tháng: 1.110.000 đồng; chăm sóc khách hàng đạt yêu cầu: 1.110.000 đồng; đúng giờ: 740.000 đồng; đến làm ngày mưa: 740.000 đồng, trừ thời tiết cực đoan. Tổng tối đa 5.550.000 đồng khi đủ năm điều kiện.",
      "active": true
    },
    {
      "id": "faq_17",
      "category": "Lương và KPI",
      "question": "Khi nào trả lương? Có thêm hoa hồng riêng không?",
      "answer": "Ngày chốt, ngày trả tiền và cách tính tháng không đủ công cần xác nhận trước khi nhận việc. Cơ cấu đang công bố gồm phần bảo đảm cơ bản, thưởng KPI đủ điều kiện và thưởng thành tích mốc 1M; chưa công bố thêm công thức hoa hồng riêng.",
      "active": true
    },
    {
      "id": "faq_18",
      "category": "Thử việc",
      "question": "Lộ trình đào tạo và đánh giá được tổ chức ra sao?",
      "answer": "Host tham gia hướng dẫn, luyện tập và đánh giá theo lộ trình thống nhất; tiếp nhận góp ý và phối hợp lên kế hoạch nội dung. Tài liệu quy định thử việc một tháng. Lịch đào tạo và người hướng dẫn cụ thể cần trao đổi với tuyển dụng.",
      "active": true
    },
    {
      "id": "faq_20",
      "category": "Công việc",
      "question": "Cần chuẩn bị gì cho phiên LIVE?",
      "answer": "Chuẩn bị chủ đề, tiết mục, trang phục, trang điểm, hình ảnh, âm thanh, ánh sáng và đường truyền. Với hình thức tại nhà, bạn chủ động kiểm tra không gian và thiết bị. Danh mục hỗ trợ, trang phục và dụng cụ cụ thể cần được xác nhận; không mặc định mọi chi phí đều do công ty chi trả.",
      "active": true
    },
    {
      "id": "faq_21",
      "category": "Lịch làm việc",
      "question": "Làm tại công ty có phải LIVE liên tục 8 giờ không?",
      "answer": "Lịch quy định là 7 giờ làm việc cộng 1 giờ trang điểm và ăn uống mỗi ngày, áp dụng cả thử việc và chính thức. Cách bố trí phiên LIVE, nghỉ và giờ ca cụ thể cần được thống nhất với vận hành; tài liệu không yêu cầu LIVE liên tục 8 giờ.",
      "active": true
    },
    {
      "id": "faq_22",
      "category": "Lịch làm việc",
      "question": "Làm mấy ngày mỗi tuần? Có hình thức bán thời gian không?",
      "answer": "Tại công ty: 6 ngày/tuần, nghỉ 1 ngày/tuần; mỗi ngày 7 giờ làm việc cộng 1 giờ trang điểm và ăn uống. Online tại nhà: LIVE 4 giờ/ngày theo cơ chế riêng. Giờ bắt đầu ca, ngày nghỉ và lịch áp dụng cho online cần trao đổi trước khi nhận việc.",
      "active": true
    },
    {
      "id": "faq_23",
      "question": "Phỏng vấn và làm việc tại đâu?",
      "active": true,
      "category": "Lịch làm và địa điểm",
      "answer": "Phỏng vấn tại Smart Hotel, địa chỉ 29K8/4B, KV8, phường Tân An, Cần Thơ. Bạn vui lòng liên hệ trước để được xác nhận lịch hẹn."
    },
    {
      "id": "faq_24",
      "category": "Ứng tuyển",
      "question": "Chưa thể bắt đầu ngay có được gửi hồ sơ không?",
      "answer": "Bạn có thể ghi ngày dự kiến bắt đầu hoặc nhu cầu trao đổi trong hồ sơ. Bộ phận tuyển dụng xác nhận lịch phỏng vấn, thử việc và tiếp nhận; chưa có cam kết giữ chỗ khi hai bên chưa thống nhất.",
      "active": true
    },
    {
      "id": "faq_25",
      "category": "Ứng tuyển",
      "question": "Quy trình từ ứng tuyển đến chính thức gồm những bước nào?",
      "answer": "Gửi hồ sơ → trao đổi, phỏng vấn và LIVE thử → thống nhất điều kiện thử việc → thử việc một tháng → hoàn thành thử việc rồi ký hợp đồng chính thức. Lịch và yêu cầu tiếp nhận được tuyển dụng xác nhận với từng ứng viên.",
      "active": true
    },
    {
      "id": "faq_27",
      "category": "Ứng tuyển",
      "question": "Khi nào ký hợp đồng chính thức?",
      "answer": "Theo tài liệu, sau khi hoàn thành một tháng thử việc, Host ký hợp đồng chính thức. Các điều khoản, hồ sơ và thủ tục trước khi bắt đầu cần được trao đổi, thống nhất riêng; biểu mẫu ứng tuyển không thay thế hợp đồng.",
      "active": true
    },
    {
      "id": "faq_29",
      "category": "Ứng tuyển",
      "question": "Ứng tuyển có phải mua thiết bị hoặc đặt cọc không?",
      "answer": "Biểu mẫu không có bước thu tiền hoặc đặt cọc. Tài liệu hiện tại chưa quy định đầy đủ phí, đặt cọc hoặc danh mục thiết bị được cấp. Với online tại nhà, cần kiểm tra điều kiện không gian, thiết bị và mạng; hãy xác nhận các chi phí trước khi nhận việc.",
      "active": true
    },
    {
      "id": "faq_30",
      "question": "Nộp hồ sơ cần CV, giấy tờ cá nhân hoặc mật khẩu không?",
      "active": true,
      "category": "Tuyển chọn, hợp đồng và hồ sơ",
      "answer": "Bước đầu không bắt buộc CV chuyên nghiệp, giấy tờ định danh hoặc mật khẩu mạng xã hội. Bạn cung cấp thông tin liên hệ và những mục cần thiết trong biểu mẫu."
    },
    {
      "id": "faq_20261222_scope",
      "category": "Chính sách",
      "question": "Chính sách này áp dụng cho ai?",
      "answer": "Cơ cấu tại công ty là chính sách thử nghiệm cho 10 Host đầu tiên, có thể xem xét điều chỉnh sau một tháng theo dữ liệu tuyển dụng. Ứng viên đặc biệt xuất sắc được trao đổi riêng. Không suy ra số suất còn lại hoặc chế độ cho người thứ 11. Hình thức online tại nhà được trình bày thành mục riêng.",
      "active": true
    },
    {
      "id": "faq_20261222_base",
      "category": "Lương và KPI",
      "question": "Thu nhập chính thức tại công ty được tính như thế nào?",
      "answer": "Tổng thu nhập là 9.990.000–11.100.000 đồng/tháng khi đạt từ 600K đến dưới 1M coin và đủ 5 điều kiện thưởng. Khi đạt 1M coin và đủ điều kiện, tổng là 17.390.000–18.500.000 đồng/tháng. Các tổng này đã gồm lương cơ bản 4.440.000–5.550.000 đồng và các khoản thưởng tương ứng; thưởng xét riêng từng khoản, không tự động nhận đủ.",
      "active": true
    },
    {
      "id": "faq_20261222_600k",
      "category": "Lương và KPI",
      "question": "Đạt từ 600K đến dưới 1M coin thì nhận bao nhiêu?",
      "answer": "Nếu đủ cả năm khoản thưởng, tổng là 9.990.000–11.100.000 đồng/tháng. Chưa có thưởng thành tích mốc 1M. Khoản thưởng nào chưa đủ điều kiện sẽ không được tính.",
      "active": true
    },
    {
      "id": "faq_20261222_1m",
      "category": "Lương và KPI",
      "question": "Đạt 1M coin được thưởng bao nhiêu?",
      "answer": "Đạt 1M coin quà tặng/tháng được cộng thêm 7.400.000 đồng. Nếu đồng thời đủ năm KPI, tổng gồm lương cơ bản, thưởng KPI và thưởng thành tích là 17.390.000–18.500.000 đồng.",
      "active": true
    },
    {
      "id": "faq_20261222_higher",
      "category": "Lương và KPI",
      "question": "Có mức thưởng thành tích cao hơn 1M không?",
      "answer": "Hiện chỉ công bố thưởng thành tích ở mốc 1M coin. Các mức cao hơn cần được xác nhận khi có chính sách mới.",
      "active": true
    },
    {
      "id": "faq_20261222_community",
      "category": "Lương và KPI",
      "question": "Thưởng tương tác và phát triển kênh LIVE được xét thế nào?",
      "answer": "Thưởng 1.110.000 đồng/tháng khi đồng thời đủ 3 tiêu chí trên kênh LIVE: trên 30.000 lượt thích mỗi phiên LIVE (tính theo ngày); tăng thêm 1.000 lượt theo dõi so với số ghi nhận ngày xác nhận hợp đồng chính thức đến cuối tháng đó; 100 người tham gia fanclub trong tháng. Kỳ xét lượt theo dõi tiếp theo cần được thống nhất.",
      "active": true
    },
    {
      "id": "faq_20261222_rain",
      "category": "Lương và KPI",
      "question": "Thưởng ngày mưa được xét như thế nào?",
      "answer": "Khoản 740.000 đồng dành cho việc vẫn đến làm ngày mưa, trừ thời tiết cực đoan. Cách xét tháng không có ngày mưa và số ngày cần đáp ứng phải được thống nhất khi đối soát.",
      "active": true
    },
    {
      "id": "faq_20261222_attitude",
      "category": "Lương và KPI",
      "question": "Thưởng thái độ và đúng giờ là bao nhiêu?",
      "answer": "Thái độ tốt: 1.850.000 đồng; đi làm đúng giờ: 740.000 đồng. Hai khoản được xét riêng; thang đánh giá và điều kiện cụ thể cần được trao đổi trước khi nhận việc.",
      "active": true
    },
    {
      "id": "faq_20261222_coins",
      "category": "Chính sách",
      "question": "350K, 600K và 1M là gì?",
      "answer": "Đây là coin quà tặng để xét KPI theo tháng. K là nghìn coin, M là triệu coin. Mốc KPI không phải số tiền lương hoặc số tiền Host được rút.",
      "active": true
    },
    {
      "id": "faq_20261222_rates",
      "category": "Chính sách",
      "question": "Tổng thu nhập minh họa có phải tiền thực nhận không?",
      "answer": "Các tổng được nêu có điều kiện nhận thưởng. Tiền thực nhận còn phụ thuộc khấu trừ, kỳ công và nội dung thỏa thuận; cần xác nhận trước khi nhận việc.",
      "active": true
    },
    {
      "id": "faq_20261222_onlinepay",
      "category": "Online tại nhà",
      "question": "Online tại nhà nhận lương thế nào?",
      "answer": "LIVE 4 giờ/ngày, đạt từ 350K coin/tháng nhận 3.500.000 đồng/tháng. Đây là cơ chế riêng, không cộng với cơ cấu lương tại công ty.",
      "active": true
    },
    {
      "id": "faq_20261222_onlinenot",
      "category": "Online tại nhà",
      "question": "Chưa đạt 350K coin có nhận 3.500.000 VNĐ không?",
      "answer": "Không. Chưa đạt 350K coin/tháng thì không nhận khoản lương 3.500.000 VNĐ. Đây là điều kiện riêng của online tại nhà; cách đối soát các khoản khác phải được xác nhận riêng.",
      "active": true
    },
    {
      "id": "faq_20261222_extra",
      "category": "Online tại nhà",
      "question": "Làm thêm ngoài 4 giờ LIVE được tính thế nào?",
      "answer": "Mức làm thêm là 33.000 đồng/giờ ngoài 4 giờ LIVE/ngày. Điều kiện duyệt giờ và cách xử lý khi chưa đạt KPI cần thống nhất trước khi làm thêm.",
      "active": true
    },
    {
      "id": "faq_20261222_contract",
      "category": "Ứng tuyển",
      "question": "Bảo hiểm, thuế và tháng không đủ công được tính thế nào?",
      "answer": "Bản hiện tại chưa quy định đầy đủ bảo hiểm, thuế, khấu trừ, cách tính tháng đầu hoặc nghỉ giữa tháng. Các khoản cần được làm rõ trong trao đổi và văn bản áp dụng; không xem tổng minh họa là tiền thực nhận sau khấu trừ.",
      "active": true
    }
  ],
  "screening": [
    {
      "id": "age",
      "question": "Bạn đã đủ 18 tuổi chưa?",
      "help": "Đợt tuyển hiện tại dành cho ứng viên từ 18 tuổi trở lên.",
      "type": "choice",
      "required": true,
      "active": true,
      "options": [
        {
          "id": "yes",
          "text": "Đã đủ 18 tuổi",
          "result": "ready"
        },
        {
          "id": "no",
          "text": "Chưa đủ 18 tuổi",
          "result": "review"
        }
      ]
    },
    {
      "id": "location",
      "question": "Bạn muốn làm tại công ty hay online tại nhà?",
      "help": "Tại công ty ở Cần Thơ hoặc online tại nhà theo cơ chế riêng.",
      "type": "choice",
      "required": true,
      "active": true,
      "options": [
        {
          "id": "yes",
          "text": "Tại công ty ở Cần Thơ",
          "result": "ready"
        },
        {
          "id": "online",
          "text": "Online tại nhà, LIVE 4 giờ/ngày",
          "result": "ready"
        },
        {
          "id": "discuss",
          "text": "Cần tư vấn hình thức phù hợp",
          "result": "discuss"
        }
      ]
    },
    {
      "id": "live",
      "question": "Bạn có sẵn sàng tìm hiểu công việc trò chuyện và PK trước camera không?",
      "help": "Chưa biết PK hoặc chưa có kinh nghiệm vẫn có thể ứng tuyển.",
      "type": "choice",
      "required": true,
      "active": true,
      "options": [
        {
          "id": "yes",
          "text": "Có",
          "result": "ready"
        },
        {
          "id": "discuss",
          "text": "Muốn được xem ví dụ trước",
          "result": "discuss"
        },
        {
          "id": "no",
          "text": "Không muốn làm phần việc này",
          "result": "review"
        }
      ]
    },
    {
      "id": "schedule",
      "question": "Bạn có thể đáp ứng lịch của hình thức đã chọn không?",
      "help": "Tại công ty: 6 ngày/tuần; mỗi ngày 7 giờ làm việc + 1 giờ trang điểm, ăn uống. Online tại nhà: LIVE 4 giờ/ngày; lịch cụ thể cần thống nhất.",
      "type": "choice",
      "required": true,
      "active": true,
      "options": [
        {
          "id": "yes",
          "text": "Có thể đáp ứng",
          "result": "ready"
        },
        {
          "id": "discuss",
          "text": "Cần trao đổi giờ ca và ngày nghỉ",
          "result": "discuss"
        },
        {
          "id": "no",
          "text": "Hiện chưa thể đáp ứng",
          "result": "review"
        }
      ]
    },
    {
      "id": "start",
      "question": "Khi nào bạn có thể bắt đầu?",
      "help": "Ghi ngày dự kiến hoặc “Cần trao đổi”.",
      "type": "text",
      "required": true,
      "active": true,
      "options": []
    },
    {
      "id": "q_mxmojpat_jhukvm",
      "question": "Bạn mong muốn thu nhập bao nhiêu mỗi tháng?",
      "active": true,
      "type": "choice",
      "help": "Đây là mong muốn để tư vấn, không phải mức thu nhập công ty cam kết.",
      "required": true,
      "options": [
        {
          "id": "yes",
          "text": "12.000.000đ/tháng",
          "result": "ready"
        },
        {
          "id": "discuss",
          "text": "20.000.000đ/tháng",
          "result": "ready"
        },
        {
          "id": "o_mxmojw4c_brb2h2",
          "text": "30.000.000đ/tháng",
          "result": "ready"
        },
        {
          "id": "o_mxmojza2_m18d0m",
          "text": "40.000.000đ/tháng",
          "result": "ready"
        },
        {
          "id": "o_mxmok4l4_uhwqaw",
          "text": "Trên 50.000.000đ/tháng",
          "result": "ready"
        }
      ]
    }
  ],
  "applicationFormUpdate": "2026-12-14",
  "policyUpdate": "2026-12-22-docs-v1",
  "fxUpdate": "2026-12-22-rmb3700",
  "presentationUpdate": "2026-12-22-vnd-public",
  "incomeClarityUpdate": "2026-12-22-live-engagement"
};

const SCREEN_LABELS = {ready:'Phù hợp sơ bộ',discuss:'Cần giải thích thêm',review:'Cần HR xem lại',unknown:'Chưa sàng lọc'};
let contentStorageOK = true;
let contentStorageMessage = '';
let contentTab = 'faq';
let contentSearch = '';
let editingContent = null;
let recruitmentContent = window.DK_ONLINE ? cloneContent(DEFAULT_RECRUITMENT_CONTENT) : readRecruitmentContent();
function validContent(c){
  const short=(v,n)=>typeof v==='string'&&v.length<=n;
  const ids=rows=>rows.every(x=>x&&typeof x.id==='string')&&new Set(rows.map(x=>x.id)).size===rows.length;
  return c&&c.version===1&&Number.isSafeInteger(c.revision)&&c.revision>0&&Array.isArray(c.faq)&&Array.isArray(c.screening)&&c.faq.length<=200&&c.screening.length<=50&&ids(c.faq)&&ids(c.screening)&&
    c.faq.every(x=>x&&/^[a-z0-9_-]+$/i.test(x.id)&&short(x.question,500)&&x.question.trim()&&short(x.answer,8000)&&x.answer.trim()&&short(x.category,100)&&typeof x.active==='boolean')&&
    c.screening.every(x=>x&&/^[a-z0-9_-]+$/i.test(x.id)&&short(x.question,500)&&x.question.trim()&&short(x.help,2000)&&['choice','text'].includes(x.type)&&typeof x.active==='boolean'&&typeof x.required==='boolean'&&Array.isArray(x.options)&&x.options.length<=20&&ids(x.options)&&
      (x.type==='text'||x.options.length>=2)&&x.options.every(o=>o&&/^[a-z0-9_-]+$/i.test(o.id)&&short(o.text,500)&&o.text.trim()&&['ready','discuss','review'].includes(o.result)));
}
function cloneContent(x){return JSON.parse(JSON.stringify(x));}
function readRecruitmentContent(){
  try{
    const raw=localStorage.getItem(CONTENT_KEY);
    if(!raw)return cloneContent(DEFAULT_RECRUITMENT_CONTENT);
    const parsed=JSON.parse(raw);
    if(!validContent(parsed))throw Error('invalid');
    return parsed;
  }catch(e){contentStorageOK=false;contentStorageMessage='Không đọc được nội dung đã lưu. Đang hiển thị bộ mặc định; dữ liệu cũ chưa bị ghi đè. Cần khôi phục bộ nhớ trước khi chỉnh sửa.';return cloneContent(DEFAULT_RECRUITMENT_CONTENT);}
}
function writeRecruitmentContent(next){
  if(!contentStorageOK)throw Error(contentStorageMessage);
  const saved=localStorage.getItem(CONTENT_KEY);
  if(saved&&JSON.parse(saved).revision!==recruitmentContent.revision)throw Error('Nội dung vừa được sửa ở thẻ khác. Tải lại Cài đặt trước khi lưu.');
  next.version=1;next.revision=recruitmentContent.revision+1;next.updatedAt=new Date().toISOString();
  if(!validContent(next))throw Error('Nội dung chưa hợp lệ. Kiểm tra câu hỏi, câu trả lời và lựa chọn.');
  try{localStorage.setItem(CONTENT_KEY,JSON.stringify(next));}catch(e){throw Error('Không lưu được nội dung vào trình duyệt. Thay đổi chưa được áp dụng; hãy giữ lại nội dung vừa nhập.');}
  recruitmentContent=next;
}
function contentId(prefix){return prefix+'_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,8);}
function activeScreening(){return recruitmentContent.screening.filter(q=>q.active);}
function faqMarkup(){
  const rows=recruitmentContent.faq.filter(q=>q.active);
  return `<section class="faq-section" aria-labelledby="faqTitle"><div class="section-heading"><div><span class="eyebrow">HIỂU NGHỀ TRƯỚC KHI ỨNG TUYỂN</span><h2 id="faqTitle">Câu hỏi thường gặp</h2></div><span class="tag">${rows.length} câu</span></div><label class="field">Tìm điều bạn muốn biết<input class="input" type="search" id="faqSearch" placeholder="Lương, PK, đào tạo, lịch làm…"></label><div class="faq-list">${rows.map((q,i)=>`<details data-faq-extra="${i>=6}" class="faq-item" data-faq-search="${esc((q.question+' '+q.answer+' '+q.category).toLocaleLowerCase('vi'))}"><summary>${esc(q.question)}</summary><div class="faq-answer"><span class="tag">${esc(q.category||'Thông tin chung')}</span><p>${esc(q.answer)}</p></div></details>`).join('')}</div><button type="button" class="button faq-expand" id="faqExpand" aria-expanded="false">Xem tất cả câu hỏi</button><p class="help-text" id="faqEmpty" hidden>Chưa có câu trả lời phù hợp. Bạn có thể ghi câu hỏi trong hồ sơ.</p></section>`;
}
function screeningMarkup(internal=false){
  const rows=activeScreening();
  return `<fieldset class="screening-fieldset"><legend>Tìm hiểu mức độ phù hợp</legend><p class="help-text">${internal?'Ghi nhận câu trả lời đã trao đổi; để trống nếu chưa có thông tin.':'Chọn câu trả lời phù hợp. Bạn có thể chọn “Cần trao đổi” nếu muốn tìm hiểu thêm.'}</p>${rows.map(q=>`<label class="field screening-field">${esc(q.question)}${q.required&&!internal?' *':''}${q.type==='choice'?`<select name="screen_${q.id}" ${q.required&&!internal?'required':''}><option value="">${internal?'Chưa trao đổi':'Chọn câu trả lời'}</option>${q.options.map(o=>`<option value="${o.id}">${esc(o.text)}</option>`).join('')}</select>`:`<input class="input" name="screen_${q.id}" maxlength="1000" ${q.required&&!internal?'required':''} placeholder="Câu trả lời của bạn">`}${q.help?`<small>${esc(q.help)}</small>`:''}</label>`).join('')}<p id="screeningStatus" class="help-text" role="status"></p></fieldset>`;
}
function collectScreening(data,internal=false){
  const answers=[];
  for(const q of activeScreening()){
    const value=String(data['screen_'+q.id]||'').trim();
    if(!value){if(q.required&&!internal)throw Error('Vui lòng trả lời: '+q.question);continue;}
    const option=q.type==='choice'?q.options.find(o=>o.id===value):null;
    if(q.type==='choice'&&!option)throw Error('Lựa chọn không còn hợp lệ. Vui lòng kiểm tra lại: '+q.question);
    if(value.length>1000)throw Error('Câu trả lời quá dài: '+q.question);
    answers.push({id:q.id,question:q.question,type:q.type,value,answer:option?option.text:value,result:option?option.result:'ready',help:q.help});
  }
  const missing=activeScreening().some(q=>q.required&&!answers.some(a=>a.id===q.id));
  const result=answers.some(a=>a.result==='review')?'review':answers.some(a=>a.result==='discuss')?'discuss':(!answers.length||missing)?'unknown':'ready';
  return {revision:recruitmentContent.revision,submittedAt:new Date().toISOString(),result,answers};
}
function screeningDetail(c){
  const s=c.screening;
  if(!s)return '<section class="detail-section"><h3>Sàng lọc ban đầu</h3><p>Hồ sơ cũ chưa có câu trả lời sàng lọc.</p></section>';
  return `<section class="detail-section"><h3>Sàng lọc ban đầu <span class="tag ${s.result==='ready'?'green':'warm'}">${esc(SCREEN_LABELS[s.result]||SCREEN_LABELS.unknown)}</span></h3><p>Nội dung số ${esc(s.revision)} tại lúc nộp. Đây là nhãn hỗ trợ trao đổi; HR quyết định bước tiếp theo.</p><dl class="screening-answers">${s.answers.map(a=>`<div><dt>${esc(a.question)}</dt><dd>${esc(a.answer)}${a.result!=='ready'?` <span class="tag warm">${esc(SCREEN_LABELS[a.result]||'Cần trao đổi')}</span>`:''}</dd></div>`).join('')||'<p>Chưa ghi nhận câu trả lời.</p>'}</dl></section>`;
}
function renderSettings(){
  const rows=recruitmentContent[contentTab];
  $('#main').innerHTML=header('NỘI DUNG TUYỂN DỤNG','Cài đặt nội dung.','Sửa FAQ và câu hỏi sàng lọc hiển thị trên trang ứng tuyển.',false)+`<div class="callout">${window.DK_ONLINE?'Thay đổi được lưu trên máy chủ và áp dụng cho hồ sơ nộp sau đó. Quyền sửa do máy chủ kiểm tra. Hồ sơ cũ giữ nguyên câu hỏi và câu trả lời lúc nộp.':'Thay đổi được lưu trên trình duyệt này và áp dụng cho hồ sơ gửi sau đó. Hồ sơ cũ giữ nguyên câu hỏi và câu trả lời lúc nộp. Bản mẫu chưa có đăng nhập hay phân quyền thực tế.'}</div>${contentStorageMessage?`<p class="error" role="alert">${esc(contentStorageMessage)}</p>`:''}<div class="settings-toolbar"><div class="view-switch" role="group" aria-label="Loại nội dung"><button data-content-tab="faq" class="${contentTab==='faq'?'active':''}" aria-pressed="${contentTab==='faq'}">FAQ (${recruitmentContent.faq.length})</button><button data-content-tab="screening" class="${contentTab==='screening'?'active':''}" aria-pressed="${contentTab==='screening'}">Sàng lọc (${recruitmentContent.screening.length})</button></div><button class="button primary" data-content-add="${contentTab}">＋ Thêm ${contentTab==='faq'?'FAQ':'câu sàng lọc'}</button></div><div class="settings-search"><label class="field">Tìm nội dung<input class="input" id="contentSearch" type="search" value="${esc(contentSearch)}" placeholder="Nhập từ khóa câu hỏi hoặc câu trả lời"></label><p class="help-text">Nội dung cho vị trí Host LIVE · Phiên bản ${recruitmentContent.revision}</p></div><div class="content-list">${rows.map((q,i)=>`<article class="content-card" data-content-search="${esc((q.question+' '+(q.answer||q.help)).toLocaleLowerCase('vi'))}"><div class="content-number">${String(i+1).padStart(2,'0')}</div><div class="content-copy"><div class="tags"><span class="tag ${q.active?'green':'warm'}">${q.active?'Đang hiển thị':'Đang ẩn'}</span>${contentTab==='faq'?`<span class="tag">${esc(q.category||'Thông tin chung')}</span>`:`<span class="tag">${q.type==='choice'?'Chọn một đáp án':'Trả lời ngắn'} · ${q.required?'Bắt buộc':'Tùy chọn'}</span>`}</div><h2>${esc(q.question)}</h2><p>${esc(q.answer||q.help||'Chưa có hướng dẫn thêm.')}</p>${contentTab==='screening'&&q.type==='choice'?`<small>${q.options.length} lựa chọn</small>`:''}</div><div class="content-actions"><button class="button" data-content-edit="${q.id}">Sửa</button><button class="button danger" data-content-delete="${q.id}">Xóa</button></div></article>`).join('')||'<p class="empty">Chưa có nội dung. Nhấn Thêm để tạo câu đầu tiên.</p>'}</div><p id="contentEmpty" class="empty" hidden>Không tìm thấy nội dung phù hợp.</p>`;
  $('#contentSearch').addEventListener('input',e=>{contentSearch=e.target.value;filterContentCards();});
  filterContentCards();
}
function filterContentCards(){
  let n=0;const term=contentSearch.toLocaleLowerCase('vi').trim();
  document.querySelectorAll('[data-content-search]').forEach(el=>{el.hidden=!el.dataset.contentSearch.includes(term);if(!el.hidden)n++;});
  $('#contentEmpty').hidden=n>0||!recruitmentContent[contentTab].length;
}
function optionEditor(o){return `<div class="option-editor" data-option-row data-option-id="${esc(o.id)}"><label class="field">Đáp án<input class="input" data-option-text value="${esc(o.text)}" maxlength="500" required></label><label class="field">Nhãn hỗ trợ HR<select data-option-result>${['ready','discuss','review'].map(r=>`<option value="${r}" ${o.result===r?'selected':''}>${SCREEN_LABELS[r]}</option>`).join('')}</select></label><button type="button" class="icon-button" data-remove-option aria-label="Xóa lựa chọn">×</button></div>`;}
function openContentEditor(kind,id){
  const existing=id?recruitmentContent[kind].find(q=>q.id===id):null;
  const q=existing||{id:contentId(kind==='faq'?'faq':'q'),question:'',answer:'',category:'Thông tin chung',help:'',active:true,required:true,type:'choice',options:[{id:'yes',text:'Có',result:'ready'},{id:'discuss',text:'Cần trao đổi',result:'discuss'}]};
  editingContent={kind,id:q.id,isNew:!existing,revision:recruitmentContent.revision};
  $('#contentEditor').innerHTML=`<div class="modal-heading"><div><span class="eyebrow">${kind==='faq'?'CÂU HỎI THƯỜNG GẶP':'SÀNG LỌC ỨNG VIÊN'}</span><h2 id="contentTitle">${existing?'Sửa':'Thêm'} ${kind==='faq'?'FAQ':'câu sàng lọc'}</h2></div><button class="icon-button" type="button" data-close="contentDialog" aria-label="Đóng">×</button></div><form id="contentForm" class="content-editor"><label class="field">Câu hỏi *<textarea name="question" maxlength="500" required>${esc(q.question)}</textarea></label>${kind==='faq'?`<label class="field">Nhóm nội dung<input class="input" name="category" maxlength="100" value="${esc(q.category)}"></label><label class="field">Câu trả lời *<textarea name="answer" rows="7" maxlength="8000" required>${esc(q.answer)}</textarea></label>`:`<label class="field">Giải thích cho ứng viên<textarea name="help" maxlength="2000">${esc(q.help)}</textarea></label><label class="field">Kiểu trả lời<select name="type" id="questionType"><option value="choice" ${q.type==='choice'?'selected':''}>Chọn một đáp án</option><option value="text" ${q.type==='text'?'selected':''}>Trả lời ngắn</option></select></label><div id="optionEditorGroup" ${q.type==='text'?'hidden':''}><p class="help-text">Mỗi lựa chọn có một nhãn giúp HR chuẩn bị trao đổi. Ứng dụng không tự loại hồ sơ.</p><div id="optionRows">${q.options.map(optionEditor).join('')}</div><button type="button" class="button" id="addOption">＋ Thêm lựa chọn</button></div><label class="checkbox-label"><input type="checkbox" name="required" ${q.required?'checked':''}>Bắt buộc ứng viên trả lời</label>`}<label class="checkbox-label"><input type="checkbox" name="active" ${q.active?'checked':''}>Hiển thị trên trang ứng tuyển</label><p class="error" id="contentError" role="alert"></p><div class="modal-footer"><button type="button" class="button" data-close="contentDialog">Hủy</button><button class="button primary" type="submit">Lưu nội dung</button></div></form>`;
  if(kind==='screening'){
    const toggle=()=>{const text=$('#questionType').value==='text';$('#optionEditorGroup').hidden=text;document.querySelectorAll('[data-option-text]').forEach(el=>el.required=!text);};
    $('#questionType').addEventListener('change',toggle);toggle();
    $('#addOption').onclick=()=>{if(document.querySelectorAll('[data-option-row]').length>=20){$('#contentError').textContent='Tối đa 20 lựa chọn cho một câu hỏi.';return;}$('#optionRows').insertAdjacentHTML('beforeend',optionEditor({id:contentId('o'),text:'',result:'discuss'}));};
  }
  $('#contentForm').addEventListener('submit',async e=>{
    e.preventDefault();const f=e.target;const data=Object.fromEntries(new FormData(f));$('#contentError').textContent='';
    try{
      if(recruitmentContent.revision!==editingContent.revision)throw Error('Nội dung đã thay đổi. Đóng và mở lại câu hỏi để sửa phiên bản mới.');
      const item={id:q.id,question:String(data.question||'').trim(),active:data.active==='on'};
      if(!item.question)throw Error('Vui lòng nhập câu hỏi.');
      if(kind==='faq'){Object.assign(item,{category:String(data.category||'').trim(),answer:String(data.answer||'').trim()});if(!item.answer)throw Error('Vui lòng nhập câu trả lời.');}
      else{
        const rows=data.type==='choice'?Array.from(document.querySelectorAll('[data-option-row]')).map(row=>({id:row.dataset.optionId,text:row.querySelector('[data-option-text]').value.trim(),result:row.querySelector('[data-option-result]').value})):[];
        if(data.type==='choice'&&(rows.length<2||rows.some(o=>!o.text)||new Set(rows.map(o=>o.text.toLocaleLowerCase('vi'))).size!==rows.length))throw Error('Cần ít nhất 2 lựa chọn có nội dung khác nhau.');
        Object.assign(item,{type:data.type,help:String(data.help||'').trim(),required:data.required==='on',options:rows});
      }
      const next=cloneContent(recruitmentContent);const i=next[kind].findIndex(x=>x.id===q.id);if(i<0)next[kind].push(item);else next[kind][i]=item;
      if(window.DK_ONLINE)await writeOnlineContent(next);else writeRecruitmentContent(next);$('#contentDialog').close();renderSettings();toast(window.DK_ONLINE?'Đã lưu nội dung dùng chung trên máy chủ.':'Đã lưu nội dung trên trình duyệt. Trang ứng tuyển dùng phiên bản mới.');
    }catch(err){$('#contentError').textContent=err.message;}
  });
  $('#contentDialog').showModal();
}
function confirmContentDelete(id){
  const kind=contentTab;const q=recruitmentContent[kind].find(x=>x.id===id);if(!q)return;
  const revision=recruitmentContent.revision;
  $('#contentEditor').innerHTML=`<div class="modal-heading"><h2 id="contentTitle">Xóa ${kind==='faq'?'FAQ':'câu sàng lọc'}?</h2><button class="icon-button" data-close="contentDialog" aria-label="Đóng">×</button></div><div class="content-editor"><p>${esc(q.question)}</p><p class="help-text">Câu này sẽ không xuất hiện trong hồ sơ nộp mới. Câu trả lời trong hồ sơ cũ vẫn được giữ nguyên.</p><p id="deleteError" class="error" role="alert"></p><div class="modal-footer"><button class="button" data-close="contentDialog">Giữ lại</button><button class="button danger" id="confirmContentDelete">Xóa nội dung</button></div></div>`;
  $('#confirmContentDelete').onclick=async()=>{try{if(recruitmentContent.revision!==revision)throw Error('Nội dung đã thay đổi. Mở lại để xác nhận đúng câu cần xóa.');const next=cloneContent(recruitmentContent);next[kind]=next[kind].filter(x=>x.id!==id);if(window.DK_ONLINE)await writeOnlineContent(next);else writeRecruitmentContent(next);$('#contentDialog').close();renderSettings();toast('Đã xóa nội dung. Hồ sơ cũ được giữ nguyên.');}catch(err){$('#deleteError').textContent=err.message;}};
  $('#contentDialog').showModal();
}
function bindPublicContent(){
  let expanded=false;
  const search=$('#faqSearch'),button=$('#faqExpand');
  const filter=()=>{const term=(search?.value||'').toLocaleLowerCase('vi').trim();let n=0;
    document.querySelectorAll('[data-faq-search]').forEach(el=>{const matches=el.dataset.faqSearch.includes(term);el.hidden=!matches||(!term&&!expanded&&el.dataset.faqExtra==='true');if(matches)n++;});
    $('#faqEmpty').hidden=n>0;if(button){button.hidden=!!term;button.textContent=expanded?'Thu gọn câu hỏi':'Xem tất cả câu hỏi';button.setAttribute('aria-expanded',String(expanded));}
  };
  search?.addEventListener('input',filter);if(button)button.onclick=()=>{expanded=!expanded;filter();};filter();
}
function setIntakeRole(form){
  const host=['trainee','host'].includes(form.elements.role.value);
  const wrap=form.querySelector('[data-screening-wrap]');if(wrap){wrap.hidden=!host;wrap.querySelectorAll('input,select,textarea').forEach(el=>el.disabled=!host);}
  const faq=$('#publicFaqWrap');if(faq)faq.hidden=!host;
}
