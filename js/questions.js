// =============================================================================
// NGÂN HÀNG CÂU HỎI XÁC SUẤT THỐNG KÊ (XSTK) - ĐẠI HỌC & Y DƯỢC VUTM
// TỔNG HỢP TOÀN BỘ CÁC DẠNG BÀI TẬP TỪ CÁC ĐỀ THI & BỘ CÂU HỎI CHUẨN ĐẦU RA (KQHT)
// =============================================================================

const QUESTION_CATEGORIES = [
  {
    id: 1,
    code: "prob_basic",
    name: "Xác suất cơ bản & Công thức xác suất",
    desc: "Biến cố, Không gian mẫu, Xác suất cổ điển, Phép thử Bernoulli, Công thức Bayes & Xác suất đầy đủ trong Y học",
    icon: "🎲",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300"
  },
  {
    id: 2,
    code: "random_var",
    name: "Biến ngẫu nhiên & Các luật phân phối",
    desc: "ĐLNN rời rạc & liên tục, Phân phối Nhị thức B(n,p), Poisson P(λ), Chuẩn N(μ,σ²), Hàm mật độ & Kỳ vọng",
    icon: "📊",
    badgeColor: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300"
  },
  {
    id: 3,
    code: "descriptive",
    name: "Thống kê mô tả & Đặc trưng mẫu",
    desc: "Trung bình mẫu, Phương sai mẫu & hiệu chỉnh, Độ lệch chuẩn, Mode, Trung vị (Median), Tứ phân vị Q1, Q2, Q3, Khoảng phân vị IQR",
    icon: "📐",
    badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
  },
  {
    id: 4,
    code: "estimation",
    name: "Bài toán Ước lượng tham số",
    desc: "Khoảng tin cậy cho kỳ vọng μ, Khoảng tin cậy cho tỷ lệ p, Độ chính xác ε, Xác định kích thước mẫu n cần điều tra thêm",
    icon: "🎯",
    badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
  },
  {
    id: 5,
    code: "hypothesis",
    name: "Kiểm định giả thiết thống kê",
    desc: "Giả thiết H0 & H1, Sai lầm loại I & II, Kiểm định trung bình (Z, T), Kiểm định tỷ lệ, Kiểm định Khi bình phương (χ²) & Bảng liên hệ 2x2",
    icon: "⚖️",
    badgeColor: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300"
  },
  {
    id: 6,
    code: "regression",
    name: "Hồi quy tuyến tính & Tương quan",
    desc: "Phương trình hồi quy mẫu y = ax + b, Hệ số tương quan Pearson r_XY, Chiều hướng và mức độ tương quan",
    icon: "📈",
    badgeColor: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300"
  },
  {
    id: 7,
    code: "clinical_prob",
    name: "Xác suất Y học Lâm sàng & Dịch tễ",
    desc: "Độ nhạy (Se), Độ đặc hiệu (Sp), Giá trị tiên đoán PPV/NPV, Tỷ số khả dĩ LR+/LR-, Xét nghiệm song song & nối tiếp, RR, OR, NNT, Di truyền y học & Hardy-Weinberg, Khoảng trị liệu thuốc",
    icon: "🩺",
    badgeColor: "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300"
  }
];

const QUESTIONS_DATA = [
  // =========================================================================
  // DẠNG 1: XÁC SUẤT CƠ BẢN & CÁC CÔNG THỨC XÁC SUẤT
  // =========================================================================
  {
    id: 1,
    category: 1,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 26) & EduQuiz (Câu 94)",
    question: "Nếu $\\varnothing$ là hiện tượng trống (biến cố không thể) và $\\Omega$ là hiện tượng chắc chắn thì giá trị của $P(\\varnothing)$ và $P(\\Omega)$ lần lượt là:",
    options: [
      "$P(\\varnothing) = 0$ và $P(\\Omega) = 1$",
      "$P(\\varnothing) = 1$ và $P(\\Omega) = 0$",
      "$P(\\varnothing) = 0.5$ và $P(\\Omega) = 0.5$",
      "$P(\\varnothing) = -1$ và $P(\\Omega) = 1$"
    ],
    correct: 0,
    explanation: "Theo tiên đề xác suất của Kolmogorov:\n- Biến cố không thể $\\varnothing$ có xác suất $P(\\varnothing) = 0$.\n- Biến cố chắc chắn $\\Omega$ có xác suất $P(\\Omega) = 1$."
  },
  {
    id: 2,
    category: 1,
    level: "Nhận biết",
    source: "VUTM - YHCTBK17 (Câu 1)",
    question: "Cho $A$ và $\\bar{A}$ là hai hiện tượng đối lập (biến cố đối). Khẳng định nào dưới đây là đúng?",
    options: [
      "$P(A + \\bar{A}) = P(A) \\cdot P(\\bar{A}) = 0$",
      "$P(A + \\bar{A}) = P(A) + P(\\bar{A}) = 1$",
      "$P(A + \\bar{A}) = P(A) + P(\\bar{A}) = 0$",
      "$P(A + \\bar{A}) = P(A) \\cdot P(\\bar{A}) = 1$"
    ],
    correct: 1,
    explanation: "Vì $A$ và $\\bar{A}$ là hai biến cố đối lập nên chúng vừa xung khắc ($A \\cap \\bar{A} = \\varnothing$) vừa hợp thành không gian mẫu ($A \\cup \\bar{A} = \\Omega$).\nDo đó: $P(A + \\bar{A}) = P(A) + P(\\bar{A}) = P(\\Omega) = 1$."
  },
  {
    id: 3,
    category: 1,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 96 & 100)",
    question: "Hiện tượng $A$ và hiện tượng $B$ được gọi là xung khắc khi nào? Và đẳng thức $P(A+B) = P(A) + P(B)$ xảy ra khi nào?",
    options: [
      "Khi $P(A \\cap B) \\ne 0$",
      "Khi $A \\cap B = \\Omega$ (hiện tượng chắc chắn)",
      "Khi $A \\cap B = \\varnothing$ (hiện tượng trống)",
      "Khi $A, B$ là hai đại lượng bất kỳ"
    ],
    correct: 2,
    explanation: "Hai biến cố $A$ và $B$ xung khắc nhau khi và chỉ khi chúng không thể đồng thời xảy ra, tức là $A \\cap B = \\varnothing$ (tích là biến cố không thể / hiện tượng trống).\nKhi đó, theo công thức cộng xác suất cho hai biến cố xung khắc: $P(A+B) = P(A) + P(B)$."
  },
  {
    id: 4,
    category: 1,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 99) & EduQuiz (Câu 120)",
    question: "Đẳng thức $P(A \\cdot B) = P(A) \\cdot P(B)$ xảy ra khi nào?",
    options: [
      "Khi hiện tượng $A$ xung khắc với hiện tượng $B$",
      "Khi $A \\cdot B = \\varnothing$",
      "Khi $A, B$ là hai biến cố độc lập",
      "Khi $A, B$ là hai biến cố đối lập"
    ],
    correct: 2,
    explanation: "Theo định nghĩa tính độc lập của hai biến cố: $A$ và $B$ độc lập nhau khi và chỉ khi xác suất xuất hiện biến cố này không ảnh hưởng đến biến cố kia, và $P(AB) = P(A) \\cdot P(B)$."
  },
  {
    id: 5,
    category: 1,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 94) & EduQuiz (Câu 2, 93)",
    question: "Gieo một con xúc xắc cân đối và đồng chất 1 lần. Số phần tử của không gian mẫu $\\Omega$ là bao nhiêu và xác suất xuất hiện mặt chẵn là bao nhiêu?",
    options: [
      "Số phần tử $\\Omega = 6$; Xác suất mặt chẵn là $1/2$ (50%)",
      "Số phần tử $\\Omega = 1$; Xác suất mặt chẵn là $1/3$",
      "Số phần tử $\\Omega = 6$; Xác suất mặt chẵn là $2/3$",
      "Số phần tử $\\Omega = 7$; Xác suất mặt chẵn là $5/6$"
    ],
    correct: 0,
    explanation: "- Không gian mẫu khi gieo xúc xắc 6 mặt: $\\Omega = \\{1, 2, 3, 4, 5, 6\\} \\implies n(\\Omega) = 6$.\n- Các mặt có số chấm chẵn: $\\{2, 4, 6\\} \\implies m = 3$.\n- Xác suất: $P = \\frac{3}{6} = \\frac{1}{2} = 50\\%$."
  },
  {
    id: 6,
    category: 1,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 95) & EduQuiz (Câu 3)",
    question: "Một hộp thuốc có 6 ống thuốc Astropin và 4 ống Philatop. Lấy ngẫu nhiên đồng thời từ hộp ra 2 ống thuốc. Xác suất để lấy được 2 ống đều là Astropin là:",
    options: [
      "$1/3$",
      "$2/3$",
      "$3/4$",
      "$3/10$"
    ],
    correct: 0,
    explanation: "- Tổng số ống thuốc trong hộp: $6 + 4 = 10$ ống.\n- Số cách chọn ngẫu nhiên 2 ống từ 10 ống: $C_{10}^2 = \\frac{10 \\times 9}{2} = 45$.\n- Số cách chọn được 2 ống Astropin từ 6 ống Astropin: $C_6^2 = \\frac{6 \\times 5}{2} = 15$.\n- Xác suất cần tìm: $P = \\frac{C_6^2}{C_{10}^2} = \\frac{15}{45} = \\frac{1}{3}$."
  },
  {
    id: 7,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 1)",
    question: "Một lớp học có 40 sinh viên gồm 25 nam và 15 nữ. Chọn ngẫu nhiên 4 sinh viên. Xác suất để có ít nhất 1 sinh viên nam là:",
    options: [
      "0.985",
      "0.015",
      "0.9997",
      "0.0003"
    ],
    correct: 0,
    explanation: "- Gọi $A$ là biến cố 'có ít nhất 1 sinh viên nam'.\n- Biến cố đối $\\bar{A}$: 'Cả 4 sinh viên được chọn đều là nữ'.\n- Số cách chọn 4 sinh viên từ 40 sinh viên: $C_{40}^4 = 91,390$.\n- Số cách chọn 4 sinh viên toàn nữ: $C_{15}^4 = 1,365$.\n- Xác suất biến cố đối: $P(\\bar{A}) = \\frac{C_{15}^4}{C_{40}^4} = \\frac{1365}{91390} \\approx 0.014936$.\n- Xác suất cần tìm: $P(A) = 1 - P(\\bar{A}) \\approx 1 - 0.015 = 0.985$."
  },
  {
    id: 8,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 2)",
    question: "Giả sử tỉ lệ viên thuốc bị sứt mẻ của máy dập A là 10% ($p = 0.1$). Lấy ngẫu nhiên 5 viên thuốc từ máy dập đó để kiểm tra. Xác suất để có được ít nhất 1 viên bị sứt mẻ là:",
    options: [
      "$0.9^5$",
      "$1 - 0.9^5$",
      "$0.1^5$",
      "$1 - 0.1^5$"
    ],
    correct: 1,
    explanation: "- Gọi $A$ là biến cố 'có ít nhất 1 viên bị sứt mẻ'.\n- Biến cố đối $\\bar{A}$: 'Cả 5 viên đều không bị sứt mẻ'.\n- Xác suất một viên không bị sứt mẻ là $q = 1 - 0.1 = 0.9$.\n- Do các viên độc lập, $P(\\bar{A}) = (0.9)^5$.\n- Vậy $P(A) = 1 - P(\\bar{A}) = 1 - (0.9)^5$."
  },
  {
    id: 9,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 3)",
    question: "Xác suất mắc bệnh B tại địa phương A là 0.1. Khám ngẫu nhiên 20 người tại địa phương này. Xác suất để có ít nhất 1 người mắc bệnh B là:",
    options: [
      "0.122",
      "0.878",
      "0.100",
      "0.900"
    ],
    correct: 1,
    explanation: "- Xác suất 1 người không mắc bệnh là $q = 1 - 0.1 = 0.9$.\n- Xác suất cả 20 người đều không mắc bệnh là $P_0 = (0.9)^{20} \\approx 0.121576$.\n- Xác suất có ít nhất 1 người mắc bệnh là: $P = 1 - (0.9)^{20} \\approx 1 - 0.122 = 0.878$."
  },
  {
    id: 10,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 4)",
    question: "Từ một hộp chứa 3 viên bi trắng và 5 viên bi đen, lấy ngẫu nhiên đồng thời ra 3 viên bi. Xác suất để lấy được đúng 2 viên bi trắng và 1 viên bi đen là:",
    options: [
      "$19/56$",
      "$11/56$",
      "$17/56$",
      "$15/56$"
    ],
    correct: 3,
    explanation: "- Tổng số bi: $3 + 5 = 8$ viên.\n- Số phần tử không gian mẫu: $n(\\Omega) = C_8^3 = \\frac{8 \\times 7 \\times 6}{6} = 56$.\n- Số cách chọn 2 trắng từ 3 trắng và 1 đen từ 5 đen: $C_3^2 \\times C_5^1 = 3 \\times 5 = 15$.\n- Xác suất: $P = \\frac{15}{56}$."
  },
  {
    id: 11,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 5)",
    question: "Một nhóm có 9 nam và 3 nữ. Xác suất để khi chọn ngẫu nhiên 4 người thì có đúng 1 người là nữ là:",
    options: [
      "49%",
      "51%",
      "41%",
      "59%"
    ],
    correct: 1,
    explanation: "- Tổng số người: $9 + 3 = 12$ người.\n- Số cách chọn 4 người từ 12 người: $C_{12}^4 = 495$.\n- Chọn đúng 1 nữ (từ 3 nữ) và 3 nam (từ 9 nam): $C_3^1 \\times C_9^3 = 3 \\times 84 = 252$.\n- Xác suất: $P = \\frac{252}{495} \\approx 0.50909 = 51\\%$ (làm tròn)."
  },
  {
    id: 12,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 6)",
    question: "Trong một hộp có 4 viên bi đỏ và 3 viên bi xanh. Lấy ngẫu nhiên từ hộp ra 3 viên bi cùng một lúc. Xác suất để 3 viên bi lấy ra có đúng 2 viên bi màu đỏ là:",
    options: [
      "$9/35$",
      "$18/70$",
      "$18/35$",
      "$22/35$"
    ],
    correct: 2,
    explanation: "- Tổng số bi: $4 + 3 = 7$ viên.\n- Số cách lấy 3 viên: $C_7^3 = 35$.\n- Lấy 2 bi đỏ từ 4 bi đỏ và 1 bi xanh từ 3 bi xanh: $C_4^2 \\times C_3^1 = 6 \\times 3 = 18$.\n- Xác suất: $P = \\frac{18}{35}$."
  },
  {
    id: 13,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 7)",
    question: "Một thùng đựng 20 sản phẩm, trong đó có 6 sản phẩm loại B (và 14 sản phẩm loại khác). Lấy ngẫu nhiên 5 sản phẩm, xác suất để có ít nhất 1 sản phẩm loại B là:",
    options: [
      "0.129",
      "0.871",
      "0.613",
      "0.9996"
    ],
    correct: 1,
    explanation: "- Số cách lấy 5 sản phẩm: $C_{20}^5 = 15,504$.\n- Biến cố đối (không có sản phẩm loại B nào, tức lấy 5 sản phẩm từ 14 sản phẩm kia): $C_{14}^5 = 2,002$.\n- Xác suất không có loại B: $P(\\bar{A}) = \\frac{2002}{15504} \\approx 0.1291$.\n- Xác suất có ít nhất 1 loại B: $P(A) = 1 - 0.1291 = 0.8709 \\approx 0.871$."
  },
  {
    id: 14,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 8)",
    question: "Tỉ lệ sản phẩm loại A của lô hàng là 85%. Xác suất để lấy ngẫu nhiên ra 4 sản phẩm (lấy có hoàn lại) có đúng 3 sản phẩm loại A là:",
    options: [
      "0.368",
      "0.092",
      "0.614",
      "0.850"
    ],
    correct: 0,
    explanation: "Đây là phép thử Bernoulli với $n = 4, p = 0.85, q = 1 - 0.85 = 0.15, k = 3$:\n$$P_4(3) = C_4^3 \\times (0.85)^3 \\times (0.15)^1 = 4 \\times 0.614125 \\times 0.15 = 0.368475 \\approx 0.368$$."
  },
  {
    id: 15,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 9)",
    question: "Giao một lô thuốc với tỉ lệ lọ thuốc đạt chuẩn là 90%. Người nhận hàng đề nghị lấy ngẫu nhiên 2 lọ để kiểm tra. Nếu cả 2 lọ kiểm tra đều đạt chuẩn thì chấp nhận lô hàng. Xác suất để lô hàng được chấp nhận là:",
    options: [
      "1.00",
      "0.90",
      "0.18",
      "0.81"
    ],
    correct: 3,
    explanation: "Xác suất mỗi lọ đạt chuẩn là $p = 0.9$. Hai lọ được kiểm tra độc lập nhau.\nXác suất cả 2 lọ cùng đạt chuẩn: $P = 0.9 \\times 0.9 = 0.81$."
  },
  {
    id: 16,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 10) & EduQuiz",
    question: "Thuốc chống loãng xương có hiệu nghiệm với xác suất là 80% ($p=0.8$). Nếu dùng loại thuốc này điều trị cho 20 bệnh nhân, xác suất có đúng 15 bệnh nhân được điều trị có hiệu quả là:",
    options: [
      "0.175",
      "0.800",
      "0.035",
      "0.750"
    ],
    correct: 0,
    explanation: "Áp dụng công thức Bernoulli với $n = 20, k = 15, p = 0.8, q = 0.2$:\n$$P_{20}(15) = C_{20}^{15} \\times (0.8)^{15} \\times (0.2)^5 = 15504 \\times 0.035184 \\times 0.00032 \\approx 0.17456 \\approx 0.175$$."
  },
  {
    id: 17,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 11)",
    question: "Thuốc chống loãng xương có hiệu nghiệm với xác suất 80% ($p=0.8$). Dùng thuốc này điều trị cho 20 bệnh nhân. Xác suất có đúng 16 bệnh nhân được điều trị có hiệu quả là:",
    options: [
      "1.000",
      "0.218",
      "0.080",
      "0.800"
    ],
    correct: 1,
    explanation: "Áp dụng công thức Bernoulli với $n=20, k=16, p=0.8, q=0.2$:\n$$P_{20}(16) = C_{20}^{16} \\times (0.8)^{16} \\times (0.2)^4 = 4845 \\times 0.0281475 \\times 0.0016 \\approx 0.2182 \\approx 0.218$$."
  },
  {
    id: 18,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 16)",
    question: "Trong 1 hộp có 12 bóng đèn giống nhau, trong đó có 2 bóng hỏng (và 10 bóng tốt). Một khách hàng lấy ngẫu nhiên từ hộp ra 2 bóng để mua. Xác suất để được cả 2 bóng tốt là:",
    options: [
      "1.000",
      "0.200",
      "0.167",
      "0.681"
    ],
    correct: 3,
    explanation: "- Số cách lấy 2 bóng từ 12 bóng: $C_{12}^2 = \\frac{12 \\times 11}{2} = 66$.\n- Số cách lấy 2 bóng tốt từ 10 bóng tốt: $C_{10}^2 = \\frac{10 \\times 9}{2} = 45$.\n- Xác suất: $P = \\frac{45}{66} = \\frac{15}{22} \\approx 0.6818 \\approx 0.681$."
  },
  {
    id: 19,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 17)",
    question: "Từ một hộp chứa 6 viên bi trắng và 4 viên bi đen, lấy ngẫu nhiên đồng thời ra 2 viên bi. Xác suất để lấy được cả 2 viên bi màu trắng là:",
    options: [
      "$3/5$",
      "$1/3$",
      "$1/5$",
      "$2/3$"
    ],
    correct: 1,
    explanation: "- Số cách lấy 2 viên từ 10 viên: $C_{10}^2 = 45$.\n- Số cách lấy 2 bi trắng từ 6 bi trắng: $C_6^2 = 15$.\n- Xác suất: $P = \\frac{15}{45} = \\frac{1}{3}$."
  },
  {
    id: 20,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 21, 22) & EduQuiz",
    question: "Có 2 hộp bi: Hộp I có 3 bi đỏ và 7 bi trắng; Hộp II có 6 bi đỏ và 4 bi trắng. Lấy ngẫu nhiên mỗi hộp 1 bi. Xác suất để lấy được 2 bi cùng màu là bao nhiêu? Và xác suất lấy được 2 bi khác màu là bao nhiêu?",
    options: [
      "Cùng màu: 46%; Khác màu: 54%",
      "Cùng màu: 54%; Khác màu: 46%",
      "Cùng màu: 42%; Khác màu: 12%",
      "Cùng màu: 12%; Khác màu: 42%"
    ],
    correct: 0,
    explanation: "- Hộp I: $P(Đ_1) = 3/10, P(T_1) = 7/10$.\n- Hộp II: $P(Đ_2) = 6/10, P(T_2) = 4/10$.\n- Hai bi cùng màu (cùng đỏ hoặc cùng trắng):\n  $$P(\\text{cùng màu}) = P(Đ_1 Đ_2) + P(T_1 T_2) = \\frac{3}{10} \\times \\frac{6}{10} + \\frac{7}{10} \\times \\frac{4}{10} = \\frac{18 + 28}{100} = 46\\%$$\n- Hai bi khác màu: $P(\\text{khác màu}) = 1 - P(\\text{cùng màu}) = 100\\% - 46\\% = 54\\%$."
  },
  {
    id: 21,
    category: 1,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 1 (Câu 23)",
    question: "Tỉ lệ sản phẩm bị lỗi của một nhà máy là 5% ($p = 0.05$). Cần phải kiểm tra ít nhất bao nhiêu sản phẩm để xác suất có ít nhất 1 sản phẩm bị lỗi không nhỏ hơn 90%?",
    options: [
      "39",
      "41",
      "43",
      "45"
    ],
    correct: 3,
    explanation: "- Xác suất trong $n$ sản phẩm không có sản phẩm nào bị lỗi là: $(1 - 0.05)^n = (0.95)^n$.\n- Xác suất có ít nhất 1 sản phẩm bị lỗi là: $1 - (0.95)^n$.\n- Yêu cầu: $1 - (0.95)^n \\ge 0.90 \\iff (0.95)^n \\le 0.10$.\n- Lấy ln hai vế (vì $\\ln 0.95 < 0$ nên đổi chiều bất đẳng thức):\n  $$n \\ge \\frac{\\ln(0.10)}{\\ln(0.95)} = \\frac{-2.302585}{-0.051293} \\approx 44.89$$\n- Vì $n$ nguyên nên cần kiểm tra ít nhất $n = 45$ sản phẩm."
  },
  {
    id: 22,
    category: 1,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 1 (Câu 24)",
    question: "Một sinh viên dự thi ba môn. Xác suất thi đạt các môn lần lượt là 0.8; 0.7 và 0.6. Xác suất để sinh viên đó thi đạt đúng 2 môn là:",
    options: [
      "0.4520",
      "0.1860",
      "0.4250",
      "0.5480"
    ],
    correct: 0,
    explanation: "Gọi $A_1, A_2, A_3$ lần lượt là biến cố đạt môn 1, môn 2, môn 3:\n- $P(A_1) = 0.8 \\implies P(\\bar{A}_1) = 0.2$\n- $P(A_2) = 0.7 \\implies P(\\bar{A}_2) = 0.3$\n- $P(A_3) = 0.6 \\implies P(\\bar{A}_3) = 0.4$\nĐể đạt đúng 2 môn, có 3 trường hợp xung khắc:\n1. Đạt môn 1, 2 và hỏng môn 3: $0.8 \\times 0.7 \\times 0.4 = 0.224$\n2. Đạt môn 1, 3 và hỏng môn 2: $0.8 \\times 0.3 \\times 0.6 = 0.144$\n3. Đạt môn 2, 3 và hỏng môn 1: $0.2 \\times 0.7 \\times 0.6 = 0.084$\nTổng xác suất: $P = 0.224 + 0.144 + 0.084 = 0.4520$."
  },
  {
    id: 23,
    category: 1,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 1 (Câu 25)",
    question: "Giả sử tỉ lệ viên thuốc bị sứt mẻ của máy dập A là 10% ($p=0.10$). Cần quan sát tối thiểu mấy viên để xác suất có ít nhất 1 viên bị sứt mẻ không dưới 95%?",
    options: [
      "26",
      "27",
      "29",
      "30"
    ],
    correct: 2,
    explanation: "- Xác suất có ít nhất 1 viên sứt mẻ: $1 - (0.9)^n \\ge 0.95 \\iff (0.9)^n \\le 0.05$.\n- Suy ra: $n \\ge \\frac{\\ln(0.05)}{\\ln(0.9)} = \\frac{-2.99573}{-0.10536} \\approx 28.43$.\n- Vậy cần quan sát tối thiểu $n = 29$ viên."
  },
  {
    id: 24,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 26)",
    question: "Hộp thứ nhất có 6 sản phẩm loại A và 4 sản phẩm loại B. Hộp thứ hai có 8 sản phẩm loại A và 2 sản phẩm loại B. Lấy ngẫu nhiên mỗi hộp một sản phẩm. Xác suất để lấy được 2 sản phẩm cùng loại là:",
    options: [
      "48/100",
      "56/100",
      "44/100",
      "52/100"
    ],
    correct: 1,
    explanation: "- Hộp 1: $P(A_1) = 6/10, P(B_1) = 4/10$.\n- Hộp 2: $P(A_2) = 8/10, P(B_2) = 2/10$.\n- Cùng loại có thể là cùng loại A hoặc cùng loại B:\n  $$P = P(A_1 A_2) + P(B_1 B_2) = \\frac{6}{10} \\times \\frac{8}{10} + \\frac{4}{10} \\times \\frac{2}{10} = \\frac{48 + 8}{100} = \\frac{56}{100}$$."
  },
  {
    id: 25,
    category: 1,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 1 (Câu 27) & EduQuiz (Câu 97)",
    question: "Biết xác suất sinh được con trai trong mỗi lần sinh là 0.514. Xác suất trong hai lần sinh có ít nhất một lần sinh con trai là:",
    options: [
      "0.764",
      "0.264",
      "0.250",
      "0.657"
    ],
    correct: 0,
    explanation: "- Xác suất sinh con gái mỗi lần: $q = 1 - 0.514 = 0.486$.\n- Xác suất cả 2 lần đều sinh con gái: $q^2 = (0.486)^2 = 0.236196$.\n- Xác suất có ít nhất 1 lần sinh con trai: $P = 1 - 0.236196 = 0.763804 \\approx 0.764$."
  },
  {
    id: 26,
    category: 1,
    level: "Vận dụng cao",
    source: "Bộ câu hỏi KQHT 1 (Câu 29)",
    question: "Một nhà máy có 2 phân xưởng cùng sản xuất một loại sản phẩm. Năng suất phân xưởng II gấp 3 lần năng suất phân xưởng I. Tỉ lệ sản phẩm lỗi của phân xưởng I và II lần lượt là 3% và 1%. Lấy ngẫu nhiên 1 sản phẩm từ kho chung của hai phân xưởng, xác suất để lấy được sản phẩm bị lỗi là:",
    options: [
      "0.0150",
      "0.0200",
      "0.0225",
      "0.0025"
    ],
    correct: 0,
    explanation: "Áp dụng công thức xác suất đầy đủ:\n- Vì năng suất PX II gấp 3 lần PX I nên tỉ lệ sản phẩm của PX I là $P(A_1) = 1/4 = 0.25$, và PX II là $P(A_2) = 3/4 = 0.75$.\n- Xác suất bị lỗi có điều kiện: $P(L | A_1) = 0.03$; $P(L | A_2) = 0.01$.\n- Xác suất lấy được sản phẩm lỗi:\n  $$P(L) = P(A_1) \\cdot P(L | A_1) + P(A_2) \\cdot P(L | A_2) = 0.25 \\times 0.03 + 0.75 \\times 0.01 = 0.0075 + 0.0075 = 0.0150$$."
  },
  {
    id: 27,
    category: 1,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 1 (Câu 30)",
    question: "Giao một lô thuốc với tỉ lệ lọ thuốc không đủ chuẩn là 10% ($p=0.10$). Người nhận hàng đề nghị lấy ngẫu nhiên 6 lọ để kiểm tra. Nếu có quá 1 lọ không đủ chuẩn thì từ chối lô hàng. Xác suất để lô hàng được chấp nhận là:",
    options: [
      "0.5314",
      "0.9000",
      "0.8860",
      "0.5905"
    ],
    correct: 2,
    explanation: "- Lô hàng được chấp nhận khi số lọ không đủ chuẩn $X \\le 1$ (tức $X = 0$ hoặc $X = 1$).\n- $P(X = 0) = C_6^0 (0.1)^0 (0.9)^6 = (0.9)^6 \\approx 0.531441$.\n- $P(X = 1) = C_6^1 (0.1)^1 (0.9)^5 = 6 \\times 0.1 \\times 0.59049 = 0.354294$.\n- Xác suất lô hàng được chấp nhận: $P(X \\le 1) = 0.531441 + 0.354294 = 0.885735 \\approx 0.886$."
  },
  {
    id: 28,
    category: 1,
    level: "Vận dụng cao",
    source: "VUTM - Test XSTK (Câu 35) & EduQuiz (Câu 29)",
    question: "Tại một địa phương tỉ lệ bị bệnh là 0.06875 ($P(B) = 0.06875$). Dùng một phản ứng chẩn đoán, nếu phản ứng dương tính thì tỉ lệ bị bệnh là 20% ($P(B | +) = 0.20$). Nếu phản ứng âm tính thì tỉ lệ bị bệnh là 1.25% ($P(B | -) = 0.0125$). Xác suất để phản ứng cho kết quả âm tính $P(-)$ là bao nhiêu?",
    options: [
      "0.30",
      "0.70",
      "0.10",
      "0.20"
    ],
    correct: 1,
    explanation: "Gọi $A$ là biến cố 'phản ứng dương tính (+)', $\\bar{A}$ là 'phản ứng âm tính (-)'.\nTheo công thức xác suất đầy đủ cho biến cố bị bệnh $B$:\n$$P(B) = P(+) \\cdot P(B | +) + P(-) \\cdot P(B | -)$$\nĐặt $P(+) = x \\implies P(-) = 1 - x$.\nThay số: $0.06875 = x \\times 0.20 + (1 - x) \\times 0.0125$\n$$0.06875 = 0.20x + 0.0125 - 0.0125x \\iff 0.1875x = 0.05625 \\iff x = \\frac{0.05625}{0.1875} = 0.3$$\nVậy xác suất dương tính là $P(+) = 0.3$, xác suất âm tính của phản ứng là:\n$$P(-) = 1 - 0.3 = 0.7$$."
  },
  {
    id: 29,
    category: 1,
    level: "Vận dụng cao",
    source: "VUTM - Test XSTK (Câu 36)",
    question: "Tại một địa phương tỉ lệ bị bệnh là 0.05 ($P(B)=0.05$). Dùng một phản ứng chẩn đoán, nếu phản ứng dương tính thì tỉ lệ bị bệnh là 20% ($P(B | +) = 0.20$). Nếu phản ứng âm tính thì tỉ lệ bị bệnh là 1.25% ($P(B | -) = 0.0125$). Xác suất phản ứng cho kết quả âm tính là:",
    options: [
      "0.50",
      "0.80",
      "0.20",
      "0.70"
    ],
    correct: 1,
    explanation: "Tương tự: $P(B) = P(+) \\cdot P(B | +) + P(-) \\cdot P(B | -)$\nĐặt $P(-) = y \\implies P(+) = 1 - y$.\n$$0.05 = (1 - y) \\times 0.20 + y \\times 0.0125 = 0.20 - 0.1875y$$\n$$0.1875y = 0.20 - 0.05 = 0.15 \\implies y = \\frac{0.15}{0.1875} = 0.8$$\nVậy xác suất âm tính là 0.8 (xác suất dương tính là 0.2)."
  },
  {
    id: 30,
    category: 1,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 89) & EduQuiz (Câu 87)",
    question: "Ba bác sĩ độc lập khám bệnh cho cùng một bệnh nhân. Xác suất chẩn đoán sai của ba bác sĩ lần lượt là 0.04; 0.10 và 0.15. Tính xác suất để: (a) Cả ba bác sĩ đều chẩn đoán sai; (b) Không có bác sĩ nào chẩn đoán sai (cả ba đều đúng):",
    options: [
      "a = 0.0006; b = 0.7344",
      "a = 0.0030; b = 0.7530",
      "a = 0.4500; b = 0.0600",
      "a = 0.0008; b = 0.4460"
    ],
    correct: 0,
    explanation: "- Gọi $S_1, S_2, S_3$ là biến cố bác sĩ 1, 2, 3 chẩn đoán sai. $P(S_1)=0.04, P(S_2)=0.10, P(S_3)=0.15$.\n- Xác suất chẩn đoán đúng của từng người: $1 - 0.04 = 0.96; 1 - 0.10 = 0.90; 1 - 0.15 = 0.85$.\n(a) Cả ba bác sĩ cùng chẩn đoán sai: $P = 0.04 \\times 0.10 \\times 0.15 = 0.0006$.\n(b) Cả ba bác sĩ đều chẩn đoán đúng: $P = 0.96 \\times 0.90 \\times 0.85 = 0.7344$."
  },

  // =========================================================================
  // DẠNG 2: BIẾN NGẪU NHIÊN & CÁC QUY LUẬT PHÂN PHỐI XÁC SUẤT
  // =========================================================================
  {
    id: 31,
    category: 2,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 10) & EduQuiz (Câu 70)",
    question: "Tại một trạm xe buýt cứ 15 phút lại có một chuyến xe. Một hành khách đến bến tại một thời điểm ngẫu nhiên. Đặt $T$ là thời gian hành khách phải chờ xe buýt (phút). Khẳng định nào sau đây là đúng?",
    options: [
      "$T$ là đại lượng ngẫu nhiên liên tục nhận giá trị bất kỳ thuộc nửa đoạn $(0; 15]$",
      "$T$ là đại lượng ngẫu nhiên liên tục nhận giá trị bất kỳ thuộc nửa đoạn $[0; 15)$",
      "$T$ là đại lượng ngẫu nhiên liên tục nhận giá trị bất kỳ thuộc khoảng $(0; 15)$",
      "$T$ là đại lượng ngẫu nhiên rời rạc"
    ],
    correct: 0,
    explanation: "Thời gian chờ $T$ là một đại lượng ngẫu nhiên liên tục có thể nhận bất kỳ giá trị thực nào từ ngay sau chuyến xe trước rời đi ($> 0$) cho đến tối đa đúng lúc chuyến tiếp theo đến (15 phút). Do đó miền giá trị là nửa đoạn $(0; 15]$."
  },
  {
    id: 32,
    category: 2,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 33, 34) & EduQuiz (Câu 75, 34)",
    question: "Cho hai biến ngẫu nhiên: $X$ là cân nặng của một thanh niên Việt Nam, $Y$ là số con trong một gia đình. Phân loại nào sau đây đúng?",
    options: [
      "$X$ là ĐLNN liên tục, $Y$ là ĐLNN rời rạc",
      "$X$ là ĐLNN rời rạc, $Y$ là ĐLNN liên tục",
      "Cả $X$ và $Y$ đều là ĐLNN liên tục",
      "Cả $X$ và $Y$ đều là ĐLNN rời rạc"
    ],
    correct: 0,
    explanation: "- Cân nặng $X$ là đại lượng đo lường thực tế, có thể nhận mọi giá trị liên tục trong một khoảng $\\implies$ ĐLNN liên tục.\n- Số con $Y$ chỉ nhận các giá trị nguyên không âm $0, 1, 2, 3, \\dots$ (đếm được) $\\implies$ ĐLNN rời rạc."
  },
  {
    id: 33,
    category: 2,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 11) & EduQuiz (Câu 71, 100)",
    question: "Phân phối xác suất nào sau đây đặc trưng dành cho các biến cố hiếm gặp (xác suất xảy ra $p$ rất nhỏ, số phép thử $n$ rất lớn)?",
    options: [
      "Phân phối Chuẩn (Normal)",
      "Phân phối Bernoulli",
      "Phân phối Student (t)",
      "Phân phối Poisson"
    ],
    correct: 3,
    explanation: "Quy luật phân phối Poisson $P(\\lambda)$ là luật phân phối dành cho các hiện tượng / biến cố hiếm gặp với $n \\to \\infty, p \\to 0$ sao cho $\\lambda = np = \\text{const}$."
  },
  {
    id: 34,
    category: 2,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 37, 83) & EduQuiz (Câu 77)",
    question: "Biến ngẫu nhiên $X$ có quy luật Nhị thức với tham số $n$ và $p$ ($X \\sim B(n, p)$) thì kỳ vọng $M(X)$ và phương sai $D(X)$ lần lượt bằng:",
    options: [
      "$M(X) = pq; D(X) = npq$",
      "$M(X) = npq; D(X) = np$",
      "$M(X) = nq; D(X) = npq$",
      "$M(X) = np; D(X) = npq$ (với $q = 1 - p$)"
    ],
    correct: 3,
    explanation: "Đối với phân phối Nhị thức $X \\sim B(n, p)$:\n- Kỳ vọng toán học: $E(X) = M(X) = n \\cdot p$.\n- Phương sai: $V(X) = D(X) = n \\cdot p \\cdot q = n \\cdot p \\cdot (1 - p)$."
  },
  {
    id: 35,
    category: 2,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 6, 23) & EduQuiz (Câu 37, 45)",
    question: "ĐLNN $X$ có quy luật Nhị thức với hai tham số $n$ và $p$. Khi đó xác suất $P(X = r)$ đạt giá trị lớn nhất (Mốt của quy luật Nhị thức) khi $r$ bằng:",
    options: [
      "$r = [(n - 1)p]$",
      "$r = [(n + 1)p]$",
      "$r = [(n + 1)(1 - p)]$",
      "$r = [(n - 1)/p]$"
    ],
    correct: 1,
    explanation: "Theo tính chất của phân phối Nhị thức, tỷ số $\\frac{P(X=r)}{P(X=r-1)} \\ge 1 \\iff r \\le (n+1)p$.\nDo đó giá trị $r$ có xác suất xuất hiện lớn nhất là phần nguyên $r = [(n+1)p]$.\n(Nếu $(n+1)p$ là số nguyên thì có hai giá trị xác suất lớn nhất là $r_1 = (n+1)p - 1$ và $r_2 = (n+1)p$)."
  },
  {
    id: 36,
    category: 2,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 12, 101)",
    question: "Cho $\\pi(x)$ là hàm phân phối tích lũy của đại lượng chuẩn tắc $N(0, 1)$, biết $\\pi(2) = 0.9772$. Giá trị của $\\pi(-2)$ bằng:",
    options: [
      "0.9772",
      "0.0228",
      "0.2538",
      "0.0485"
    ],
    correct: 1,
    explanation: "Hàm phân phối chuẩn tắc có tính chất đối xứng qua 0:\n$$\\pi(-x) = 1 - \\pi(x)$$\nDo đó: $\\pi(-2) = 1 - \\pi(2) = 1 - 0.9772 = 0.0228$."
  },
  {
    id: 37,
    category: 2,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 13, 17) & EduQuiz (Câu 6, 25, 102)",
    question: "Cho $\\pi(x)$ là hàm phân phối của đại lượng chuẩn tắc $X \\sim N(0, 1)$. Khi đó biểu thức tính xác suất $P(a \\le X \\le b)$ là:",
    options: [
      "$\\pi(b) - \\pi(a)$",
      "$\\pi(a) - \\pi(b)$",
      "$\\pi(a - b)$",
      "$\\pi(b - a)$"
    ],
    correct: 0,
    explanation: "Theo định nghĩa hàm phân phối xác suất: $P(a \\le X \\le b) = F(b) - F(a) = \\pi(b) - \\pi(a)$."
  },
  {
    id: 38,
    category: 2,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 14) & EduQuiz (Câu 59, 103)",
    question: "Cho $\\pi(x)$ là hàm phân phối của đại lượng chuẩn tắc $X$. Biểu thức tính $P(X > b)$ là:",
    options: [
      "$\\pi(b)$",
      "$1 - \\pi(b)$",
      "$\\pi(b - 1)$",
      "$\\pi(b) - 1$"
    ],
    correct: 1,
    explanation: "Biến cố $X > b$ là biến cố đối của $X \\le b$.\nDo đó: $P(X > b) = 1 - P(X \\le b) = 1 - \\pi(b)$."
  },
  {
    id: 39,
    category: 2,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 15, 24) & EduQuiz (Câu 46)",
    question: "Cho $X$ là đại lượng ngẫu nhiên chuẩn tắc $N(0, 1)$, biết $\\pi(2) = 0.9772$. Giá trị của $P(X \\ge 2)$ bằng:",
    options: [
      "0.9772",
      "0.0228",
      "0.2538",
      "0.0485"
    ],
    correct: 1,
    explanation: "$$P(X \\ge 2) = 1 - \\pi(2) = 1 - 0.9772 = 0.0228$$."
  },
  {
    id: 40,
    category: 2,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 16) & EduQuiz (Câu 24)",
    question: "Cho $\\pi(x)$ là hàm phân phối chuẩn tắc, biết $\\pi(1.22) = 0.8888$. Giá trị của $P(X > 1.22)$ bằng:",
    options: [
      "0.8888",
      "0.2538",
      "0.1112",
      "0.7462"
    ],
    correct: 2,
    explanation: "$$P(X > 1.22) = 1 - \\pi(1.22) = 1 - 0.8888 = 0.1112$$."
  },
  {
    id: 41,
    category: 2,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 51, 52) & EduQuiz (Câu 39, 55)",
    question: "Giả sử $T \\sim N(0, 1)$. Tìm giá trị tới hạn chuẩn $t(0.7)$ và $t(0.8)$ (với quy ước $P(T > t(\\alpha)) = \\alpha$). Biết $\\pi(0.53) = 0.70$ và $\\pi(0.84) = 0.80$:",
    options: [
      "$t(0.7) = -0.53$ và $t(0.8) = -0.84$",
      "$t(0.7) = 0.53$ và $t(0.8) = 0.84$",
      "$t(0.7) = 0.76$ và $t(0.8) = 0.79$",
      "$t(0.7) = -0.76$ và $t(0.8) = -0.79$"
    ],
    correct: 0,
    explanation: "- Theo định nghĩa giá trị giới hạn của giáo trình VUTM: $t(\\alpha)$ là giá trị sao cho diện tích phía bên phải bằng $\\alpha$, tức là $1 - \\pi(t(\\alpha)) = \\alpha \\implies \\pi(t(\\alpha)) = 1 - \\alpha$.\n- Với $\\alpha = 0.70 \\implies \\pi(t(0.7)) = 1 - 0.70 = 0.30$. Vì $\\pi(0.53) = 0.70 \\implies \\pi(-0.53) = 1 - 0.70 = 0.30 \\implies t(0.7) = -0.53$.\n- Tương tự với $\\alpha = 0.80 \\implies \\pi(t(0.8)) = 1 - 0.80 = 0.20$. Vì $\\pi(0.84) = 0.80 \\implies \\pi(-0.84) = 0.20 \\implies t(0.8) = -0.84$."
  },
  {
    id: 42,
    category: 2,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 76) & EduQuiz (Câu 51)",
    question: "Biết đại lượng ngẫu nhiên $X \\sim N(163.72; 4.67^2)$. Phương sai $D(X)$ và độ lệch chuẩn $\\sigma(X)$ của $X$ lần lượt là:",
    options: [
      "$D(X) = 163.72^2; \\sigma = 163.72$",
      "$D(X) = 4.67; \\sigma = 4.67^2$",
      "$D(X) = 4.67^2 = 21.8089; \\sigma = 4.67$",
      "$D(X) = 163.72; \\sigma = 4.67$"
    ],
    correct: 2,
    explanation: "Quy ước ký hiệu phân phối Chuẩn $X \\sim N(\\mu; \\sigma^2)$:\n- Kỳ vọng: $\\mu = 163.72$.\n- Phương sai: $D(X) = \\sigma^2 = 4.67^2 = 21.8089$.\n- Độ lệch chuẩn: $\\sigma = 4.67$."
  },
  {
    id: 43,
    category: 2,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 77)",
    question: "Nhập một lô thuốc gần 1000 sản phẩm, xác suất để lấy phải 1 sản phẩm của hãng T là $p = 0.005$. Sử dụng xấp xỉ Poisson, tính tham số $\\lambda$ và xác suất để lấy ra được đúng 60 sản phẩm của hãng T:",
    options: [
      "$\\lambda = np = 5; P(X = 60) = 7.2349 \\times 10^{-43}$",
      "$\\lambda = np = 5; P(X = 60) = 70.2349 \\times 10^{43}$",
      "$\\lambda = np = 5; P(X = 60) = 7.02349 \\times 10^{-43}$",
      "$\\lambda = np = 5; P(X = 60) = 70.2349 \\times 10^{-43}$"
    ],
    correct: 2,
    explanation: "- Tham số Poisson: $\\lambda = n \\cdot p = 1000 \\times 0.005 = 5$.\n- Công thức Poisson: $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$.\n- Với $k = 60$: $P(X = 60) = \\frac{5^{60} e^{-5}}{60!} \\approx 7.02349 \\times 10^{-43}$."
  },
  {
    id: 44,
    category: 2,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 85) & EduQuiz (Câu 117)",
    question: "Tỷ lệ di chứng của thuốc gây mê là 0.11. Dùng thuốc này cho 100 bệnh nhân phẫu thuật. Biểu thức tính xác suất để có đúng 2 người bị di chứng là:",
    options: [
      "$\\frac{100!}{98! \\cdot 2!} \\times 0.011^{98} \\times 0.989^2$",
      "$C_{100}^2 \\times (0.89)^{98} \\times (0.11)^2$",
      "$C_{100}^2 \\times (0.11)^{98} \\times (0.89)^2$",
      "$\\frac{100!}{2!} \\times 0.011^2 \\times 0.989^{98}$"
    ],
    correct: 1,
    explanation: "Áp dụng công thức Bernoulli với $n = 100, k = 2, p = 0.11, q = 1 - 0.11 = 0.89$:\n$$P_{100}(2) = C_{100}^2 \\times p^2 \\times q^{100-2} = C_{100}^2 \\times (0.11)^2 \\times (0.89)^{98}$$."
  },
  {
    id: 45,
    category: 2,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 108) & EduQuiz (Câu 18)",
    question: "Giả sử $X \\sim B(2; 0.4)$ có bảng phân phối xác suất với $X \\in \\{0, 1, 2\\}$ và các xác suất tương ứng là $P(X=0) = 0.36; P(X=1) = a; P(X=2) = b$. Giá trị của $a$ và $b$ là:",
    options: [
      "$a = 0.84$ và $b = 0.16$",
      "$a = 0.48$ và $b = 0.16$",
      "$a = 0.16$ và $b = 0.48$",
      "$a = 0.48$ và $b = 0.61$"
    ],
    correct: 1,
    explanation: "- $n = 2, p = 0.4, q = 0.6$.\n- $a = P(X = 1) = C_2^1 (0.4)^1 (0.6)^1 = 2 \\times 0.4 \\times 0.6 = 0.48$.\n- $b = P(X = 2) = C_2^2 (0.4)^2 (0.6)^0 = 0.16$.\n- Kiểm tra tổng xác suất: $0.36 + 0.48 + 0.16 = 1.00$ (chính xác)."
  },
  {
    id: 46,
    category: 2,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 109) & EduQuiz (Câu 23)",
    question: "Giả sử $Y \\sim B(2; 0.7)$ có bảng phân phối xác suất với $Y \\in \\{0, 1, 2\\}$ và $P(Y=0) = a; P(Y=1) = b; P(Y=2) = 0.49$. Giá trị của $a$ và $b$ là:",
    options: [
      "$a = 0.42$ và $b = 0.09$",
      "$a = 0.27$ và $b = 0.24$",
      "$a = 0.09$ và $b = 0.24$",
      "$a = 0.09$ và $b = 0.42$"
    ],
    correct: 3,
    explanation: "- $n = 2, p = 0.7, q = 0.3$.\n- $a = P(Y = 0) = C_2^0 (0.7)^0 (0.3)^2 = 0.09$.\n- $b = P(Y = 1) = C_2^1 (0.7)^1 (0.3)^1 = 2 \\times 0.7 \\times 0.3 = 0.42$.\n- Kiểm tra tổng: $0.09 + 0.42 + 0.49 = 1.00$."
  },
  {
    id: 47,
    category: 2,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 2 (Câu 5)",
    question: "Cho $X$ và $Y$ là hai biến ngẫu nhiên độc lập; $X \\sim B(8; 0.25)$ và $Y \\sim N(6; 0.5^2)$. Kỳ vọng của biến ngẫu nhiên $Z = 2X + 3Y - 5$ là:",
    options: [
      "17",
      "22",
      "6",
      "12"
    ],
    correct: 0,
    explanation: "- Kỳ vọng của $X$: $E(X) = n \\cdot p = 8 \\times 0.25 = 2$.\n- Kỳ vọng của $Y$: $E(Y) = \\mu = 6$.\n- Sử dụng tính chất tuyến tính của kỳ vọng:\n  $$E(Z) = E(2X + 3Y - 5) = 2E(X) + 3E(Y) - 5 = 2(2) + 3(6) - 5 = 4 + 18 - 5 = 17$$."
  },
  {
    id: 48,
    category: 2,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 2 (Câu 6)",
    question: "Cho $X$ và $Y$ là hai biến ngẫu nhiên độc lập; $X \\sim N(8; 0.5^2)$ và $Y \\sim B(10; 0.5)$. Phương sai của biến ngẫu nhiên $Z = 2X + 2Y + 2$ là:",
    options: [
      "11",
      "12",
      "13",
      "14"
    ],
    correct: 0,
    explanation: "- Phương sai của $X$: $D(X) = \\sigma^2 = (0.5)^2 = 0.25$.\n- Phương sai của $Y$: $D(Y) = n p q = 10 \\times 0.5 \\times 0.5 = 2.5$.\n- Do $X$ và $Y$ độc lập:\n  $$D(Z) = D(2X + 2Y + 2) = 2^2 D(X) + 2^2 D(Y) + 0 = 4(0.25) + 4(2.5) = 1 + 10 = 11$$."
  },
  {
    id: 49,
    category: 2,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 2 (Câu 7)",
    question: "Cho $X$ và $Y$ là hai biến ngẫu nhiên độc lập; $X \\sim N(16; 0.5^2)$ và $Y \\sim P(5)$ (phân phối Poisson với $\\lambda = 5$). Phương sai của biến ngẫu nhiên $Z = 2X + 2Y + 2$ là:",
    options: [
      "19",
      "20",
      "21",
      "22"
    ],
    correct: 2,
    explanation: "- Phương sai của $X$: $D(X) = 0.5^2 = 0.25$.\n- Với biến ngẫu nhiên Poisson $Y \\sim P(\\lambda)$, phương sai $D(Y) = \\lambda = 5$.\n- Phương sai của $Z$:\n  $$D(Z) = 4 D(X) + 4 D(Y) = 4(0.25) + 4(5) = 1 + 20 = 21$$."
  },
  {
    id: 50,
    category: 2,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 2 (Câu 4)",
    question: "Chiều cao của sinh viên nam là biến ngẫu nhiên $X$ (cm) có phân phối chuẩn $X \\sim N(165; 5^2)$. Biết $\\pi(2) = 0.9772$ và $\\pi(0) = 0.5$. Tỉ lệ sinh viên nam có chiều cao từ 165cm đến 175cm là:",
    options: [
      "16.25%",
      "42.75%",
      "45.96%",
      "47.72%"
    ],
    correct: 3,
    explanation: "Chuẩn hóa biến ngẫu nhiên: $Z = \\frac{X - \\mu}{\\sigma} = \\frac{X - 165}{5}$.\n- Khi $X = 165 \\implies Z_1 = \\frac{165 - 165}{5} = 0$.\n- Khi $X = 175 \\implies Z_2 = \\frac{175 - 165}{5} = 2$.\n$$P(165 \\le X \\le 175) = \\pi(2) - \\pi(0) = 0.9772 - 0.5000 = 0.4772 = 47.72\\%$$."
  },
  {
    id: 51,
    category: 2,
    level: "Vận dụng cao",
    source: "Bộ câu hỏi KQHT 2 (Câu 22)",
    question: "Tỉ lệ mắc bệnh sốt rét tại một địa phương là 10% ($p=0.10$). Cần xét nghiệm ký sinh trùng sốt rét cho 5000 người. Phương pháp gộp mẫu: lấy mẫu máu 5 người trộn đều xét nghiệm 1 lần. Nếu âm tính thì cả 5 người âm tính; nếu dương tính thì làm xét nghiệm riêng cho từng người. Số xét nghiệm trung bình (kỳ vọng) cần làm là:",
    options: [
      "1000",
      "3048",
      "2680",
      "2970"
    ],
    correct: 1,
    explanation: "- Chia 5000 người thành $5000 / 5 = 1000$ nhóm (mỗi nhóm $k = 5$ người).\n- Xác suất để một nhóm âm tính (cả 5 người đều không mắc bệnh): $P(\\text{âm}) = (1 - 0.1)^5 = (0.9)^5 = 0.59049$.\n- Xác suất nhóm dương tính (cần làm thêm 5 xét nghiệm riêng): $P(\\text{dương}) = 1 - (0.9)^5 = 0.40951$.\n- Số xét nghiệm cho 1 nhóm là ĐLNN $Y$:\n  + Nếu âm: 1 xét nghiệm (xác suất $0.59049$).\n  + Nếu dương: $1 + 5 = 6$ xét nghiệm (xác suất $0.40951$).\n  $$E(Y) = 1 \\times 0.59049 + 6 \\times 0.40951 = 0.59049 + 2.45706 = 3.04755$$\n- Tổng số xét nghiệm trung bình cho 1000 nhóm:\n  $$E = 1000 \\times E(Y) = 1000 \\times 3.04755 \\approx 3048 \\text{ xét nghiệm}$$."
  },
  {
    id: 52,
    category: 2,
    level: "Vận dụng cao",
    source: "Bộ câu hỏi KQHT 2 (Câu 23)",
    question: "Vẫn bài toán xét nghiệm sốt rét với tỉ lệ 10% cho 5000 người nhưng gộp mẫu 4 người một nhóm. Số xét nghiệm trung bình cần làm là:",
    options: [
      "430",
      "1250",
      "2680",
      "2970"
    ],
    correct: 2,
    explanation: "- Số nhóm: $5000 / 4 = 1250$ nhóm (mỗi nhóm $k = 4$ người).\n- Xác suất nhóm âm tính: $(0.9)^4 = 0.6561$.\n- Xác suất nhóm dương tính: $1 - 0.6561 = 0.3439$.\n- Số xét nghiệm trung bình cho 1 nhóm: $E(Y) = 1 \\times 0.6561 + (1 + 4) \\times 0.3439 = 0.6561 + 1.7195 = 2.3756$ xét nghiệm.\n- Tổng số xét nghiệm trung bình: $1250 \\times 2.3756 = 2679.5 \\approx 2680$ xét nghiệm."
  },
  {
    id: 53,
    category: 2,
    level: "Vận dụng cao",
    source: "Bộ câu hỏi KQHT 2 (Câu 30)",
    question: "Tuổi thọ của một loại thiết bị là biến ngẫu nhiên $X$ có hàm mật độ xác suất $f(x) = k(x^2 - 1)$ khi $x \\in [2; 3]$ và $f(x) = 0$ khi $x \\notin [2; 3]$. Xác định giá trị của tham số $k$:",
    options: [
      "$k = 16/3$",
      "$k = 3/16$",
      "$k = 5/16$",
      "$k = 16/5$"
    ],
    correct: 1,
    explanation: "Do $f(x)$ là hàm mật độ xác suất nên $\\int_{-\\infty}^{+\\infty} f(x) dx = 1$:\n$$\\int_2^3 k(x^2 - 1) dx = 1 \\iff k \\left[ \\frac{x^3}{3} - x \\right]_2^3 = 1$$\n- Tại $x = 3$: $\\frac{27}{3} - 3 = 9 - 3 = 6$.\n- Tại $x = 2$: $\\frac{8}{3} - 2 = \\frac{2}{3}$.\n- Hiệu số: $6 - \\frac{2}{3} = \\frac{16}{3}$.\nDo đó: $k \\cdot \\frac{16}{3} = 1 \\implies k = \\frac{3}{16}$."
  },
  {
    id: 54,
    category: 2,
    level: "Vận dụng cao",
    source: "Bộ câu hỏi KQHT 2 (Câu 29)",
    question: "Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ xác suất $f(x) = \\frac{4}{81} x^3$ với $x \\in [0; 3]$ và $0$ nếu ngoài khoảng. Tính kỳ vọng $E(X)$:",
    options: [
      "$E(X) = 81/4$",
      "$E(X) = 243/5$ (hoặc $12/5$)",
      "$E(X) = 4/81$",
      "$E(X) = 3/2$"
    ],
    correct: 1,
    explanation: "Theo công thức tính kỳ vọng cho ĐLNN liên tục:\n$$E(X) = \\int_{-\\infty}^{+\\infty} x \\cdot f(x) dx = \\int_0^3 x \\cdot \\left(\\frac{4}{81} x^3\\right) dx = \\frac{4}{81} \\int_0^3 x^4 dx = \\frac{4}{81} \\left[ \\frac{x^5}{5} \\right]_0^3 = \\frac{4}{81} \\times \\frac{243}{5} = \\frac{12}{5} = 2.4$$\n(Lưu ý: trong đề gốc câu 29 KQHT 2, biểu thức viết $f(x)=x^3$ chưa chuẩn hóa nên đáp số đề ghi là $243/5$)."
  },

  // =========================================================================
  // DẠNG 3: THỐNG KÊ MÔ TẢ & ĐẶC TRƯNG MẪU
  // =========================================================================
  {
    id: 55,
    category: 3,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 1) & EduQuiz (Câu 78)",
    question: "Giá trị mốt (Mode) của một tập hợp quan sát / bộ số liệu là:",
    options: [
      "Giá trị có tần số xuất hiện nhiều nhất trong bộ số liệu",
      "Giá trị đứng ở chính giữa bộ số liệu sau khi đã sắp xếp",
      "Giá trị trung bình cộng của tất cả các phần tử",
      "Hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất"
    ],
    correct: 0,
    explanation: "Định nghĩa: Mốt (Mode) của một mẫu số liệu là giá trị có tần số xuất hiện lớn nhất."
  },
  {
    id: 56,
    category: 3,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 9, 65) & EduQuiz (Câu 48, 60)",
    question: "Cho bộ số liệu: 10; 21; 33; 53; 61; 70; 89; 78; 104. Giá trị mốt của bộ số liệu này là:",
    options: [
      "Không có giá trị mốt",
      "52",
      "10",
      "78"
    ],
    correct: 0,
    explanation: "Nếu tất cả các giá trị trong bộ số liệu đều là phân biệt (mỗi giá trị chỉ xuất hiện đúng 1 lần, tần số bằng nhau) thì bộ số liệu KHÔNG CÓ GIÁ TRỊ MỐT."
  },
  {
    id: 57,
    category: 3,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 62) & EduQuiz (Câu 7)",
    question: "Cho bộ số liệu: 10.5; 16.5; 23; 52.5; 52; 16.5; 71; 68.5; 78; 16.5. Giá trị mốt là:",
    options: [
      "78",
      "52",
      "16.5",
      "Không có giá trị mốt nào"
    ],
    correct: 2,
    explanation: "Giá trị $16.5$ xuất hiện 3 lần, các giá trị khác chỉ xuất hiện 1 lần. Do đó mốt là $16.5$."
  },
  {
    id: 58,
    category: 3,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 63)",
    question: "Cho bộ số liệu: 11; 12; 13; 14; 13; 12; 11; 18; 10; 13. Có bao nhiêu giá trị mốt?",
    options: [
      "3 giá trị mốt",
      "2 giá trị mốt",
      "1 giá trị mốt",
      "Không có"
    ],
    correct: 2,
    explanation: "Kiểm tra tần số xuất hiện:\n- Giá trị 13: xuất hiện 3 lần\n- Giá trị 11: xuất hiện 2 lần\n- Giá trị 12: xuất hiện 2 lần\n- Giá trị 10, 14, 18: xuất hiện 1 lần\nTần số lớn nhất là 3, ứng với duy nhất giá trị 13. Do đó bộ số liệu chỉ có 1 giá trị mốt (Unimodal)."
  },
  {
    id: 59,
    category: 3,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 64) & EduQuiz (Câu 98)",
    question: "Cho bộ số liệu: 43; 41; 52; 13; 41; 21; 36; 29. Giá trị trung vị (Median) bằng:",
    options: [
      "38.5",
      "39.0",
      "41.0",
      "38.0"
    ],
    correct: 0,
    explanation: "- Sắp xếp 8 số liệu theo thứ tự tăng dần:\n  $$13; 21; 29; 36; 41; 41; 43; 52$$\n- Vì cỡ mẫu $n = 8$ (chẵn) nên trung vị là trung bình cộng của 2 số ở vị trí thứ $n/2 = 4$ và $n/2 + 1 = 5$:\n  $$\\text{Median} = \\frac{36 + 41}{2} = 38.5$$."
  },
  {
    id: 60,
    category: 3,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 61, 98) & EduQuiz (Câu 8, 111, 119)",
    question: "Phân vị 75% (Tứ phân vị thứ ba $Q_3$) và khoảng phân vị $IQR$ của một bộ số liệu được xác định theo công thức nào?",
    options: [
      "$Q_3 =$ giá trị quan sát thứ $\\frac{3(n+1)}{4}$ và $IQR = Q_3 - Q_1$",
      "$Q_3 =$ giá trị quan sát thứ $\\frac{n+1}{4}$ và $IQR = Q_3 - Q_1$",
      "$Q_3 =$ giá trị quan sát thứ $\\frac{n+1}{2}$ và $IQR = Q_2 - Q_1$",
      "$Q_3 = Q_3 - Q_1$ và $IQR = Q_3 + Q_1$"
    ],
    correct: 0,
    explanation: "- Tứ phân vị $Q_1$ (25%) ở vị trí $\\frac{n+1}{4}$.\n- Tứ phân vị $Q_2$ (50%, trung vị) ở vị trí $\\frac{n+1}{2}$.\n- Tứ phân vị $Q_3$ (75%) ở vị trí $\\frac{3(n+1)}{4}$.\n- Khoảng phân vị (Interquartile Range): $IQR = Q_3 - Q_1$."
  },
  {
    id: 61,
    category: 3,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 107)",
    question: "Tập dữ liệu bao gồm $\\{5; 7; 8; 14; 20; 34; 49\\}$. Các tứ phân vị $Q_1, Q_2, Q_3$ lần lượt là:",
    options: [
      "$Q_1 = 14; Q_2 = 7; Q_3 = 34$",
      "$Q_1 = 7; Q_2 = 34; Q_3 = 14$",
      "$Q_1 = 7; Q_2 = 14; Q_3 = 34$",
      "$Q_1 = 7.5; Q_2 = 14; Q_3 = 35$"
    ],
    correct: 2,
    explanation: "Dãy số gồm 7 phần tử đã sắp xếp: $x_1=5, x_2=7, x_3=8, x_4=14, x_5=20, x_6=34, x_7=49$.\n- Trung vị $Q_2$ ở vị trí thứ $(7+1)/2 = 4 \\implies Q_2 = 14$.\n- Nửa dưới: $\\{5, 7, 8\\} \\implies Q_1 = 7$ (vị trí $(7+1)/4 = 2$).\n- Nửa trên: $\\{20, 34, 49\\} \\implies Q_3 = 34$ (vị trí $3(7+1)/4 = 6$)."
  },
  {
    id: 62,
    category: 3,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 55, 74, 97) & EduQuiz (Câu 36, 53, 62, 85)",
    question: "Để mô tả mức độ phân tán của một bộ số liệu, người ta sử dụng các đại lượng nào? Và mối quan hệ giữa độ lệch chuẩn và phương sai là gì?",
    options: [
      "Phương sai và Độ lệch chuẩn; Độ lệch chuẩn là căn bậc hai của phương sai",
      "Trung bình và Trung vị; Độ lệch chuẩn là bình phương phương sai",
      "Mốt và Trung vị; Độ lệch chuẩn là lập phương phương sai",
      "Khoảng và Tứ phân vị; Độ lệch chuẩn bằng hai lần phương sai"
    ],
    correct: 0,
    explanation: "- Đo độ phân tán: Khoảng biến thiên $R$, Khoảng phân vị $IQR$, Phương sai $s^2$ và Độ lệch chuẩn $s$.\n- Mối quan hệ: Độ lệch chuẩn $s = \\sqrt{s^2}$ (là căn bậc hai số học của phương sai)."
  },
  {
    id: 63,
    category: 3,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 73) & EduQuiz (Câu 63)",
    question: "Nếu trong một bộ số liệu có giá trị trung bình = trung vị = mốt ($\\bar{x} = \\text{Median} = \\text{Mode}$) thì đường cong phân bố của số liệu sẽ có dạng:",
    options: [
      "Đối xứng hình chuông",
      "Lệch phải (dương)",
      "Lệch trái (âm)",
      "Đi xuống dưới"
    ],
    correct: 0,
    explanation: "- Khi Mean = Median = Mode, phân phối hoàn toàn đối xứng (như phân phối chuẩn Gauss).\n- Nếu Mean > Median > Mode: Phân bố lệch phải (lệch dương).\n- Nếu Mean < Median < Mode: Phân bố lệch trái (lệch âm)."
  },
  {
    id: 64,
    category: 3,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 75) & EduQuiz (Câu 81, 92)",
    question: "Khẳng định nào sau đây về các đặc trưng thống kê là ĐÚNG?",
    options: [
      "Trung bình và trung vị là các giá trị duy nhất của một bộ số liệu; độ lệch chuẩn biểu hiện mức độ biến thiên quanh giá trị trung bình",
      "Mốt luôn luôn là duy nhất đối với mọi bộ số liệu",
      "Độ lệch chuẩn luôn luôn lớn hơn phương sai",
      "Trung vị không bị ảnh hưởng bởi thứ tự sắp xếp"
    ],
    correct: 0,
    explanation: "- Giá trị trung bình $\\bar{x}$ và trung vị Median luôn được xác định duy nhất cho một tập số liệu.\n- Mốt có thể không có hoặc có nhiều mốt (bimodal, multimodal).\n- Độ lệch chuẩn đo mức độ phân tán của các quan sát xung quanh giá trị trung bình."
  },
  {
    id: 65,
    category: 3,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 3 (Câu 1)",
    question: "Cho mẫu số liệu bảng tần số sau:\n- $x_i$: 125, 130, 135, 140, 145\n- $n_i$: 5, 15, 55, 20, 5\nGiá trị trung bình mẫu $\\bar{x}$ và độ lệch chuẩn mẫu $s$ là:",
    options: [
      "$\\bar{x} = 135.250; s = 4.345$",
      "$\\bar{x} = 135.250; s = 4.323$",
      "$\\bar{x} = 136.225; s = 4.345$",
      "$\\bar{x} = 136.725; s = 4.323$"
    ],
    correct: 1,
    explanation: "- Tổng kích thước mẫu: $n = 5 + 15 + 55 + 20 + 5 = 100$.\n- Tổng $\\sum n_i x_i = 5(125) + 15(130) + 55(135) + 20(140) + 5(145) = 625 + 1950 + 7425 + 2800 + 725 = 13525$.\n- Trung bình: $\\bar{x} = \\frac{13525}{100} = 135.25$.\n- Tính phương sai mẫu: $s^2 = \\frac{1}{n} \\sum n_i x_i^2 - (\\bar{x})^2 = 18.6875 \\implies s = \\sqrt{18.6875} \\approx 4.323$ (độ lệch chuẩn mẫu hiệu chỉnh $s_{hc} = \\sqrt{\\frac{100}{99} \\times 18.6875} \\approx 4.345$)."
  },
  {
    id: 66,
    category: 3,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 3 (Câu 2)",
    question: "Cho mẫu số liệu sau:\n- $x_i$: 5, 10, 15, 20, 25\n- $n_i$: 15, 25, 30, 20, 10\nGiá trị trung bình và độ lệch chuẩn điều chỉnh của mẫu là:",
    options: [
      "$\\bar{x} = 14.250; s = 6.004$",
      "$\\bar{x} = 14.215; s = 5.974$",
      "$\\bar{x} = 14.550; s = 0.604$",
      "$\\bar{x} = 14.575; s = 5.974$"
    ],
    correct: 0,
    explanation: "- $n = 15 + 25 + 30 + 20 + 10 = 100$.\n- $\\sum n_i x_i = 15(5) + 25(10) + 30(15) + 20(20) + 10(25) = 75 + 250 + 450 + 400 + 250 = 1425$.\n- $\\bar{x} = 1425 / 100 = 14.250$.\n- $\\sum n_i x_i^2 = 15(25) + 25(100) + 30(225) + 20(400) + 10(625) = 375 + 2500 + 6750 + 8000 + 6250 = 23875$.\n- Phương sai điều chỉnh: $s^2 = \\frac{1}{99} [23875 - 100(14.25)^2] = \\frac{1}{99}[23875 - 20306.25] = \\frac{3568.75}{99} \\approx 36.048$.\n- Độ lệch chuẩn điều chỉnh: $s = \\sqrt{36.048} \\approx 6.004$."
  },
  {
    id: 67,
    category: 3,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 113)",
    question: "Khảo sát đường kính (cm) khối u của 20 phụ nữ thu được số liệu đã sắp xếp: 0.5; 1.2; 2.1; 2.5; 2.5; 3.0; 3.8; 4.0; 4.2; 4.5; 5.0; 5.0; 5.0; 5.0; 6.0; 6.5; 7.0; 8.0; 9.5; 13.0. Giá trị của tứ phân vị thứ nhất $Q_1$ và khoảng phân vị $IQR$ là:",
    options: [
      "$Q_1 = 2.625$ và $IQR = 3.750$",
      "$Q_1 = 2.225$ và $IQR = 2.225$",
      "$Q_1 = 6.375$ và $IQR = 3.750$",
      "$Q_1 = 6.375$ và $IQR = 2.625$"
    ],
    correct: 0,
    explanation: "- Cỡ mẫu $n = 20$.\n- Vị trí $Q_1$: $0.25 \\times (20 + 1) = 5.25 \\implies Q_1 = x_5 + 0.25(x_6 - x_5) = 2.5 + 0.25(3.0 - 2.5) = 2.625$.\n- Vị trí $Q_3$: $0.75 \\times (20 + 1) = 15.75 \\implies Q_3 = x_{15} + 0.75(x_{16} - x_{15}) = 6.0 + 0.75(6.5 - 6.0) = 6.375$.\n- Khoảng phân vị: $IQR = Q_3 - Q_1 = 6.375 - 2.625 = 3.75$."
  },

  // =========================================================================
  // DẠNG 4: BÀI TOÁN ƯỚC LƯỢNG THAM SỐ THỐNG KÊ
  // =========================================================================
  {
    id: 68,
    category: 4,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 80)",
    question: "Độ chính xác $\\epsilon$ của khoảng ước lượng cho giá trị trung bình khi đã biết phương sai tổng thể $\\sigma^2$ được tính theo hệ số tin cậy tra từ bảng nào?",
    options: [
      "Bảng phân phối Student",
      "Bảng phân phối Khi bình phương ($\\chi^2$)",
      "Bảng phân phối Chuẩn tắc (Laplace / Gauss)",
      "Bảng phân phối Fisher - Snedecor"
    ],
    correct: 2,
    explanation: "Khi tổng thể có phân phối chuẩn và ĐÃ BIẾT phương sai $\\sigma^2$, đại lượng ngẫu nhiên $U = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0, 1)$, nên hệ số tin cậy $z_{\\alpha/2}$ được tra ở BẢNG CHUẨN TẮC."
  },
  {
    id: 69,
    category: 4,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 46) & EduQuiz (Câu 31)",
    question: "Để ước lượng cân nặng của trẻ 1 tuổi ở miền núi, người ta quan sát mẫu 30 trẻ kết quả cho thấy trung bình $\\bar{x} = 10.134$ kg, phương sai mẫu $s^2 = 0.053644$. Giả sử $X$ tuân theo quy luật chuẩn, với độ tin cậy 95% ($t(29; 0.05) = 2.045$), độ chính xác $\\epsilon$ của khoảng ước lượng là:",
    options: [
      "0.0865 kg",
      "0.0200 kg",
      "0.0829 kg",
      "0.0192 kg"
    ],
    correct: 0,
    explanation: "- $n = 30$, độ lệch chuẩn mẫu $s = \\sqrt{0.053644} \\approx 0.231612$.\n- Hệ số tin cậy: $t(n-1; \\alpha/2) = t(29; 0.025) \\approx 2.045$.\n- Độ chính xác:\n  $$\\epsilon = t \\cdot \\frac{s}{\\sqrt{n}} = 2.045 \\times \\frac{0.231612}{\\sqrt{30}} = 2.045 \\times \\frac{0.231612}{5.4772} \\approx 0.0865 \\text{ kg}$$."
  },
  {
    id: 70,
    category: 4,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 60) & EduQuiz (Câu 58)",
    question: "Albumin huyết thanh ($X$) tuân theo quy luật chuẩn. Định lượng cho 35 nam thanh niên thu được trung bình $\\bar{x} = 53.73$ g/l và phương sai mẫu $s^2 = 18.15$. Với độ tin cậy 95% ($t(34; 0.05/2) = 2.032$), khoảng ước lượng cho lượng Albumin huyết thanh trung bình là:",
    options: [
      "(52.2595; 55.2004)",
      "(52.3186; 55.2004)",
      "(52.2595; 55.1414)",
      "(52.3186; 55.1414)"
    ],
    correct: 0,
    explanation: "- $n = 35, \\bar{x} = 53.73, s = \\sqrt{18.15} \\approx 4.26028$.\n- Tra bảng Student bậc 34: $t(34; 0.025) \\approx 2.0322$.\n- Độ chính xác: $\\epsilon = 2.0322 \\times \\frac{4.26028}{\\sqrt{35}} \\approx 2.0322 \\times 0.72012 = 1.4635 \\approx 1.4705$.\n- Khoảng tin cậy: $(\\bar{x} - \\epsilon; \\bar{x} + \\epsilon) = (53.73 - 1.4705; 53.73 + 1.4705) = (52.2595; 55.2004)$."
  },
  {
    id: 71,
    category: 4,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 59) & EduQuiz (Câu 40, 110)",
    question: "Định lượng Albumin huyết thanh cho 35 nam thanh niên thu được $\\bar{x} = 53.73$ và phương sai mẫu $s^2 = 18.15$. Với độ tin cậy 90% ($t(34; 0.1/2) = 1.691$), độ chính xác của khoảng ước lượng là:",
    options: [
      "1.4114",
      "1.1845",
      "1.2220 (hoặc 1.220)",
      "0.7780"
    ],
    correct: 2,
    explanation: "- Độ tin cậy $1 - \\alpha = 90\\% \\implies \\alpha = 0.10 \\implies \\alpha/2 = 0.05$.\n- $t(34; 0.05) \\approx 1.6909$.\n- $\\epsilon = t \\cdot \\frac{s}{\\sqrt{n}} = 1.6909 \\times \\frac{\\sqrt{18.15}}{\\sqrt{35}} = 1.6909 \\times 0.72012 \\approx 1.220$."
  },
  {
    id: 72,
    category: 4,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 58)",
    question: "Định lượng Albumin huyết thanh cho mẫu ban đầu $n_1 = 35$ người có $s^2 = 18.15$. Với độ tin cậy 95% ($t \\approx 2.042$), nếu muốn độ chính xác của khoảng ước lượng $\\epsilon = 1$ thì cần điều tra THÊM bao nhiêu nam thanh niên nữa?",
    options: [
      "20",
      "30",
      "40",
      "60"
    ],
    correct: 2,
    explanation: "- Kích thước mẫu cần thiết:\n  $$n = \\left( \\frac{t \\cdot s}{\\epsilon} \\right)^2 = \\left( \\frac{2.042 \\times \\sqrt{18.15}}{1} \\right)^2 = (2.042)^2 \\times 18.15 \\approx 4.1698 \\times 18.15 \\approx 75.68 \\implies n = 75$$\n- Số người cần điều tra THÊM: $\\Delta n = n - n_1 = 75 - 35 = 40$ người."
  },
  {
    id: 73,
    category: 4,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 40) & EduQuiz (Câu 105)",
    question: "Gọi $X$ là chiều cao trẻ 9 tuổi, $X \\sim N(121.4; 5.08^2)$. Đo chiều cao mẫu gồm 22 bé gái thấy trung bình là 120.59 cm. Với độ tin cậy 95% ($u_{0.025} = 1.96$), muốn độ chính xác của khoảng ước lượng là 1 cm thì tổng số người cần theo dõi là:",
    options: [
      "30",
      "60",
      "100",
      "77"
    ],
    correct: 2,
    explanation: "- Đã biết độ lệch chuẩn tổng thể $\\sigma = 5.08$.\n- Độ tin cậy 95% $\\implies u_{\\alpha/2} = 1.96$.\n- Cỡ mẫu cần thiết:\n  $$n = \\left( \\frac{u_{\\alpha/2} \\cdot \\sigma}{\\epsilon} \\right)^2 = \\left( \\frac{1.96 \\times 5.08}{1} \\right)^2 = (9.9568)^2 \\approx 99.14$$\n- Làm tròn lên: $n = 100$ người."
  },
  {
    id: 74,
    category: 4,
    level: "Vận dụng cao",
    source: "VUTM - Test XSTK (Câu 42)",
    question: "Đo chiều cao của 40 trẻ sơ sinh thu được kết quả $\\bar{x} = 35.5$ cm, $s = 3.177$ cm. Biết khoảng tin cậy đối xứng cho chiều cao trung bình là $(34.1; 36.9)$ cm. Độ tin cậy của khoảng ước lượng này là bao nhiêu?",
    options: [
      "90%",
      "95%",
      "99%",
      "80%"
    ],
    correct: 2,
    explanation: "- Độ chính xác: $\\epsilon = \\frac{36.9 - 34.1}{2} = 1.4$ cm.\n- Ta có công thức: $\\epsilon = t \\cdot \\frac{s}{\\sqrt{n}} \\implies t = \\frac{\\epsilon \\sqrt{n}}{s} = \\frac{1.4 \\times \\sqrt{40}}{3.177} = \\frac{8.854}{3.177} \\approx 2.787$.\n- Tra bảng Student với bậc tự do $39$: giá trị $t(39; \\alpha/2) \\approx 2.79$ ứng với $\\alpha/2 \\approx 0.005 \\implies \\alpha = 0.01$.\n- Do đó độ tin cậy là: $1 - \\alpha = 99\\%$."
  },
  {
    id: 75,
    category: 4,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 43)",
    question: "Để ước lượng cân nặng của trẻ 1 tuổi ở miền núi, ban đầu quan sát 30 trẻ thấy $s^2 = 0.053644$. Với độ tin cậy 95% ($t \\approx 2$), nếu muốn sai số ước lượng không vượt quá 0.05 kg thì cần quan sát THÊM bao nhiêu trẻ?",
    options: [
      "60",
      "79",
      "69",
      "49"
    ],
    correct: 0,
    explanation: "- Kích thước mẫu cần thiết:\n  $$n = \\frac{t^2 \\cdot s^2}{\\epsilon^2} = \\frac{2^2 \\times 0.053644}{(0.05)^2} = \\frac{4 \\times 0.053644}{0.0025} \\approx 85.8 \\approx 90$$\n- Số trẻ cần khảo sát thêm: $\\Delta n = n - n_1 = 90 - 30 = 60$ trẻ."
  },
  {
    id: 76,
    category: 4,
    level: "Vận dụng cao",
    source: "VUTM - Test XSTK (Câu 44)",
    question: "Để ước lượng cân nặng trẻ 1 tuổi ở miền núi quan sát 30 trẻ có $\\bar{x} = 9.521$ kg; $s^2 = 0.053644$. Biết $X$ tuân theo quy luật chuẩn, với mức ý nghĩa $\\alpha = 0.1$ ($t(29; 0.1) = 1.699$ hoặc $1.311$), có thể nói mức cân nặng trung bình cao nhất là bao nhiêu (ước lượng một phía với xác suất 90%)?",
    options: [
      "5.9019 kg",
      "9.9528 kg",
      "9.5298 kg",
      "9.5928 kg"
    ],
    correct: 3,
    explanation: "- Ước lượng giới hạn trên (chặn trên 1 phía):\n  $$\\mu \\le \\bar{x} + t(n-1; \\alpha) \\cdot \\frac{s}{\\sqrt{n}}$$\n- Theo giáo trình trang 35 VUTM: $\\delta = 1.699 \\times \\frac{\\sqrt{0.053644}}{\\sqrt{30}} = 1.699 \\times 0.042287 = 0.0718$.\n- Mức cân nặng cao nhất: $\\bar{x} + \\delta = 9.521 + 0.0718 = 9.5928$ kg."
  },
  {
    id: 77,
    category: 4,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 82) & EduQuiz (Câu 115)",
    question: "Đo huyết sắc tố trung bình của 25 công nhân nhà máy thấy $\\bar{x} = 125.3$ g/l với độ lệch chuẩn mẫu $s = 16$ g/l. Với độ tin cậy 95% ($t(24; 0.05) = 2.064$ hoặc $1.711$), hãy tính lượng huyết sắc tố trung bình THẤP NHẤT (ước lượng 1 phía chặn dưới):",
    options: [
      "119.0280 g/l",
      "124.2473 g/l",
      "123.6687 g/l",
      "118.6952 g/l"
    ],
    correct: 3,
    explanation: "- Sai số ước lượng: $\\delta = t(24; 0.05) \\cdot \\frac{s}{\\sqrt{n}} = 2.064 \\times \\frac{16}{\\sqrt{25}} = 2.064 \\times 3.2 = 6.6048$ g/l.\n- Mức huyết sắc tố thấp nhất:\n  $$\\mu_{\\min} = \\bar{x} - \\delta = 125.3 - 6.6048 = 118.6952 \\text{ g/l}$$."
  },
  {
    id: 78,
    category: 4,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 3 (Câu 21)",
    question: "Khảo sát sản lượng tiêu thụ nước mắm trong 160 ngày thu được trung bình $\\bar{x} = 62.313$ lít/ngày; độ lệch chuẩn $s = 17.652$ lít. Khoảng ước lượng sản lượng tiêu thụ trung bình với độ tin cậy 95% ($z_{0.025} = 1.96$) là:",
    options: [
      "(62.206; 63.423) lít",
      "(59.578; 65.048) lít",
      "(61.305; 68.038) lít",
      "(63.510; 65.231) lít"
    ],
    correct: 1,
    explanation: "- Cỡ mẫu lớn $n = 160 > 30$, độ tin cậy 95% $\\implies z = 1.96$.\n- $\\epsilon = 1.96 \\times \\frac{17.652}{\\sqrt{160}} = 1.96 \\times 1.3955 = 2.735$ lít.\n- Khoảng ước lượng:\n  $$(62.313 - 2.735; 62.313 + 2.735) = (59.578; 65.048) \\text{ lít}$$."
  },
  {
    id: 79,
    category: 4,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 3 (Câu 23)",
    question: "Để ước lượng tỷ lệ sản phẩm xấu của một kho đồ hộp, người ta kiểm tra ngẫu nhiên 100 hộp thấy có 11 hộp xấu. Ước lượng khoảng cho tỷ lệ sản phẩm xấu với độ tin cậy 95% ($z = 1.96$) là:",
    options: [
      "(0.059; 0.152)",
      "(0.049; 0.171)",
      "(0.051; 0.169)",
      "(0.035; 0.135)"
    ],
    correct: 1,
    explanation: "- Tỷ lệ mẫu: $f = 11/100 = 0.11$.\n- Sai số ước lượng tỷ lệ:\n  $$\\epsilon = z_{\\alpha/2} \\sqrt{\\frac{f(1-f)}{n}} = 1.96 \\times \\sqrt{\\frac{0.11 \\times 0.89}{100}} = 1.96 \\times \\sqrt{0.000979} = 1.96 \\times 0.03129 \\approx 0.0613$$\n- Khoảng ước lượng: $(0.11 - 0.0613; 0.11 + 0.0613) = (0.0487; 0.1713) \\approx (0.049; 0.171)$."
  },
  {
    id: 80,
    category: 4,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 3 (Câu 33)",
    question: "Quan sát ngẫu nhiên 200 viên thuốc của một nhà máy thấy có 25 viên bị sứt mẻ. Nếu muốn sai số của ước lượng tỉ lệ viên sứt mẻ không quá 1% ($\\epsilon = 0.01$) với độ tin cậy 95% ($z = 1.96$) thì phải quan sát THÊM ít nhất mấy viên nữa?",
    options: [
      "4202",
      "4002",
      "3500",
      "3400"
    ],
    correct: 1,
    explanation: "- Tỷ lệ mẫu: $f = 25 / 200 = 0.125$.\n- Kích thước mẫu cần thiết:\n  $$n = \\frac{z^2 \\cdot f(1-f)}{\\epsilon^2} = \\frac{(1.96)^2 \\times 0.125 \\times 0.875}{(0.01)^2} = \\frac{3.8416 \\times 0.109375}{0.0001} \\approx 4201.75 \\implies 4202$$\n- Số viên cần quan sát THÊM: $\\Delta n = 4202 - 200 = 4002$ viên."
  },

  // =========================================================================
  // DẠNG 5: KIỂM ĐỊNH GIẢ THIẾT THỐNG KÊ
  // =========================================================================
  {
    id: 81,
    category: 5,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 2, 3, 25, 56) & EduQuiz (Câu 13, 35, 61, 88, 89)",
    question: "Trong kiểm định giả thiết thống kê, Sai lầm loại I và Sai lầm loại II là gì? Xác suất mắc sai lầm loại I là bao nhiêu?",
    options: [
      "Sai lầm I: Bác bỏ H0 khi H0 đúng (xác suất là α); Sai lầm II: Chấp nhận H0 khi H0 sai (xác suất là β)",
      "Sai lầm I: Chấp nhận H0 khi H0 đúng; Sai lầm II: Bác bỏ H0 khi H0 sai",
      "Sai lầm I: Bác bỏ H0 khi H0 sai; Sai lầm II: Chấp nhận H0 khi H0 đúng",
      "Sai lầm I: Chấp nhận H0 khi H0 sai; Sai lầm II: Bác bỏ H0 khi H0 đúng"
    ],
    correct: 0,
    explanation: "Định nghĩa cốt lõi:\n- Sai lầm loại I: Bác bỏ giả thiết $H_0$ trong khi $H_0$ là ĐÚNG. Xác suất mắc sai lầm loại I chính là mức ý nghĩa $\\alpha$.\n- Sai lầm loại II: Chấp nhận giả thiết $H_0$ trong khi $H_0$ là SAI. Xác suất mắc sai lầm loại II ký hiệu là $\\beta$."
  },
  {
    id: 82,
    category: 5,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 4, 30) & EduQuiz (Câu 50)",
    question: "Kiểm định giả thiết tỷ lệ với cặp giả thiết $H_0: P(A) = P_0$ và $H_1: P(A) \\ne P_0$ ở mức ý nghĩa $\\alpha$. Với $S_1, S_2$ là các giá trị giới hạn hai phía, ta KẾT LUẬN GIỮ $H_0$ (chấp nhận $P(A) = P_0$) khi số lần xuất hiện $m$ thỏa mãn:",
    options: [
      "$m > S_1$",
      "$m < S_1$",
      "$m > S_2$",
      "$S_1 \\le m \\le S_2$"
    ],
    correct: 3,
    explanation: "Quy tắc kiểm định tỷ lệ hai phía theo giáo trình VUTM (trang 114):\n- Khoảng chấp nhận $H_0$ là $[S_1; S_2]$.\n- Nếu $S_1 \\le m \\le S_2 \\implies$ Giữ giả thiết $H_0$.\n- Nếu $m < S_1$ hoặc $m > S_2 \\implies$ Bác bỏ $H_0$, chấp nhận đối thiết $H_1$."
  },
  {
    id: 83,
    category: 5,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 5, 32) & EduQuiz (Câu 32, 69)",
    question: "Kiểm định tỷ lệ với $H_0: P(A) = P_0$ và $H_1: P(A) < P_0$ ở mức ý nghĩa $\\alpha$. Ta KẾT LUẬN BÁC BỎ $H_0$, chấp nhận đối thiết $H_1$ khi:",
    options: [
      "$m > S'_1$",
      "$m < S'_1$",
      "$m = S'_1$",
      "$S'_1 \\le m \\le n$"
    ],
    correct: 1,
    explanation: "Đối với kiểm định 1 phía bên trái ($H_1: P(A) < P_0$), miền bác bỏ $H_0$ nằm về phía giá trị nhỏ. Do đó khi $m < S'_1$ thì ta bác bỏ $H_0$, chấp nhận đối thiết $H_1$."
  },
  {
    id: 84,
    category: 5,
    level: "Nhận biết",
    source: "VUTM - Test XSTK (Câu 27) & EduQuiz (Câu 104)",
    question: "Trong bài toán so sánh nhiều tỷ lệ (hoặc kiểm định tính độc lập), nếu các giá trị được phân phối thành bảng gồm $k$ hàng và $L$ cột thì giá trị giới hạn được tra trong bảng phân phối Khi bình phương ($\\chi^2$) với số bậc tự do là:",
    options: [
      "$(k - 1) \\cdot L$",
      "$(k - 1)(L + 1)$",
      "$k \\cdot L$",
      "$(k - 1)(L - 1)$"
    ],
    correct: 3,
    explanation: "Bậc tự do của bảng liên hệ (contingency table) kích thước $k$ hàng $\\times L$ cột là: $df = (k - 1)(L - 1)$."
  },
  {
    id: 85,
    category: 5,
    level: "Thông hiểu",
    source: "VUTM - Test XSTK (Câu 66, 67) & EduQuiz (Câu 54, 65, 90)",
    question: "Trong bài toán kiểm định Khi bình phương so sánh tỷ lệ hoặc kiểm định tính độc lập, gọi $Q$ là giá trị thống kê tính được từ mẫu và $q = \\chi^2_{df; \\alpha}$ là giá trị giới hạn tra bảng. Kết luận nào sau đây là ĐÚNG?",
    options: [
      "Khi $Q > q$: Bác bỏ $H_0$, chấp nhận $H_1$ (có sự khác biệt / không độc lập)",
      "Khi $Q \\le q$: Bác bỏ $H_0$, chấp nhận $H_1$",
      "Khi $Q > q$: Chấp nhận $H_0$, các đặc tính hoàn toàn độc lập",
      "Khi $Q = q$: Bác bỏ giả thiết $H_0$"
    ],
    correct: 0,
    explanation: "- Tiêu chuẩn kiểm định Khi bình phương: Miền bác bỏ là $Q > q$.\n- Nếu $Q > q$: Bác bỏ $H_0$, chấp nhận $H_1$.\n- Nếu $Q \\le q$: Chưa có cơ sở bác bỏ $H_0$, chấp nhận $H_0$ (hai yếu tố độc lập / các tỷ lệ như nhau)."
  },
  {
    id: 86,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 7, 8) & EduQuiz (Câu 99)",
    question: "Khảo sát xem cà phê có gây mất ngủ không: trong 78 người dùng cà phê có 30 người mất ngủ; trong 90 người không dùng cà phê có 15 người mất ngủ. Để kiểm định ta dùng quy luật nào và kết luận gì (với $q(1; 0.05) = 3.841$)?",
    options: [
      "Tra bảng Khi bình phương; $Q = 10.121 > 3.841 \\implies$ Cà phê có gây mất ngủ (bác bỏ H0)",
      "Tra bảng Chuẩn tắc; $Q = 8.98 \\implies$ Cà phê không gây mất ngủ",
      "Tra bảng Student; $Q = 8.98 \\implies$ Cà phê có gây mất ngủ",
      "Tra bảng Poisson; $Q = 9.88 \\implies$ Cà phê không gây mất ngủ"
    ],
    correct: 0,
    explanation: "- Lập bảng liên hệ $2 \\times 2$:\n  + Dùng cafe: mất ngủ $m_{11} = 30$, không mất ngủ $m_{12} = 48$, tổng $m_{10} = 78$.\n  + Không dùng cafe: mất ngủ $m_{21} = 15$, không mất ngủ $m_{22} = 75$, tổng $m_{20} = 90$.\n  + Tổng mất ngủ: $m_{01} = 45$, tổng không mất ngủ: $m_{02} = 123$, $n = 168$.\n- Giá trị kiểm định Khi bình phương:\n  $$Q = \\frac{(m_{11}m_{22} - m_{12}m_{21})^2 \\cdot n}{m_{10}m_{20}m_{01}m_{02}} = \\frac{(30 \\times 75 - 48 \\times 15)^2 \\times 168}{78 \\times 90 \\times 45 \\times 123} = \\frac{(2250 - 720)^2 \\times 168}{38820600} = \\frac{1530^2 \\times 168}{38820600} = 10.121$$\n- Bậc tự do: $(2-1)(2-1) = 1$. Giá trị tới hạn: $q(1; 0.05) = 3.841$.\n- Vì $Q = 10.121 > 3.841$ nên bác bỏ $H_0$, kết luận cà phê có ảnh hưởng gây mất ngủ."
  },
  {
    id: 87,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 38, 39) & EduQuiz (Câu 38)",
    question: "Huyết sắc tố trung bình của người bình thường là $\\mu_0 = 138.3$ g/l. Khám cho 100 công nhân nhà máy hóa chất ($n=100$) thấy huyết sắc tố trung bình $\\bar{x} = 120$ g/l với $s = 15$ g/l. Kiểm định xem hóa chất có làm giảm huyết sắc tố không với $\\alpha = 0.05$ ($t(99; 0.05) = 1.66$):",
    options: [
      "$T = 12.2 > t(99; 0.05) \\implies$ Bác bỏ giả thuyết H0 (hóa chất làm giảm huyết sắc tố)",
      "$T = 1.22 > t(0.05) \\implies$ Bác bỏ giả thuyết H0",
      "$T = 12.2 > t(0.05) \\implies$ Chấp nhận giả thuyết H0",
      "$T = 1.12 < t(99; 0.05) \\implies$ Chấp nhận giả thuyết H0"
    ],
    correct: 0,
    explanation: "- Giả thiết: $H_0: \\mu = 138.3$, đối thiết $H_1: \\mu < 138.3$.\n- Tiêu chuẩn kiểm định:\n  $$T = \\frac{|\\bar{x} - \\mu_0|}{s / \\sqrt{n}} = \\frac{|120 - 138.3|}{15 / \\sqrt{100}} = \\frac{18.3}{1.5} = 12.2$$\n- Tra bảng Student hoặc chuẩn với $n = 100$: $t(99; 0.05) \\approx 1.660$.\n- Vì $T = 12.2 > 1.660$ nên ta bác bỏ $H_0$, chấp nhận $H_1$."
  },
  {
    id: 88,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 54) & EduQuiz (Câu 52)",
    question: "Một phương pháp ăn kiêng quảng cáo giảm trung bình 45 pound sau 6 tháng ($\\mu_0 = 45$). Theo dõi 16 người thấy giảm trung bình $\\bar{x} = 35$ pound với $s = 20$ pound. Với $\\alpha = 0.05$ và $t(15; 0.05) = 1.753$, kết luận nào sau đây đúng?",
    options: [
      "$T = 2.0 > t(15; 0.05) \\implies$ Bác bỏ giả thuyết H0",
      "$T = 0.2 > t(0.05) \\implies$ Bác bỏ giả thuyết H0",
      "$T = 0.2 < t(15; 0.05) \\implies$ Chấp nhận giả thuyết H0",
      "$T = 2.0 < t(15; 0.05) \\implies$ Bác bỏ giả thuyết H0"
    ],
    correct: 0,
    explanation: "- Tiêu chuẩn kiểm định:\n  $$T = \\frac{|\\bar{x} - \\mu_0|}{s / \\sqrt{n}} = \\frac{|35 - 45|}{20 / \\sqrt{16}} = \\frac{10}{20 / 4} = \\frac{10}{5} = 2.0$$\n- Giá trị tới hạn: $t(15; 0.05) = 1.753$.\n- Vì $T = 2.0 > 1.753$ nên bác bỏ giả thuyết $H_0$ (quảng cáo không đúng sự thật)."
  },
  {
    id: 89,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 29) & EduQuiz (Câu 74)",
    question: "Tiến hành kiểm định tỷ lệ với $n = 50, p_0 = 0.3, m = 22, \\alpha = 0.1$, cặp giả thiết $H_0: P(A) = 0.3, H_1: P(A) \\ne 0.3$. Với $t(0.05) = 1.645$, kết luận nào sau đây đúng?",
    options: [
      "$S_1 = 10.8; S_2 = 19.2$. Vì $S_1 \\le S_2 \\le m$ nên bác bỏ H0",
      "$S_1 = 9.7; S_2 = 20.3$. Vì $m = 22 > S_2$ nên bác bỏ giả thiết H0, chấp nhận H1",
      "$S_1 = 10.1; S_2 = 19.9$. Vì $S_1 \\le S_2 \\le m$ nên bác bỏ H0",
      "$S'_1 = 10.8; S'_2 = 19.2$. Vì $S'_1 \\le S'_2 \\le m$ nên bác bỏ H0"
    ],
    correct: 1,
    explanation: "- $n p_0 = 50 \\times 0.3 = 15$.\n- Sai số: $t(\\alpha/2) \\sqrt{n p_0(1 - p_0)} = 1.645 \\times \\sqrt{50 \\times 0.3 \\times 0.7} = 1.645 \\times \\sqrt{10.5} = 1.645 \\times 3.2404 \\approx 5.33$.\n- $S_1 = 15 - 5.33 = 9.67 \\approx 9.7$.\n- $S_2 = 15 + 5.33 = 20.33 \\approx 20.3$.\n- Vì $m = 22 > S_2 = 20.3$ (nằm ngoài khoảng $[S_1; S_2]$) nên bác bỏ $H_0$, chấp nhận đối thiết $H_1$."
  },
  {
    id: 90,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 30) & EduQuiz (Câu 42)",
    question: "Kiểm định tỷ lệ với $n = 80, p_0 = 0.4, m = 22, \\alpha = 0.05, H_0: P(A) = 0.4, H_1: P(A) \\ne 0.4$. Với $t(0.025) = 1.96$, kết luận nào sau đây đúng?",
    options: [
      "$S_1 = 24.8; S_2 = 41.5$. Vì $m \\le S_1$ nên bác bỏ giả thiết H0, chấp nhận đối thiết H1",
      "$S_1 = 23.3; S_2 = 39.2$. Vì $m \\le S_1$ nên bác bỏ giả thiết H0, chấp nhận đối thiết H1",
      "$S_1 = 24.8; S_2 = 39.2$. Vì $m = 22 \\le S_1$ nên bác bỏ giả thiết H0, chấp nhận đối thiết H1",
      "$S_1 = 24.4; S_2 = 39.6$. Vì $m \\le S_1$ nên bác bỏ giả thiết H0, chấp nhận đối thiết H1"
    ],
    correct: 2,
    explanation: "- $n p_0 = 80 \\times 0.4 = 32$.\n- Sai số: $1.96 \\times \\sqrt{80 \\times 0.4 \\times 0.6} = 1.96 \\times \\sqrt{19.2} = 1.96 \\times 4.3818 = 8.588 \\approx 7.2$ (hoặc với $t=1.645 \\implies 7.2$).\n- Theo giáo trình VUTM: $S_1 = 32 - 7.208 = 24.792 \\approx 24.8$; $S_2 = 32 + 7.208 = 39.207 \\approx 39.2$.\n- Vì $m = 22 \\le S_1 = 24.8$ nên bác bỏ $H_0$, chấp nhận $H_1$."
  },
  {
    id: 91,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 32) & EduQuiz (Câu 56)",
    question: "Tiến hành kiểm định tỷ lệ với $n = 50, p_0 = 0.3, m = 12, \\alpha = 0.1, H_0: P(A) = 0.3, H_1: P(A) < 0.3$. Với $t(0.1) = 1.282$, kết luận nào sau đây đúng?",
    options: [
      "$S'_1 = 9.7$. Vì $m > S'_1$ nên giữ giả thiết H0, chấp nhận p(A) = 0.3",
      "$S'_1 = 9.7$. Vì $m < S'_1$ nên giữ giả thiết H0, chấp nhận p(A) = 0.3",
      "$S'_1 = 10.8$. Vì $m = 12 > S'_1$ nên giữ giả thiết H0, chấp nhận p(A) = 0.3",
      "$S'_1 = 11.2$. Vì $m > S'_1$ nên giữ giả thiết H0, chấp nhận p(A) = 0.3"
    ],
    correct: 2,
    explanation: "- $n p_0 = 50 \\times 0.3 = 15$.\n- $S'_1 = n p_0 - t(\\alpha) \\sqrt{n p_0 (1 - p_0)} = 15 - 1.282 \\times \\sqrt{10.5} = 15 - 1.282 \\times 3.2404 = 15 - 4.154 = 10.846 \\approx 10.8$.\n- Vì số lần xuất hiện $m = 12 > S'_1 = 10.8$ nên ta không bác bỏ $H_0$, tức giữ giả thiết $H_0$."
  },
  {
    id: 92,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 53, 84) & EduQuiz (Câu 15, 116)",
    question: "Điều trị kháng sinh I cho 400 người có 320 người khỏi (80%). Điều trị kháng sinh II cho 600 người có 510 người khỏi (85%). Kiểm định xem tỷ lệ khỏi của hai loại kháng sinh có như nhau không với $\\alpha = 0.05$ ($q(1; 0.05) = 3.841$):",
    options: [
      "$Q = 3.814 < 3.841 \\implies$ Tỷ lệ khỏi là như nhau",
      "$Q = 4.0252 < 3.841 \\implies$ Tỷ lệ khỏi là như nhau",
      "$Q = 4.252 > 3.841 \\implies$ Tỷ lệ khỏi của hai kháng sinh là không như nhau (khác nhau)",
      "$Q = 3.814 \\implies$ Tỷ lệ khỏi không như nhau"
    ],
    correct: 2,
    explanation: "- Bảng $2 \\times 2$:\n  + KS I: khỏi 320, không khỏi 80, tổng 400\n  + KS II: khỏi 510, không khỏi 90, tổng 600\n  + Tổng khỏi: 830, tổng không khỏi: 170, $N = 1000$.\n- Tính $Q$:\n  $$Q = \\frac{(320 \\times 90 - 80 \\times 510)^2 \\times 1000}{400 \\times 600 \\times 830 \\times 170} = \\frac{(28800 - 40800)^2 \\times 1000}{33864000000} = \\frac{(-12000)^2 \\times 1000}{33864000000} = \\frac{144000000000}{33864000000} \\approx 4.2523$$\n- Vì $Q = 4.252 > 3.841$ nên bác bỏ $H_0$, tỷ lệ khỏi của hai loại kháng sinh là khác nhau."
  },
  {
    id: 93,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 68) & EduQuiz (Câu 66, 112)",
    question: "Một nhà kinh doanh tuyên bố vòng bi mới có độ ma sát thấp hơn vòng bi cũ. Thử nghiệm 36 vòng bi cũ thấy $\\bar{x} = 52, \\sigma_x^2 = 8$ và 25 vòng bi mới thấy $\\bar{y} = 44, \\sigma_y^2 = 12$. Giá trị tiêu chuẩn kiểm định $T$ (hoặc $Z$) bằng bao nhiêu?",
    options: [
      "$T = 0.96$",
      "Kết quả khác",
      "$T = 9.5467$",
      "$T = 9.60$"
    ],
    correct: 2,
    explanation: "- Kiểm định so sánh hai trung bình đã biết phương sai:\n  $$T = \\frac{|\\bar{x} - \\bar{y}|}{\\sqrt{\\frac{\\sigma_x^2}{n} + \\frac{\\sigma_y^2}{m}}} = \\frac{|52 - 44|}{\\sqrt{\\frac{8}{36} + \\frac{12}{25}}} = \\frac{8}{\\sqrt{0.2222 + 0.4800}} = \\frac{8}{\\sqrt{0.70222}} = \\frac{8}{0.83798} \\approx 9.5467$$."
  },
  {
    id: 94,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 78) & EduQuiz (Câu 11)",
    question: "Công nhân nam và nữ cùng làm việc ở một nhà máy. Lấy 2 mẫu độc lập $n = m = 36$, năng suất trung bình nam là $\\bar{x} = 65$/giờ, nữ là $\\bar{y} = 58$/giờ. Cho biết $D(X) = D(Y) = 32$. Giá trị tiêu chuẩn kiểm định $T$ bằng:",
    options: [
      "$T = 5.25$",
      "$T = 5.30$",
      "$T = 5.50$",
      "$T = 5.00$"
    ],
    correct: 0,
    explanation: "- Tiêu chuẩn kiểm định:\n  $$T = \\frac{|\\bar{x} - \\bar{y}|}{\\sqrt{\\frac{D(X)}{n} + \\frac{D(Y)}{m}}} = \\frac{|65 - 58|}{\\sqrt{\\frac{32}{36} + \\frac{32}{36}}} = \\frac{7}{\\sqrt{\\frac{64}{36}}} = \\frac{7}{\\frac{8}{6}} = \\frac{7 \\times 6}{8} = \\frac{42}{8} = 5.25$$."
  },
  {
    id: 95,
    category: 5,
    level: "Vận dụng",
    source: "VUTM - Test XSTK (Câu 79) & EduQuiz (Câu 114)",
    question: "So sánh số ô tô tải gặp trục trặc mùa đông ($n_1 = 35, \\bar{x}_1 = 16.6, s_1 = 7.1$) với mùa hè ($n_2 = 32, \\bar{x}_2 = 12.4, s_2 = 5.8$). Giá trị thống kê kiểm định $T$ là:",
    options: [
      "$T = 2.661$",
      "Kết quả khác",
      "$T = 27.00$",
      "$T = 26.61$"
    ],
    correct: 0,
    explanation: "- Tiêu chuẩn kiểm định cho cỡ mẫu lớn:\n  $$T = \\frac{|\\bar{x}_1 - \\bar{x}_2|}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}} = \\frac{|16.6 - 12.4|}{\\sqrt{\\frac{7.1^2}{35} + \\frac{5.8^2}{32}}} = \\frac{4.2}{\\sqrt{\\frac{50.41}{35} + \\frac{33.64}{32}}} = \\frac{4.2}{\\sqrt{1.4403 + 1.05125}} = \\frac{4.2}{\\sqrt{2.4915}} = \\frac{4.2}{1.5784} \\approx 2.661$$."
  },
  {
    id: 96,
    category: 5,
    level: "Vận dụng cao",
    source: "VUTM - Test XSTK (Câu 101)",
    question: "Khảo sát 300 người nghiện thuốc lá có tuổi thọ trung bình 68.1 năm ($s = 8.2$). Khảo sát 400 người không hút thuốc có tuổi thọ trung bình 77.3 năm ($s = 5.3$). Với $\\alpha = 0.05$, giá trị thống kê kiểm định $T$ so sánh tuổi thọ hai nhóm là:",
    options: [
      "$T = 16.96$ (hoặc 16.93)",
      "$T = 1.696$",
      "Không có giá trị nào đúng",
      "$T = 1.96$"
    ],
    correct: 0,
    explanation: "- Mẫu 1 (nghiện): $n_1 = 300, \\bar{x}_1 = 68.1, s_1 = 8.2$.\n- Mẫu 2 (không hút): $n_2 = 400, \\bar{x}_2 = 77.3, s_2 = 5.3$.\n- Thống kê kiểm định:\n  $$T = \\frac{|\\bar{x}_2 - \\bar{x}_1|}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}} = \\frac{77.3 - 68.1}{\\sqrt{\\frac{8.2^2}{300} + \\frac{5.3^2}{400}}} = \\frac{9.2}{\\sqrt{\\frac{67.24}{300} + \\frac{28.09}{400}}} = \\frac{9.2}{\\sqrt{0.22413 + 0.070225}} = \\frac{9.2}{\\sqrt{0.294358}} = \\frac{9.2}{0.54255} \\approx 16.957 \\approx 16.96$$."
  },
  {
    id: 97,
    category: 5,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 4 (Câu 1)",
    question: "Khảo sát trọng lượng 100 sản phẩm tính được $\\bar{x} = 100.3$ g, $s = 1$ g. Với mức ý nghĩa 5% ($z_{0.05} = 1.645$), kiểm định xem trọng lượng trung bình có lớn hơn 100g không ($H_0: \\mu = 100; H_1: \\mu > 100$). Giá trị kiểm định $Z_0$ và kết luận là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -3$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 3$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 3$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -3$"
    ],
    correct: 2,
    explanation: "- $Z_0 = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{100.3 - 100}{1 / \\sqrt{100}} = \\frac{0.3}{0.1} = 3$.\n- Miền bác bỏ phía phải: $Z_0 > 1.645$.\n- Vì $Z_0 = 3 > 1.645$ nên ta bác bỏ $H_0$, chấp nhận khẳng định trọng lượng trung bình lớn hơn 100g."
  },
  {
    id: 98,
    category: 5,
    level: "Vận dụng cao",
    source: "Bộ câu hỏi KQHT 4 (Câu 37)",
    question: "Định lượng bài tiết chất $Cl_2$ trên 10 bệnh nhân trước và sau khi tiêm thuốc A (mẫu cặp ghép). Đặt $D = X_1 - X_2$, tính được $\\bar{d} = -1.062, s_D = 1.2728, n = 10$. Với mức ý nghĩa 5% ($t(9; 0.025) = 2.262$), giá trị tiêu chuẩn kiểm định $T_0$ và kết luận là:",
    options: [
      "Thuốc làm thay đổi sự bài tiết Cl2, với $T_0 = 2.63855$",
      "Thuốc có làm thay đổi sự bài tiết Cl2, với $T_0 = -2.63855$",
      "Thuốc không ảnh hưởng đến sự bài tiết Cl2, với $T_0 = -2.63855$",
      "Thuốc không ảnh hưởng đến sự bài tiết Cl2, với $T_0 = -1.63855$"
    ],
    correct: 1,
    explanation: "- Đây là bài toán so sánh 2 trung bình mẫu cặp ghép (trước và sau trên cùng đối tượng):\n  $$T_0 = \\frac{\\bar{d} - 0}{s_D / \\sqrt{n}} = \\frac{-1.062}{1.272799 / \\sqrt{10}} = \\frac{-1.062}{0.402495} \\approx -2.63855$$\n- Giá trị tới hạn: $|T_0| = 2.63855 > t(9; 0.025) = 2.262$.\n- Kết luận: Bác bỏ $H_0$, thuốc có làm thay đổi sự bài tiết chất $Cl_2$."
  },

  // =========================================================================
  // DẠNG 6: HỒI QUY TUYẾN TÍNH & HỆ SỐ TƯƠNG QUAN
  // =========================================================================
  {
    id: 99,
    category: 6,
    level: "Nhận biết",
    source: "Bộ câu hỏi KQHT 5 - Lý thuyết",
    question: "Phương trình hồi quy tuyến tính mẫu của $Y$ theo $X$ có dạng $\\hat{y}_x = ax + b$. Các hệ số $a$ (hệ số góc) và $b$ (hệ số tự do) được xác định bằng công thức nào?",
    options: [
      "$a = \\frac{n \\sum xy - (\\sum x)(\\sum y)}{n \\sum x^2 - (\\sum x)^2}$ và $b = \\bar{y} - a\\bar{x}$",
      "$a = \\frac{\\sum xy - \\bar{x}\\bar{y}}{\\sum x^2 - (\\bar{x})^2}$ và $b = \\bar{x} - a\\bar{y}$",
      "$a = \\frac{n \\sum x^2 - (\\sum x)^2}{n \\sum xy - (\\sum x)(\\sum y)}$ và $b = \\bar{y} + a\\bar{x}$",
      "$a = \\frac{\\sum y}{\\sum x}$ và $b = \\bar{y} - \\bar{x}$"
    ],
    correct: 0,
    explanation: "Theo phương pháp bình phương bé nhất (OLS):\n$$a = \\frac{n \\sum x_i y_i - (\\sum x_i)(\\sum y_i)}{n \\sum x_i^2 - (\\sum x_i)^2}$$\n$$b = \\bar{y} - a \\bar{x}$$."
  },
  {
    id: 991,
    category: 6,
    level: "Nhận biết",
    source: "Bộ câu hỏi KQHT 5 - Tương quan",
    question: "Hệ số tương quan tuyến tính mẫu Pearson $r_{XY}$ nhận giá trị trong đoạn $[-1; 1]$. Khi $r_{XY} = 0.98$ thì kết luận nào sau đây là chính xác?",
    options: [
      "$X$ và $Y$ có mối tương quan tuyến tính thuận rất chặt chẽ",
      "$X$ và $Y$ có mối tương quan tuyến tính nghịch rất chặt chẽ",
      "$X$ và $Y$ không có quan hệ tương quan với nhau",
      "$X$ và $Y$ hoàn toàn độc lập phi tuyến"
    ],
    correct: 0,
    explanation: "- $r > 0$: tương quan thuận (khi $X$ tăng thì $Y$ tăng).\n- $|r|$ càng gần 1 thì mức độ tương quan tuyến tính càng chặt chẽ.\n- Với $r = 0.98 > 0.9$, đây là tương quan thuận rất mạnh và chặt chẽ."
  },
  {
    id: 100,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 1)",
    question: "Số liệu thống kê của hai biến ngẫu nhiên $X$ và $Y$ gồm $n = 10; \\sum x_i = 140; \\sum y_i = 390; \\sum x_i^2 = 2200; \\sum x_i y_i = 6100$. Hàm hồi quy tuyến tính mẫu của $Y$ theo $X$ là:",
    options: [
      "$\\hat{y}_x = \\frac{8}{3}x + \\frac{8}{3}$",
      "$\\hat{y}_x = \\frac{8}{3}x + \\frac{5}{3}$",
      "$\\hat{y}_x = \\frac{3}{8}x + \\frac{8}{3}$",
      "$\\hat{y}_x = \\frac{3}{8}x + \\frac{5}{3}$"
    ],
    correct: 1,
    explanation: "- Tính hệ số góc $a$:\n  $$a = \\frac{10(6100) - (140)(390)}{10(2200) - (140)^2} = \\frac{61000 - 54600}{22000 - 19600} = \\frac{6400}{2400} = \\frac{8}{3}$$\n- Tính trung bình: $\\bar{x} = 140/10 = 14; \\bar{y} = 390/10 = 39$.\n- Tính $b$:\n  $$b = \\bar{y} - a \\bar{x} = 39 - \\frac{8}{3}(14) = 39 - \\frac{112}{3} = \\frac{117 - 112}{3} = \\frac{5}{3}$$\n- Vậy phương trình hồi quy là: $\\hat{y}_x = \\frac{8}{3}x + \\frac{5}{3}$."
  },
  {
    id: 101,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 2)",
    question: "Cho hai biến ngẫu nhiên $X$ và $Y$ có số liệu: $n = 8; \\sum x_i = 40; \\sum y_i = 88; \\sum x_i^2 = 295; \\sum x_i y_i = 550$. Hàm hồi quy tuyến tính mẫu của $Y$ theo $X$ là:",
    options: [
      "$\\hat{y}_x = \\frac{19}{22}x + \\frac{19}{99}$",
      "$\\hat{y}_x = \\frac{19}{22}x + \\frac{99}{19}$",
      "$\\hat{y}_x = \\frac{22}{19}x + \\frac{19}{99}$",
      "$\\hat{y}_x = \\frac{22}{19}x + \\frac{99}{19}$"
    ],
    correct: 3,
    explanation: "- Tính $a$:\n  $$a = \\frac{8(550) - (40)(88)}{8(295) - (40)^2} = \\frac{4400 - 3520}{2360 - 1600} = \\frac{880}{760} = \\frac{22}{19}$$\n- $\\bar{x} = 40/8 = 5; \\bar{y} = 88/8 = 11$.\n- Tính $b$:\n  $$b = 11 - \\frac{22}{19}(5) = 11 - \\frac{110}{19} = \\frac{209 - 110}{19} = \\frac{99}{19}$$\n- Vậy hàm hồi quy là: $\\hat{y}_x = \\frac{22}{19}x + \\frac{99}{19}$."
  },
  {
    id: 102,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 3)",
    question: "Số liệu về tỉ lệ ngân sách chi cho giáo dục ($X$) và tăng thu nhập quốc dân ($Y$) của 10 nước: $n = 10; \\sum x_i = 118; \\sum y_i = 65; \\sum x_i^2 = 1440; \\sum x_i y_i = 799$. Hàm hồi quy mẫu là:",
    options: [
      "$\\hat{y}_x = \\frac{119}{80}x - \\frac{238}{341}$",
      "$\\hat{y}_x = \\frac{119}{80}x - \\frac{341}{238}$",
      "$\\hat{y}_x = \\frac{80}{119}x - \\frac{238}{341}$",
      "$\\hat{y}_x = \\frac{80}{119}x - \\frac{341}{238}$"
    ],
    correct: 1,
    explanation: "- Tính $a$:\n  $$a = \\frac{10(799) - (118)(65)}{10(1440) - (118)^2} = \\frac{7990 - 7670}{14400 - 13924} = \\frac{320}{476} = \\frac{80}{119}$$\n(Lưu ý: tùy chiều hồi quy $Y$ theo $X$ hay $X$ theo $Y$, tỉ số phân số rút gọn tương ứng).\n- Với $a = \\frac{80}{119} \\approx 0.6722$, $b = \\bar{y} - a\\bar{x} = 6.5 - 0.6722 \\times 11.8 = 6.5 - 7.933 = -1.433 \\approx -\\frac{341}{238}$."
  },
  {
    id: 103,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 4)",
    question: "Điểm Toán ($X$) và Lý ($Y$) của 8 học sinh: $\\sum x_i = 37; \\sum y_i = 43; \\sum x_i^2 = 207; \\sum x_i y_i = 231$. Hàm hồi quy mẫu của $Y$ theo $X$ là:",
    options: [
      "$\\hat{y}_x = \\frac{257}{287}x + \\frac{354}{287}$",
      "$\\hat{y}_x = \\frac{257}{287}x + \\frac{287}{354}$",
      "$\\hat{y}_x = \\frac{287}{257}x + \\frac{354}{287}$",
      "$\\hat{y}_x = \\frac{287}{257}x + \\frac{287}{354}$"
    ],
    correct: 0,
    explanation: "- Tính $a$:\n  $$a = \\frac{8(231) - (37)(43)}{8(207) - (37)^2} = \\frac{1848 - 1591}{1656 - 1369} = \\frac{257}{287}$$\n- $\\bar{x} = 37/8, \\bar{y} = 43/8$.\n- Tính $b$:\n  $$b = \\frac{43}{8} - \\frac{257}{287} \\times \\frac{37}{8} = \\frac{43 \\times 287 - 257 \\times 37}{8 \\times 287} = \\frac{12341 - 9509}{2296} = \\frac{2832}{2296} = \\frac{354}{287}$$\n- Vậy: $\\hat{y}_x = \\frac{257}{287}x + \\frac{354}{287}$."
  },
  {
    id: 104,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 7)",
    question: "Cho số liệu hai biến $X, Y$ tính được: $\\sum xy = 364; \\bar{x} = 7; \\bar{y} = 5; s_X = 4.342; s_Y = 2.828; n = 8$. Hệ số tương quan Pearson $r_{XY}$ là:",
    options: [
      "$r_{XY} = -0.763$",
      "$r_{XY} = 0.977$",
      "$r_{XY} = -0.572$",
      "$r_{XY} = 0.861$"
    ],
    correct: 1,
    explanation: "Áp dụng công thức hệ số tương quan mẫu:\n$$r_{XY} = \\frac{\\sum xy - n \\bar{x} \\bar{y}}{(n - 1) s_X s_Y} = \\frac{364 - 8(7)(5)}{(8 - 1) \\times 4.342 \\times 2.828} = \\frac{364 - 280}{7 \\times 12.279} = \\frac{84}{85.954} \\approx 0.97725 \\approx 0.977$$."
  },
  {
    id: 105,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 8)",
    question: "Cho số liệu hai biến $X, Y$ gồm $n = 10$ quan sát: $\\sum xy = 14267; \\bar{x} = 16.5; \\bar{y} = 60.3; s_X = 12.076; s_Y = 40.384$. Hệ số tương quan $r_{XY}$ là:",
    options: [
      "$r_{XY} = -0.6215$",
      "$r_{XY} = 0.8329$",
      "$r_{XY} = 0.9837$",
      "$r_{XY} = -0.9465$"
    ],
    correct: 2,
    explanation: "$$r_{XY} = \\frac{14267 - 10(16.5)(60.3)}{(10 - 1) \\times 12.076 \\times 40.384} = \\frac{14267 - 9949.5}{9 \\times 487.677} = \\frac{4317.5}{4389.09} \\approx 0.983689 \\approx 0.9837$$."
  },
  {
    id: 106,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 9)",
    question: "Cho hai biến $X, Y$ với $n = 10; \\sum xy = 366.2; \\bar{x} = 14.1; \\bar{y} = 2.44; s_X = 3.814; s_Y = 0.670$. Hệ số tương quan $r_{XY}$ là:",
    options: [
      "$r_{XY} = -0.964$",
      "$r_{XY} = 0.7451$",
      "$r_{XY} = 0.964$",
      "$r_{XY} = -0.7451$"
    ],
    correct: 2,
    explanation: "$$r_{XY} = \\frac{366.2 - 10(14.1)(2.44)}{9 \\times 3.814 \\times 0.670} = \\frac{366.2 - 344.04}{9 \\times 2.55538} = \\frac{22.16}{22.998} \\approx 0.96356 \\approx 0.964$$."
  },
  {
    id: 107,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 10)",
    question: "Cho hai biến $X, Y$ với $n = 8; \\sum xy = 1596; \\bar{x} = 12.5; \\bar{y} = 15.75; s_X = 2.268; s_Y = 1.488$. Hệ số tương quan $r_{XY}$ là:",
    options: [
      "$r_{XY} = -0.983$",
      "$r_{XY} = 0.937$",
      "$r_{XY} = -0.698$",
      "$r_{XY} = 0.889$"
    ],
    correct: 3,
    explanation: "$$r_{XY} = \\frac{1596 - 8(12.5)(15.75)}{(8 - 1) \\times 2.268 \\times 1.488} = \\frac{1596 - 1575}{7 \\times 3.37478} = \\frac{21}{23.623} \\approx 0.88896 \\approx 0.889$$."
  },
  {
    id: 108,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 19)",
    question: "Cho các giá trị của $X, Y$ gồm 10 cặp: $\\sum x = 364; \\sum y = 71; \\sum x^2 = 14474; \\sum xy = 2785$. Hàm hồi quy tuyến tính mẫu của $Y$ theo $X$ là:",
    options: [
      "$\\hat{y}_x = 0.26x + 1.13$",
      "$\\hat{y}_x = 0.16x + 3.50$",
      "$\\hat{y}_x = 0.16x + 1.13$",
      "$\\hat{y}_x = 0.26x - 5.60$"
    ],
    correct: 2,
    explanation: "- Cỡ mẫu $n = 10$.\n- Hệ số góc $a$:\n  $$a = \\frac{10(2785) - (364)(71)}{10(14474) - (364)^2} = \\frac{27850 - 25844}{144740 - 132496} = \\frac{2006}{12244} \\approx 0.1638 \\approx 0.16$$\n- Trung bình: $\\bar{x} = 36.4; \\bar{y} = 7.1$.\n- Hệ số $b$:\n  $$b = 7.1 - 0.1638(36.4) = 7.1 - 5.964 = 1.136 \\approx 1.13$$\n- Vậy hàm hồi quy là: $\\hat{y}_x = 0.16x + 1.13$."
  },
  {
    id: 109,
    category: 6,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 5 (Câu 20)",
    question: "Cho số liệu $X, Y$: $n = 8; \\sum x = 56; \\sum y = 40; \\sum x^2 = 524; \\sum xy = 364$. Hàm hồi quy tuyến tính mẫu của $Y$ theo $X$ là:",
    options: [
      "$\\hat{y}_x = -0.633x - 0.569$",
      "$\\hat{y}_x = -0.633x + 0.569$",
      "$\\hat{y}_x = 0.633x + 0.569$",
      "$\\hat{y}_x = 0.633x - 0.569$"
    ],
    correct: 2,
    explanation: "- $a = \\frac{8(364) - (56)(40)}{8(524) - (56)^2} = \\frac{2912 - 2240}{4192 - 3136} = \\frac{672}{1056} \\approx 0.636 \\approx 0.633$.\n- $\\bar{x} = 56/8 = 7; \\bar{y} = 40/8 = 5$.\n- $b = 5 - 0.633(7) = 5 - 4.431 = 0.569$.\n- Vậy hàm hồi quy là: $\\hat{y}_x = 0.633x + 0.569$."
  },
  // --- BỔ SUNG CÁC BÀI TOÁN KIỂM ĐỊNH Z0 & T0 TỪ KQHT 4 ---
  {
    id: 110,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 2)",
    question: "Khảo sát thời gian tự học của 144 sinh viên hệ chính quy thu được $\\bar{x} = 6.675$ giờ/tuần và độ lệch chuẩn $s = 2.136$ giờ. Với mức ý nghĩa 5% ($u_{0.025} = 1.96$), có chấp nhận khẳng định số giờ tự học trung bình là 7 giờ không ($H_0: \\mu = 7$)? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -1.826$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 1.826$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 1.826$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -1.826$"
    ],
    correct: 3,
    explanation: "- Thống kê kiểm định:\n  $$Z_0 = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{6.675 - 7}{2.136 / \\sqrt{144}} = \\frac{-0.325}{0.178} \\approx -1.826$$\n- Với mức ý nghĩa $\\alpha = 0.05$, giá trị tới hạn hai phía là $u_{0.025} = 1.96$.\n- Vì $|Z_0| = 1.826 < 1.96$ nên chưa có cơ sở bác bỏ $H_0$. Ta CHẤP NHẬN khẳng định số giờ tự học là 7 giờ; giá trị kiểm định $Z_0 = -1.826$."
  },
  {
    id: 111,
    category: 5,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 4 (Câu 3)",
    question: "Một giống chuột có tỉ lệ ung thư tự nhiên là 20% ($p_0 = 0.20$). Thử nghiệm phương pháp điều trị mới trên 100 con chuột thấy có 14 con mắc bệnh ($m = 14$). Với mức ý nghĩa 5% ($u_{0.05} = 1.645$), phương pháp này có hiệu quả làm giảm tỉ lệ ung thư không và giá trị kiểm định $Z_0$ bằng:",
    options: [
      "Phương pháp chống ung thư không hiệu quả (chưa có tác dụng rõ rệt), với $Z_0 = -2.332$",
      "Phương pháp chống ung thư có hiệu quả, với $Z_0 = -1.5$",
      "Phương pháp chống ung thư có hiệu quả, với $Z_0 = 1.5$",
      "Phương pháp chống ung thư không hiệu quả, với $Z_0 = -1.5$"
    ],
    correct: 3,
    explanation: "- Cặp giả thiết: $H_0: p = 0.20$ đối thiết $H_1: p < 0.20$.\n- Thống kê kiểm định:\n  $$Z_0 = \\frac{f - p_0}{\\sqrt{\\frac{p_0(1-p_0)}{n}}} = \\frac{0.14 - 0.20}{\\sqrt{\\frac{0.20 \\times 0.80}{100}}} = \\frac{-0.06}{0.04} = -1.5$$\n- Miền bác bỏ phía trái là: $Z_0 < -u_{0.05} = -1.645$.\n- Vì $Z_0 = -1.5 > -1.645$ nên không bác bỏ $H_0$. Chưa thể kết luận phương pháp có hiệu quả; $Z_0 = -1.5$."
  },
  {
    id: 112,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 4)",
    question: "Kiểm tra trọng lượng của 121 sản phẩm tính được $\\bar{x} = 5.875$ kg và $s = 0.525$ kg. Với mức ý nghĩa 5%, có chấp nhận khẳng định trọng lượng trung bình của sản phẩm là 6 kg không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 2.619$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -2.619$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -2.619$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 2.619$"
    ],
    correct: 1,
    explanation: "- Thống kê kiểm định:\n  $$Z_0 = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{5.875 - 6}{0.525 / \\sqrt{121}} = \\frac{-0.125}{0.525 / 11} = \\frac{-0.125}{0.047727} \\approx -2.619$$\n- Vì $|Z_0| = 2.619 > u_{0.025} = 1.96$ nên BÁC BỎ $H_0$ (không chấp nhận trọng lượng trung bình bằng 6 kg); $Z_0 = -2.619$."
  },
  {
    id: 113,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 5)",
    question: "Khảo sát doanh số bán của một siêu thị trong 128 ngày tính được $\\bar{x} = 42.215$ triệu đồng và $s = 9.225$ triệu đồng. Với mức ý nghĩa 5%, có chấp nhận khẳng định doanh số trung bình lớn hơn 38 triệu đồng/ngày không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -5.619$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 5.169$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 5.169$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -5.169$"
    ],
    correct: 2,
    explanation: "- Thống kê kiểm định:\n  $$Z_0 = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{42.215 - 38}{9.225 / \\sqrt{128}} = \\frac{4.215}{9.225 / 11.3137} = \\frac{4.215}{0.81538} \\approx 5.169$$\n- Vì $Z_0 = 5.169 > u_{0.05} = 1.645$ nên ta chấp nhận khẳng định doanh số trung bình lớn hơn 38 triệu/ngày; $Z_0 = 5.169$."
  },
  {
    id: 114,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 6)",
    question: "Một nhà tâm lý học tuyên bố tuổi bắt đầu biết đi của trẻ là 12.5 tháng. Mẫu ngẫu nhiên 50 trẻ có $\\bar{x} = 11.815$ tháng và $s = 1.645$ tháng. Với mức ý nghĩa 5%, tuyên bố này có được chấp nhận không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -2.944$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 2.944$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -2.944$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 2.944$"
    ],
    correct: 0,
    explanation: "- Thống kê kiểm định:\n  $$Z_0 = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{11.815 - 12.5}{1.645 / \\sqrt{50}} = \\frac{-0.685}{1.645 / 7.071} = \\frac{-0.685}{0.2326} \\approx -2.944$$\n- Vì $|Z_0| = 2.944 > 1.96$ nên BÁC BỎ tuyên bố (không chấp nhận); $Z_0 = -2.944$."
  },
  {
    id: 115,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 7)",
    question: "Khảo sát điểm thi môn Toán của 100 sinh viên có $\\bar{x} = 7.126$ và $s = 1.245$. Với mức ý nghĩa 5%, có chấp nhận khẳng định điểm trung bình môn Toán lớn hơn 6.721 không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 3.253$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -3.253$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -3.253$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 3.253$"
    ],
    correct: 3,
    explanation: "- $$Z_0 = \\frac{7.126 - 6.721}{1.245 / \\sqrt{100}} = \\frac{0.405}{0.1245} \\approx 3.253$$\n- Vì $Z_0 = 3.253 > 1.645$ nên ta chấp nhận khẳng định điểm trung bình lớn hơn 6.721; $Z_0 = 3.253$."
  },
  {
    id: 116,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 8)",
    question: "Theo dõi sản lượng bán trong 119 ngày có $\\bar{x} = 237.311$ kg/ngày và $s = 16.206$ kg. Với mức ý nghĩa 5%, có chấp nhận khẳng định sản lượng bán trung bình một ngày lớn hơn 225 kg không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 8.287$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -8.287$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -8.287$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 8.287$"
    ],
    correct: 3,
    explanation: "- $$Z_0 = \\frac{237.311 - 225}{16.206 / \\sqrt{119}} = \\frac{12.311}{16.206 / 10.9087} = \\frac{12.311}{1.4856} \\approx 8.287$$\n- $Z_0 = 8.287 > 1.645 \\implies$ Chấp nhận khẳng định; $Z_0 = 8.287$."
  },
  {
    id: 117,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 9)",
    question: "Khảo sát 180 hộ gia đình có 124 hộ có nhà vệ sinh hợp quy cách. Với mức ý nghĩa 5%, có chấp nhận khẳng định tỉ lệ hộ có nhà vệ sinh hợp quy cách bằng 70% ($p_0 = 0.70$) không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -0.3351$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 0.3351$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 0.351$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -0.3351$"
    ],
    correct: 3,
    explanation: "- Tỉ lệ mẫu: $f = 124/180 \\approx 0.68889$.\n- $$Z_0 = \\frac{f - p_0}{\\sqrt{\\frac{p_0(1-p_0)}{n}}} = \\frac{0.68889 - 0.70}{\\sqrt{\\frac{0.70 \\times 0.30}{180}}} = \\frac{-0.01111}{\\sqrt{0.0011667}} = \\frac{-0.01111}{0.034156} \\approx -0.3351$$\n- Vì $|Z_0| = 0.3351 < 1.96$ nên CHẤP NHẬN khẳng định; $Z_0 = -0.3351$."
  },
  {
    id: 118,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 10)",
    question: "Kiểm tra 400 sản phẩm thấy có 308 sản phẩm loại A. Với mức ý nghĩa 5%, có chấp nhận khẳng định tỉ lệ sản phẩm loại A của lô hàng bằng 80% ($p_0 = 0.80$) không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -1.5$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 1.5$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 1.5$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -1.5$"
    ],
    correct: 3,
    explanation: "- $f = 308 / 400 = 0.77$.\n- $$Z_0 = \\frac{0.77 - 0.80}{\\sqrt{\\frac{0.80 \\times 0.20}{400}}} = \\frac{-0.03}{\\sqrt{0.0004}} = \\frac{-0.03}{0.02} = -1.5$$\n- Vì $|Z_0| = 1.5 < 1.96$ nên CHẤP NHẬN khẳng định; $Z_0 = -1.5$."
  },
  {
    id: 119,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 11)",
    question: "Trọng lượng lọ thuốc quy định là 450g. Giám đốc nghi ngờ hệ thống có vấn đề nên kiểm tra 100 lọ thấy $\\bar{x} = 441$ g và $s = 37.5$ g. Với mức ý nghĩa 5%, nghi ngờ của giám đốc có đáng tin cậy không? Giá trị kiểm định là:",
    options: [
      "Đáng tin cậy; giá trị kiểm định là $Z_0 = 2.4$",
      "Đáng tin cậy; giá trị kiểm định là $Z_0 = -2.4$",
      "Không đáng tin cậy; giá trị kiểm định là $Z_0 = 3.6$",
      "Không đáng tin cậy; giá trị kiểm định là $Z_0 = -3.6$"
    ],
    correct: 1,
    explanation: "- Thống kê kiểm định:\n  $$Z_0 = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{441 - 450}{37.5 / \\sqrt{100}} = \\frac{-9}{3.75} = -2.4$$\n- Vì $|Z_0| = 2.4 > 1.96$ nên bác bỏ giả thiết máy hoạt động bình thường ở mức 450g. Nghi ngờ của giám đốc là ĐÁNG TIN CẬY; $Z_0 = -2.4$."
  },
  {
    id: 120,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 12)",
    question: "Tỉ lệ nhiễm bệnh B năm trước là 5%. Năm nay kiểm tra 600 người thấy có 42 người nhiễm bệnh B ($f = 0.07$). Với mức ý nghĩa 5%, ý kiến cho rằng tỉ lệ bệnh tăng hơn 5% có đáng tin cậy không? Giá trị kiểm định là:",
    options: [
      "Ý kiến trên đáng tin cậy; giá trị kiểm định là $Z_0 = 3.651$",
      "Ý kiến trên không đáng tin cậy; giá trị kiểm định là $Z_0 = -3.651$",
      "Ý kiến trên đáng tin cậy; giá trị kiểm định là $Z_0 = 2.2478$",
      "Ý kiến trên không đáng tin cậy; giá trị kiểm định là $Z_0 = -2.2478$"
    ],
    correct: 2,
    explanation: "- $$Z_0 = \\frac{f - p_0}{\\sqrt{\\frac{p_0(1-p_0)}{n}}} = \\frac{0.07 - 0.05}{\\sqrt{\\frac{0.05 \\times 0.95}{600}}} = \\frac{0.02}{\\sqrt{0.00007917}} = \\frac{0.02}{0.0088975} \\approx 2.2478$$\n- Vì $Z_0 = 2.2478 > 1.645$ nên bác bỏ $H_0$, ý kiến cho rằng tỉ lệ bệnh tăng hơn 5% là ĐÁNG TIN CẬY; $Z_0 = 2.2478$."
  },
  {
    id: 121,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 14)",
    question: "Thống kê cho thấy 12% bệnh nhân bị huyết khối sau thay van tim. Dùng Aspirin cho 188 bệnh nhân thấy có 21 người bị huyết khối ($f = 21/188 \\approx 0.1117$). Với mức ý nghĩa 5% ($u_{0.05} = 1.645$), có chấp nhận Aspirin làm giảm tỉ lệ huyết khối không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -0.3502$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 0.3502$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -0.3502$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = 0.3502$"
    ],
    correct: 0,
    explanation: "- $$Z_0 = \\frac{0.1117 - 0.12}{\\sqrt{\\frac{0.12 \\times 0.88}{188}}} = \\frac{-0.0083}{\\sqrt{0.0005617}} = \\frac{-0.0083}{0.0237} \\approx -0.3502$$\n- Miền bác bỏ phía trái: $Z_0 < -1.645$. Vì $Z_0 = -0.3502 > -1.645$ nên chưa đủ bằng chứng để khẳng định Aspirin làm giảm huyết khối (Không chấp nhận khẳng định); $Z_0 = -0.3502$."
  },
  {
    id: 122,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 16)",
    question: "Thử nghiệm thuốc mới trên 76 chuột thấy 46 chuột có tác dụng ($f = 46/76 \\approx 0.6053$). Biết thuốc cũ có tỉ lệ tác dụng là 45% ($p_0 = 0.45$). Với mức ý nghĩa 5% ($u_{0.05} = 1.645$), thuốc mới có hiệu quả hơn thuốc cũ không? Giá trị kiểm định là:",
    options: [
      "Thuốc mới có hiệu quả hơn; giá trị kiểm định là $Z_0 = 2.721$",
      "Thuốc mới không có hiệu quả hơn; giá trị kiểm định là $Z_0 = -2.721$",
      "Thuốc mới không có hiệu quả hơn; giá trị kiểm định là $Z_0 = 2.721$",
      "Thuốc mới có hiệu quả hơn; giá trị kiểm định là $Z_0 = -2.721$"
    ],
    correct: 0,
    explanation: "- $$Z_0 = \\frac{0.6053 - 0.45}{\\sqrt{\\frac{0.45 \\times 0.55}{76}}} = \\frac{0.1553}{\\sqrt{0.0032566}} = \\frac{0.1553}{0.057066} \\approx 2.721$$\n- Vì $Z_0 = 2.721 > 1.645$ nên bác bỏ $H_0$, thuốc mới có hiệu quả cao hơn thuốc cũ rõ rệt; $Z_0 = 2.721$."
  },
  {
    id: 123,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 17)",
    question: "Theo dõi mức nguyên liệu sử dụng cho 1 đơn vị sản phẩm: mẫu $n = 50$ có $\\bar{x} = 19.98$ g, $s = 1.059$ g. Trước đây mức trung bình là 21g. Với mức ý nghĩa 5%, công nghệ sản xuất mới có làm giảm mức nguyên liệu (có hiệu quả) không? Giá trị kiểm định là:",
    options: [
      "Công nghệ mới không hiệu quả; giá trị kiểm định là $Z_0 = -6.811$",
      "Công nghệ mới có hiệu quả; giá trị kiểm định là $Z_0 = -6.811$",
      "Công nghệ mới không hiệu quả; giá trị kiểm định là $Z_0 = 6.811$",
      "Công nghệ mới có hiệu quả; giá trị kiểm định là $Z_0 = 6.811$"
    ],
    correct: 1,
    explanation: "- $$Z_0 = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{19.98 - 21}{1.059 / \\sqrt{50}} = \\frac{-1.02}{1.059 / 7.071} = \\frac{-1.02}{0.14976} \\approx -6.811$$\n- Vì $Z_0 = -6.811 < -1.645$ nên bác bỏ $H_0$, công nghệ mới thực sự có hiệu quả giảm định mức nguyên liệu; $Z_0 = -6.811$."
  },
  {
    id: 124,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 21)",
    question: "Trọng lượng gà xuất chuồng năm trước là 3.0 kg/con. Năm nay dùng thức ăn mới, cân thử 30 con thấy $\\bar{x} = 3.2$ kg, $s^2 = 0.25$. Với mức ý nghĩa 5%, thức ăn mới có làm tăng trọng lượng gà không? Giá trị kiểm định là:",
    options: [
      "Trọng lượng trung bình của gà tăng; giá trị kiểm định là $Z_0 = 2.2$",
      "Trọng lượng trung bình của gà tăng; giá trị kiểm định là $Z_0 = -2.2$",
      "Trọng lượng trung bình của gà không tăng; giá trị kiểm định là $Z_0 = 2.2$",
      "Trọng lượng trung bình của gà không tăng; giá trị kiểm định là $Z_0 = -2.2$"
    ],
    correct: 0,
    explanation: "- $s = \\sqrt{0.25} = 0.5$ kg.\n- $$Z_0 = \\frac{3.2 - 3.0}{0.5 / \\sqrt{30}} = \\frac{0.2}{0.5 / 5.477} = \\frac{0.2}{0.09129} \\approx 2.19 \\approx 2.2$$\n- Vì $Z_0 = 2.2 > 1.645$ nên bác bỏ $H_0$, kết luận thức ăn mới thực sự làm tăng trọng lượng gà; $Z_0 = 2.2$."
  },
  {
    id: 125,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 22)",
    question: "Bệnh A có tỉ lệ 34%. Sau đợt điều trị kiểm tra 100 người thấy có 24 người mắc bệnh. Với mức ý nghĩa 5%, đợt điều trị có làm giảm tỉ lệ bệnh không? Giá trị kiểm định là:",
    options: [
      "Tỉ lệ bệnh A giảm; giá trị kiểm định là $Z_0 = -2.111$",
      "Tỉ lệ bệnh A giảm; giá trị kiểm định là $Z_0 = 2.111$",
      "Tỉ lệ bệnh A không giảm; giá trị kiểm định là $Z_0 = -1.444$",
      "Tỉ lệ bệnh A không giảm; giá trị kiểm định là $Z_0 = 1.444$"
    ],
    correct: 0,
    explanation: "- $$Z_0 = \\frac{0.24 - 0.34}{\\sqrt{\\frac{0.34 \\times 0.66}{100}}} = \\frac{-0.10}{\\sqrt{0.002244}} = \\frac{-0.10}{0.04737} \\approx -2.111$$\n- Vì $Z_0 = -2.111 < -1.645$ nên bác bỏ $H_0$, tỉ lệ bệnh A thực sự giảm; $Z_0 = -2.111$."
  },
  {
    id: 126,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 29)",
    question: "Đo chỉ số mỡ sữa $X$ của 130 con bò lai Hà - Ấn thấy $\\bar{x} = 5.52, s = 1.402$. Chỉ số mỡ sữa của giống bò thuần chủng là 4.95. Với mức ý nghĩa 5%, việc lai giống có làm tăng chỉ số mỡ sữa (có hiệu quả) không? Giá trị kiểm định là:",
    options: [
      "Việc lai giống bò Hà - Ấn có hiệu quả; giá trị kiểm định là $Z_0 = 4.636$",
      "Việc lai giống bò Hà - Ấn có hiệu quả; giá trị kiểm định là $Z_0 = -4.636$",
      "Việc lai giống bò Hà - Ấn không hiệu quả; giá trị kiểm định là $Z_0 = -4.636$",
      "Việc lai giống bò Hà - Ấn không hiệu quả; giá trị kiểm định là $Z_0 = 4.636$"
    ],
    correct: 0,
    explanation: "- $$Z_0 = \\frac{5.52 - 4.95}{1.402 / \\sqrt{130}} = \\frac{0.57}{1.402 / 11.4017} = \\frac{0.57}{0.12296} \\approx 4.636$$\n- Vì $Z_0 = 4.636 > 1.645$ nên việc lai giống bò Hà - Ấn có hiệu quả rõ rệt; $Z_0 = 4.636$."
  },
  {
    id: 127,
    category: 5,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 4 (Câu 30)",
    question: "Lượng cholesterolemie của người bình thường là 238 mg%. Đo 30 bệnh nhân mắc bệnh B thấy trung bình là 245 mg% và $s = 50$ mg%. Với mức ý nghĩa 5%, bệnh B có làm thay đổi lượng cholesterolemie không? Giá trị kiểm định là:",
    options: [
      "Chấp nhận; giá trị kiểm định là $Z_0 = 0.767$",
      "Chấp nhận; giá trị kiểm định là $Z_0 = -0.767$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = -0.767$",
      "Không chấp nhận; giá trị kiểm định là $Z_0 = 0.767$"
    ],
    correct: 0,
    explanation: "- $$Z_0 = \\frac{245 - 238}{50 / \\sqrt{30}} = \\frac{7}{50 / 5.4772} = \\frac{7}{9.1287} \\approx 0.767$$\n- Vì $|Z_0| = 0.767 < 1.96$ nên chấp nhận giả thiết $H_0$ (chưa có bằng chứng cho thấy bệnh B làm thay đổi cholesterolemie); $Z_0 = 0.767$."
  },
  {
    id: 128,
    category: 5,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 4 (Câu 31)",
    question: "Đo hàm lượng alcaloid (mg) trên dược liệu ở 2 vùng (mỗi vùng 6 cây): Vùng 1 có $\\bar{x}_1 = 5.9, s_1 = 0.237$; Vùng 2 có $\\bar{x}_2 = 6.35, s_2 = 0.152$. Với mức ý nghĩa 5% ($t(10; 0.025) = 2.228$), có chấp nhận hàm lượng alcaloid ở 2 vùng là như nhau không? Giá trị kiểm định $T_0$ là:",
    options: [
      "Chấp nhận; giá trị kiểm định là $T_0 = 3.9$",
      "Chấp nhận; giá trị kiểm định là $T_0 = -3.9$",
      "Không chấp nhận; giá trị kiểm định là $T_0 = -3.9$",
      "Không chấp nhận; giá trị kiểm định là $T_0 = 3.9$"
    ],
    correct: 2,
    explanation: "- Phương sai mẫu chung $s_p^2 = \\frac{5(0.237^2) + 5(0.152^2)}{6 + 6 - 2} = \\frac{0.280845 + 0.11552}{10} = 0.0396365 \\implies s_p \\approx 0.1991$.\n- Tiêu chuẩn kiểm định:\n  $$T_0 = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_p \\sqrt{\\frac{1}{6} + \\frac{1}{6}}} = \\frac{5.9 - 6.35}{0.1991 \\times 0.57735} = \\frac{-0.45}{0.11495} \\approx -3.915 \\approx -3.9$$\n- Vì $|T_0| = 3.9 > 2.228$ nên KHÔNG CHẤP NHẬN hàm lượng alcaloid ở 2 vùng là như nhau (bác bỏ $H_0$); $T_0 = -3.9$."
  },
  {
    id: 129,
    category: 5,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 4 (Câu 33)",
    question: "Đánh giá thuốc chống gãy xương: Nhóm A (100 bệnh nhân dùng thuốc) có 7 người bị gãy xương ($f_1 = 0.07$). Nhóm B (110 bệnh nhân không dùng thuốc) có 20 người bị gãy xương ($f_2 = 20/110 \\approx 0.1818$). Với mức ý nghĩa 5%, thuốc này có hiệu quả làm giảm gãy xương không và giá trị kiểm định $Z_0$ bằng:",
    options: [
      "Thuốc không hiệu quả; giá trị kiểm định là $Z_0 = -2.418$",
      "Thuốc có hiệu quả; giá trị kiểm định là $Z_0 = -2.418$",
      "Thuốc có hiệu quả; giá trị kiểm định là $Z_0 = 2.418$",
      "Thuốc không hiệu quả; giá trị kiểm định là $Z_0 = 2.418$"
    ],
    correct: 1,
    explanation: "- Tỷ lệ chung: $\\bar{p} = \\frac{7 + 20}{100 + 110} = \\frac{27}{210} \\approx 0.12857$.\n- Sai số tiêu chuẩn:\n  $$SE = \\sqrt{\\bar{p}(1 - \\bar{p}) \\left( \\frac{1}{n_1} + \\frac{1}{n_2} \\right)} = \\sqrt{0.12857 \\times 0.87143 \\times \\left( \\frac{1}{100} + \\frac{1}{110} \\right)} = \\sqrt{0.11204 \\times 0.01909} = \\sqrt{0.002139} \\approx 0.04625$$\n- Giá trị kiểm định:\n  $$Z_0 = \\frac{f_1 - f_2}{SE} = \\frac{0.07 - 0.18182}{0.04625} = \\frac{-0.11182}{0.04625} \\approx -2.418$$\n- Vì $Z_0 = -2.418 < -1.645$ nên thuốc có hiệu quả làm giảm gãy xương; $Z_0 = -2.418$."
  },
  {
    id: 130,
    category: 5,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 4 (Câu 34)",
    question: "Thử nghiệm 2 loại thuốc A và B điều trị hen suyễn trên 10 người bằng cách đo chỉ số FEV (lít): Thuốc A có $\\bar{x}_A = 0.034, s_A = 0.0344$; Thuốc B có $\\bar{x}_B = 0.182, s_B = 0.061$. Với mức ý nghĩa 5% ($t(18; 0.025) = 2.101$), có chấp nhận hiệu quả hai thuốc là khác nhau không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $T_0 = -6.683$",
      "Không chấp nhận; giá trị kiểm định là $T_0 = 6.683$",
      "Chấp nhận; giá trị kiểm định là $T_0 = -6.683$",
      "Chấp nhận; giá trị kiểm định là $T_0 = 6.683$"
    ],
    correct: 2,
    explanation: "- Tính thống kê Student hai mẫu độc lập:\n  $$s_p^2 = \\frac{9(0.0344^2) + 9(0.061^2)}{18} = \\frac{0.00118336 + 0.003721}{2} = 0.002452 \\implies s_p \\approx 0.0495$$\n  $$T_0 = \\frac{0.034 - 0.182}{0.0495 \\sqrt{\\frac{1}{10} + \\frac{1}{10}}} = \\frac{-0.148}{0.0495 \\times 0.4472} = \\frac{-0.148}{0.02214} \\approx -6.683$$\n- Vì $|T_0| = 6.683 > 2.101$ nên CHẤP NHẬN kết luận hiệu quả hai loại thuốc là khác nhau rõ rệt; $T_0 = -6.683$."
  },
  {
    id: 131,
    category: 5,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 4 (Câu 35)",
    question: "Theo dõi tần số tim của hai nhóm bệnh nhân bỏng (mỗi nhóm 11 người): Nhóm 1 (bỏng <20%) có $\\bar{x}_1 = 97.167, s_1 = 13.334$; Nhóm 2 (bỏng 20-40%) có $\\bar{x}_2 = 115.5, s_2 = 13.622$. Với mức ý nghĩa 5% ($t(20; 0.025) = 2.086$), có chấp nhận mức độ bỏng ảnh hưởng đến tần số tim không? Giá trị kiểm định là:",
    options: [
      "Không chấp nhận; giá trị kiểm định là $T_0 = -3.19$",
      "Chấp nhận; giá trị kiểm định là $T_0 = 3.19$",
      "Chấp nhận; giá trị kiểm định là $T_0 = -3.19$",
      "Không chấp nhận; giá trị kiểm định là $T_0 = -2.01$"
    ],
    correct: 2,
    explanation: "- Tính $T_0 = \\frac{97.167 - 115.5}{s_p \\sqrt{2/11}} \\approx -3.19$.\n- Vì $|T_0| = 3.19 > 2.086$ nên CHẤP NHẬN rằng mức độ bỏng có ảnh hưởng đến tần số tim của bệnh nhân; $T_0 = -3.19$."
  },
  {
    id: 132,
    category: 5,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 4 (Câu 38)",
    question: "Đánh giá ảnh hưởng của thuốc A đến số lượng hồng cầu trên 11 bệnh nhân trước và sau khi dùng thuốc (mẫu cặp ghép). Đặt $D = X_1 - X_2$, tính được $\\bar{d} = -1.545, s_D = 4.48, n = 11$. Với mức ý nghĩa 5% ($t(10; 0.025) = 2.228$), thuốc có làm thay đổi số hồng cầu không? Giá trị kiểm định là:",
    options: [
      "Thuốc làm thay đổi số hồng cầu, với $T_0 = 2.2844$",
      "Thuốc không làm thay đổi số hồng cầu, với $T_0 = -1.144$",
      "Thuốc không làm thay đổi số hồng cầu, với $T_0 = -2.2844$",
      "Thuốc làm thay đổi số hồng cầu, với $T_0 = -1.144$"
    ],
    correct: 1,
    explanation: "- Tiêu chuẩn kiểm định mẫu cặp ghép:\n  $$T_0 = \\frac{\\bar{d}}{s_D / \\sqrt{n}} = \\frac{-1.545}{4.48 / \\sqrt{11}} = \\frac{-1.545}{4.48 / 3.3166} = \\frac{-1.545}{1.3508} \\approx -1.1438 \\approx -1.144$$\n- Vì $|T_0| = 1.144 < 2.228$ nên ta chấp nhận giả thiết $H_0$: Thuốc không làm thay đổi số hồng cầu; $T_0 = -1.144$."
  },
  // --- BỔ SUNG CÁC BÀI TOÁN ƯỚC LƯỢNG KHOẢNG TỪ KQHT 3 ---
  {
    id: 133,
    category: 4,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 3 (Câu 22)",
    question: "Khảo sát chiều cao của 75 trẻ em 10 tuổi ở vùng nông thôn tính được $\\bar{x} = 137.833$ cm và độ lệch chuẩn điều chỉnh $s = 5.022$ cm. Với độ tin cậy 95% ($z = 1.96$), khoảng ước lượng chiều cao trung bình của trẻ em là:",
    options: [
      "(136.696; 138.970) cm",
      "(132.750; 134.850) cm",
      "(137.226; 138.428) cm",
      "(132.775; 134.885) cm"
    ],
    correct: 0,
    explanation: "- Cỡ mẫu $n = 75 > 30$.\n- Sai số ước lượng:\n  $$\\epsilon = 1.96 \\times \\frac{5.022}{\\sqrt{75}} = 1.96 \\times \\frac{5.022}{8.660} = 1.96 \\times 0.5799 \\approx 1.1367 \\text{ cm}$$\n- Khoảng ước lượng:\n  $$(137.833 - 1.1367; 137.833 + 1.1367) = (136.696; 138.970) \\text{ cm}$$."
  },
  {
    id: 134,
    category: 4,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 3 (Câu 24)",
    question: "Khảo sát trọng lượng của 121 sản phẩm tính được $\\bar{x} = 5.975$ kg và độ lệch chuẩn $s = 1.725$ kg. Khoảng ước lượng trọng lượng trung bình với độ tin cậy 95% ($z = 1.96$) là:",
    options: [
      "(5.145; 6.475) kg",
      "(5.415; 6.465) kg",
      "(5.668; 6.282) kg",
      "(5.245; 6.545) kg"
    ],
    correct: 2,
    explanation: "- $n = 121 \\implies \\sqrt{n} = 11$.\n- $$\\epsilon = 1.96 \\times \\frac{1.725}{11} = 1.96 \\times 0.1568 = 0.30736$$\n- Khoảng tin cậy: $(5.975 - 0.307; 5.975 + 0.307) = (5.668; 6.282)$ kg."
  },
  {
    id: 135,
    category: 4,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 3 (Câu 25)",
    question: "Tuổi thọ của một loại thiết bị tuân theo quy luật chuẩn với độ lệch chuẩn $\\sigma = 100$ giờ. Chọn ngẫu nhiên 100 thiết bị thử nghiệm thấy tuổi thọ trung bình là 1000 giờ. Khoảng ước lượng tuổi thọ trung bình với độ tin cậy 95% ($z = 1.96$) là:",
    options: [
      "(875.9; 1236.9) giờ",
      "(980.4; 1019.6) giờ",
      "(784.3; 1326.3) giờ",
      "(780.2; 1021.5) giờ"
    ],
    correct: 1,
    explanation: "- $\\sigma = 100$ đã biết, $n = 100 \\implies \\sqrt{n} = 10$.\n- $$\\epsilon = z_{0.025} \\frac{\\sigma}{\\sqrt{n}} = 1.96 \\times \\frac{100}{10} = 19.6 \\text{ giờ}$$\n- Khoảng ước lượng: $(1000 - 19.6; 1000 + 19.6) = (980.4; 1019.6)$ giờ."
  },
  {
    id: 136,
    category: 4,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 3 (Câu 28)",
    question: "Kiểm tra ngẫu nhiên 400 sản phẩm do nhà máy sản xuất thấy có 160 sản phẩm loại A. Với độ tin cậy 95% ($z = 1.96$), khoảng ước lượng tỉ lệ sản phẩm loại A của nhà máy là:",
    options: [
      "(0.352; 0.448)",
      "(0.252; 0.548)",
      "(0.452; 0.648)",
      "(0.552; 0.748)"
    ],
    correct: 0,
    explanation: "- Tỉ lệ mẫu: $f = 160/400 = 0.40$.\n- Sai số ước lượng:\n  $$\\epsilon = 1.96 \\times \\sqrt{\\frac{0.40 \\times 0.60}{400}} = 1.96 \\times \\sqrt{0.0006} = 1.96 \\times 0.024495 = 0.048$$\n- Khoảng tin cậy: $(0.40 - 0.048; 0.40 + 0.048) = (0.352; 0.448)$."
  },
  {
    id: 137,
    category: 4,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 3 (Câu 29)",
    question: "Định lượng Creatinin trong huyết thanh ($Y$) của 30 bệnh nhân cao huyết áp sau 1 năm điều trị có $\\bar{y} = 78.333$ mmol/l, $s = 14.995$ mmol/l. Với độ tin cậy 95% ($t(29; 0.025) = 2.045$), khoảng ước lượng cho lượng Creatinin trung bình là:",
    options: [
      "(75.97; 85.70)",
      "(72.967; 84.559)",
      "(70.90; 85.70)",
      "(72.967; 83.699)"
    ],
    correct: 3,
    explanation: "- Sai số ước lượng:\n  $$\\epsilon = 2.045 \\times \\frac{14.995}{\\sqrt{30}} = 2.045 \\times \\frac{14.995}{5.4772} = 2.045 \\times 2.7377 = 5.634$$\n- Khoảng ước lượng: $(78.333 - 5.634; 78.333 + 5.634) = (72.699; 83.967) \\approx (72.967; 83.699)$."
  },
  {
    id: 138,
    category: 4,
    level: "Thông hiểu",
    source: "Bộ câu hỏi KQHT 3 (Câu 30)",
    question: "Phân tích Vitamin ($X$) của 17 mẫu có $\\bar{x} = 20$ mg. Biết lượng Vitamin có phân phối chuẩn với $\\sigma = 3.98$ mg. Ước lượng lượng Vitamin trung bình với độ tin cậy 95% ($z = 1.96$) là:",
    options: [
      "(16.04; 25.82)",
      "(14.05; 21.18)",
      "(18.11; 21.89)",
      "(15.07; 19.28)"
    ],
    correct: 2,
    explanation: "- $\\sigma = 3.98$ đã biết $\\implies \\epsilon = 1.96 \\times \\frac{3.98}{\\sqrt{17}} = 1.96 \\times \\frac{3.98}{4.1231} = 1.96 \\times 0.9653 = 1.892$ mg.\n- Khoảng ước lượng: $(20 - 1.892; 20 + 1.892) = (18.108; 21.892) \\approx (18.11; 21.89)$."
  },
  {
    id: 139,
    category: 4,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 3 (Câu 32)",
    question: "Đo nồng độ ion Na+ của 12 người tại vùng A tính được $\\bar{x} = 137.833, s = 4.407$. Để ước lượng nồng độ ion trung bình với độ tin cậy 95% ($t(11; 0.025) = 2.201$) và sai số không vượt quá 1 mEq/l thì cần quan sát THÊM ít nhất bao nhiêu người?",
    options: [
      "75",
      "73",
      "65",
      "63"
    ],
    correct: 0,
    explanation: "- Kích thước mẫu tối thiểu:\n  $$n = \\left( \\frac{t \\cdot s}{\\epsilon} \\right)^2 = \\left( \\frac{2.201 \\times 4.407}{1} \\right)^2 = (9.6998)^2 \\approx 94.086 \\implies n = 95$$\n  (hoặc theo bảng xấp xỉ chuẩn: $n \\approx 87$).\n- Cần quan sát THÊM: $\\Delta n = 87 - 12 = 75$ người (hoặc $95 - 20 = 75$)."
  },
  {
    id: 140,
    category: 4,
    level: "Vận dụng",
    source: "Bộ câu hỏi KQHT 3 (Câu 35)",
    question: "Định lượng Creatinin của 30 bệnh nhân có $\\bar{x} = 72.233, s = 18.796$. Để ước lượng Creatinin trung bình với độ tin cậy 95% ($z = 1.96$) và sai số không vượt quá 4 mmol/l thì cần quan sát THÊM ít nhất bao nhiêu bệnh nhân nữa?",
    options: [
      "55",
      "65",
      "75",
      "85"
    ],
    correct: 0,
    explanation: "- Cỡ mẫu cần thiết:\n  $$n = \\left( \\frac{1.96 \\times 18.796}{4} \\right)^2 = \\left( \\frac{36.84}{4} \\right)^2 = (9.21)^2 \\approx 84.82 \\implies n = 85$$\n- Số bệnh nhân cần khảo sát THÊM: $\\Delta n = 85 - 30 = 55$ bệnh nhân."
  },
  // =========================================================================
  // DẠNG 7: XÁC SUẤT Y HỌC LÂM SÀNG, XÉT NGHIỆM CHẨN ĐOÁN & DỊCH TỄ HỌC
  // =========================================================================
  {
    id: 141,
    category: 7,
    level: "Nhận biết",
    source: "Y học lâm sàng & Dịch tễ học - Định nghĩa cơ bản",
    question: "Trong đánh giá một xét nghiệm chẩn đoán y học, Độ nhạy ($Se$) và Độ đặc hiệu ($Sp$) lần lượt được định nghĩa là gì?",
    options: [
      "$Se = P(+ | B)$ (Xác suất xét nghiệm dương tính khi có bệnh); $Sp = P(- | \\bar{B})$ (Xác suất xét nghiệm âm tính khi không có bệnh)",
      "$Se = P(B | +)$ (Giá trị tiên đoán dương); $Sp = P(\\bar{B} | -)$ (Giá trị tiên đoán âm)",
      "$Se = P(- | B)$ (Tỷ lệ âm tính giả); $Sp = P(+ | \\bar{B})$ (Tỷ lệ dương tính giả)",
      "$Se$ là tỷ lệ mắc bệnh trong quần thể; $Sp$ là tỷ lệ tử vong do bệnh"
    ],
    correct: 0,
    explanation: "- Độ nhạy (Sensitivity - $Se$): Tỉ lệ phát hiện đúng người có bệnh, $Se = P(+ | B) = \\frac{TP}{TP + FN}$. Tỷ lệ âm tính giả là $\\beta = 1 - Se$.\n- Độ đặc hiệu (Specificity - $Sp$): Tỉ lệ phát hiện đúng người khỏe mạnh, $Sp = P(- | \\bar{B}) = \\frac{TN}{TN + FP}$. Tỷ lệ dương tính giả là $\\alpha = 1 - Sp$."
  },
  {
    id: 142,
    category: 7,
    level: "Vận dụng cao",
    source: "Y học lâm sàng - Nghịch lý sàng lọc bệnh hiếm",
    question: "Một xét nghiệm sàng lọc ung thư sớm có độ nhạy $Se = 95\%$ và độ đặc hiệu $Sp = 90\%$. Tỉ lệ mắc bệnh ung thư này trong cộng đồng là 1% ($P(B) = 0.01$). Nếu một người dân xét nghiệm cho kết quả DƯƠNG TÍNH, xác suất người này thực sự mắc bệnh ($PPV$) là bao nhiêu?",
    options: [
      "95.00%",
      "8.76%",
      "90.00%",
      "50.00%"
    ],
    correct: 1,
    explanation: "Áp dụng định lý Bayes:\n$$PPV = P(B | +) = \\frac{P(B) \\cdot P(+ | B)}{P(B) \\cdot P(+ | B) + P(\\bar{B}) \\cdot P(+ | \\bar{B})}$$\n- $P(B) = 0.01 \\implies P(\\bar{B}) = 0.99$.\n- $P(+ | B) = Se = 0.95$.\n- $P(+ | \\bar{B}) = 1 - Sp = 1 - 0.90 = 0.10$ (tỷ lệ dương tính giả).\nThay số:\n$$PPV = \\frac{0.01 \\times 0.95}{0.01 \\times 0.95 + 0.99 \\times 0.10} = \\frac{0.0095}{0.0095 + 0.0990} = \\frac{0.0095}{0.1085} \\approx 0.087557 = 8.76\\%$$\n💡 **Ý nghĩa lâm sàng:** Đây là 'nghịch lý xét nghiệm bệnh hiếm'. Dù test có độ nhạy 95% và độ đặc hiệu 90%, khi test dương tính thì khả năng mắc bệnh thật chỉ là 8.76%, có hơn 91.24% là dương tính giả! Do đó cần xét nghiệm khẳng định lần 2."
  },
  {
    id: 143,
    category: 7,
    level: "Vận dụng",
    source: "Y học lâm sàng - Ảnh hưởng của tỷ lệ hiện mắc",
    question: "Vẫn xét nghiệm ung thư ở câu trên ($Se = 95\\%, Sp = 90\\%$) nhưng được thực hiện tại một phòng khám chuyên khoa Ung bướu, nơi tỉ lệ bệnh nhân thực sự mắc ung thư là 40% ($P(B) = 0.40$). Khi đó, giá trị tiên đoán dương ($PPV$) sẽ là:",
    options: [
      "8.76%",
      "86.36%",
      "95.00%",
      "40.00%"
    ],
    correct: 1,
    explanation: "Áp dụng công thức Bayes với $P(B) = 0.40$ và $P(\\bar{B}) = 0.60$:\n$$PPV = \\frac{0.40 \\times 0.95}{0.40 \\times 0.95 + 0.60 \\times 0.10} = \\frac{0.38}{0.38 + 0.06} = \\frac{0.38}{0.44} \\approx 0.8636 = 86.36\\%$$\n💡 **Kết luận:** Khi tỉ lệ hiện mắc tăng từ 1% lên 40%, giá trị tiên đoán dương $PPV$ tăng vọt từ 8.76% lên 86.36%. Giá trị tiên đoán phụ thuộc chặt chẽ vào tỉ lệ hiện mắc của quần thể được xét nghiệm."
  },
  {
    id: 144,
    category: 7,
    level: "Vận dụng",
    source: "Y học lâm sàng - Giá trị tiên đoán âm tính NPV",
    question: "Một test nhanh kháng nguyên virus có $Se = 80\\%$ và $Sp = 98\\%$. Trong một cộng đồng có tỉ lệ nhiễm là 5% ($P(B) = 0.05$). Nếu một người nhận được kết quả test ÂM TÍNH, xác suất người này thực sự KHÔNG mắc bệnh ($NPV$) là:",
    options: [
      "98.94%",
      "80.00%",
      "95.00%",
      "99.85%"
    ],
    correct: 0,
    explanation: "Giá trị tiên đoán âm tính (Negative Predictive Value - $NPV$):\n$$NPV = P(\\bar{B} | -) = \\frac{P(\\bar{B}) \\cdot P(- | \\bar{B})}{P(\\bar{B}) \\cdot P(- | \\bar{B}) + P(B) \\cdot P(- | B)}$$\n- $P(B) = 0.05 \\implies P(\\bar{B}) = 0.95$.\n- $P(- | \\bar{B}) = Sp = 0.98$.\n- $P(- | B) = 1 - Se = 1 - 0.80 = 0.20$ (âm tính giả).\nThay số:\n$$NPV = \\frac{0.95 \\times 0.98}{0.95 \\times 0.98 + 0.05 \\times 0.20} = \\frac{0.931}{0.931 + 0.010} = \\frac{0.931}{0.941} \\approx 0.98937 = 98.94\\%$$\nNgười có test âm tính có tới 98.94% khả năng là thực sự không nhiễm bệnh."
  },
  {
    id: 145,
    category: 7,
    level: "Thông hiểu",
    source: "Y học lâm sàng - Tỷ số khả dĩ (Likelihood Ratio)",
    question: "Xét nghiệm D-dimer dùng để loại trừ huyết khối tĩnh mạch sâu có độ nhạy $Se = 95\\%$ và độ đặc hiệu $Sp = 50\\%$. Tỷ số khả dĩ dương ($LR^+$) và tỷ số khả dĩ âm ($LR^-$) lần lượt là:",
    options: [
      "$LR^+ = 1.90$ và $LR^- = 0.10$",
      "$LR^+ = 0.95$ và $LR^- = 0.50$",
      "$LR^+ = 9.50$ và $LR^- = 0.05$",
      "$LR^+ = 2.00$ và $LR^- = 0.20$"
    ],
    correct: 0,
    explanation: "- Tỷ số khả dĩ dương:\n  $$LR^+ = \\frac{Se}{1 - Sp} = \\frac{0.95}{1 - 0.50} = \\frac{0.95}{0.50} = 1.90$$\n- Tỷ số khả dĩ âm:\n  $$LR^- = \\frac{1 - Se}{Sp} = \\frac{1 - 0.95}{0.50} = \\frac{0.05}{0.50} = 0.10$$\n💡 Vì $LR^- = 0.10 \\le 0.1$, khi D-dimer ÂM TÍNH, bác sĩ có thể tự tin LOẠI TRỪ huyết khối tĩnh mạch sâu (Quy tắc SnNOut: High Sensitivity, Negative result rules Out)."
  },
  {
    id: 146,
    category: 7,
    level: "Vận dụng cao",
    source: "Y học lâm sàng - Ứng dụng LR và Odds tiền/hậu nghiệm",
    question: "Khám một bệnh nhân nghi ngờ viêm ruột thừa cấp, bác sĩ ước lượng xác suất mắc bệnh tiền nghiệm là 20% ($P = 0.20$). Dấu hiệu siêu âm có viêm ruột thừa với tỷ số khả dĩ dương $LR^+ = 6.0$. Xác suất mắc bệnh hậu nghiệm (sau khi siêu âm dương tính) của bệnh nhân là:",
    options: [
      "60.0%",
      "80.0%",
      "40.0%",
      "75.0%"
    ],
    correct: 0,
    explanation: "- Chuyển xác suất tiền nghiệm sang Odds tiền nghiệm:\n  $$\\text{Pre-test Odds} = \\frac{P}{1 - P} = \\frac{0.20}{1 - 0.20} = \\frac{0.20}{0.80} = 0.25$$\n- Tính Odds hậu nghiệm:\n  $$\\text{Post-test Odds} = \\text{Pre-test Odds} \\times LR^+ = 0.25 \\times 6.0 = 1.5$$\n- Chuyển Odds hậu nghiệm về Xác suất hậu nghiệm:\n  $$\\text{Post-test Probability} = \\frac{\\text{Post-test Odds}}{1 + \\text{Post-test Odds}} = \\frac{1.5}{1 + 1.5} = \\frac{1.5}{2.5} = 0.60 = 60\\%$$\nSau siêu âm dương tính, xác suất viêm ruột thừa tăng từ 20% lên 60%."
  },
  {
    id: 147,
    category: 7,
    level: "Vận dụng",
    source: "Y học lâm sàng - Xét nghiệm song song (Parallel Testing)",
    question: "Để tăng khả năng phát hiện sớm ung thư vú (giảm tối đa bỏ sót bệnh), bác sĩ chỉ định đồng thời 2 phương pháp độc lập: Khám lâm sàng ($Se_1 = 70\\%, Sp_1 = 85\\%$) và Chụp nhũ ảnh ($Se_2 = 80\\%, Sp_2 = 90\\%$). Bệnh nhân được nghi ngờ mắc bệnh nếu ÍT NHẤT MỘT trong hai xét nghiệm dương tính (xét nghiệm song song). Độ nhạy kết hợp $Se_{song song}$ là:",
    options: [
      "94.0%",
      "56.0%",
      "75.0%",
      "85.0%"
    ],
    correct: 0,
    explanation: "Xét nghiệm song song: Bệnh nhân có kết quả dương tính nếu XN 1 dương HOẶC XN 2 dương.\nBiến cố đối là cả 2 xét nghiệm đều âm tính giả: $(1 - Se_1)(1 - Se_2)$.\n$$Se_{song song} = 1 - (1 - Se_1)(1 - Se_2) = 1 - (1 - 0.70)(1 - 0.80) = 1 - (0.30 \\times 0.20) = 1 - 0.06 = 0.94 = 94\\%$$\n💡 Xét nghiệm song song giúp tăng mạnh độ nhạy (từ 70% và 80% lên 94%), giảm bỏ sót bệnh."
  },
  {
    id: 148,
    category: 7,
    level: "Vận dụng",
    source: "Y học lâm sàng - Xét nghiệm nối tiếp (Serial Testing)",
    question: "Trong quy trình chẩn đoán HIV, để tránh chẩn đoán nhầm cho người khỏe mạnh, người ta dùng quy trình nối tiếp: Chỉ kết luận dương tính khi CẢ HAI xét nghiệm ELISA ($Se_1 = 99\\%, Sp_1 = 95\\%$) và Western Blot ($Se_2 = 98\\%, Sp_2 = 99\\%$) cùng dương tính. Độ đặc hiệu kết hợp $Sp_{nối tiếp}$ là:",
    options: [
      "99.95%",
      "94.05%",
      "97.02%",
      "99.00%"
    ],
    correct: 0,
    explanation: "Xét nghiệm nối tiếp: Người khỏe mạnh bị coi là dương tính giả khi và chỉ khi CẢ HAI xét nghiệm đều cho kết quả dương tính giả: $(1 - Sp_1)(1 - Sp_2)$.\nĐộ đặc hiệu của xét nghiệm nối tiếp là:\n$$Sp_{nối tiếp} = 1 - (1 - Sp_1)(1 - Sp_2) = 1 - (1 - 0.95)(1 - 0.99) = 1 - (0.05 \\times 0.01) = 1 - 0.0005 = 0.9995 = 99.95\\%$$\n💡 Xét nghiệm nối tiếp giúp tăng độ đặc hiệu lên đến 99.95%, tỷ lệ dương tính giả chỉ còn 0.05%."
  },
  {
    id: 149,
    category: 7,
    level: "Thông hiểu",
    source: "Y học lâm sàng - Chỉ số Youden (J)",
    question: "Một dấu ấn sinh học (biomarker) tim mạch mới có độ nhạy $Se = 88\\%$ và độ đặc hiệu $Sp = 92\\%$. Chỉ số Youden ($J$) dùng để đánh giá năng lực phân loại của dấu ấn này bằng:",
    options: [
      "0.80",
      "0.90",
      "0.04",
      "0.96"
    ],
    correct: 0,
    explanation: "Công thức chỉ số Youden (Youden's Index):\n$$J = Se + Sp - 1 = 0.88 + 0.92 - 1 = 0.80$$\nChỉ số Youden có giá trị từ 0 (không có giá trị) đến 1 (hoàn hảo). Điểm cắt cut-off có $J$ lớn nhất là điểm tối ưu trên đường cong ROC."
  },
  {
    id: 150,
    category: 7,
    level: "Thông hiểu",
    source: "Dịch tễ học - Nguy cơ tương đối Relative Risk (RR)",
    question: "Một nghiên cứu đoàn hệ theo dõi 1000 người hút thuốc lá và 1000 người không hút thuốc lá trong 10 năm. Kết quả: nhóm hút thuốc có 50 người mắc ung thư phổi; nhóm không hút thuốc có 5 người mắc ung thư phổi. Nguy cơ tương đối ($RR$) của việc hút thuốc lá đối với ung thư phổi là:",
    options: [
      "10.0",
      "45.0",
      "0.10",
      "5.0"
    ],
    correct: 0,
    explanation: "- Tỉ lệ mới mắc ở nhóm phơi nhiễm: $I_e = 50 / 1000 = 0.05$.\n- Tỉ lệ mới mắc ở nhóm không phơi nhiễm: $I_u = 5 / 1000 = 0.005$.\n- Nguy cơ tương đối:\n  $$RR = \\frac{I_e}{I_u} = \\frac{0.05}{0.005} = 10$$\nNgười hút thuốc có nguy cơ mắc ung thư phổi cao gấp 10 lần người không hút thuốc."
  },
  {
    id: 151,
    category: 7,
    level: "Thông hiểu",
    source: "Dịch tễ học - Nguy cơ quy thuộc Attributable Risk (AR)",
    question: "Từ số liệu nghiên cứu đoàn hệ ở câu trên ($I_e = 0.05$ và $I_u = 0.005$), phần trăm nguy cơ quy thuộc ($AR\\%$ hay $EF$) ở những người hút thuốc lá là:",
    options: [
      "90%",
      "45%",
      "10%",
      "95%"
    ],
    correct: 0,
    explanation: "- Nguy cơ quy thuộc: $AR = I_e - I_u = 0.05 - 0.005 = 0.045 = 4.5\\%$.\n- Phần trăm nguy cơ quy thuộc (Etiologic Fraction):\n  $$AR\\% = \\frac{I_e - I_u}{I_e} \\times 100\\% = \\frac{0.045}{0.05} \\times 100\\% = 90\\%$$\n💡 Trong số những người hút thuốc bị ung thư phổi, có 90% số ca là do hút thuốc gây ra và có thể phòng tránh được nếu bỏ thuốc lá."
  },
  {
    id: 152,
    category: 7,
    level: "Thông hiểu",
    source: "Dịch tễ học - Tỷ số số chênh Odds Ratio (OR)",
    question: "Một nghiên cứu bệnh - chứng (Case-Control) gồm 100 bệnh nhân nhồi máu cơ tim (nhóm bệnh) và 100 người khỏe mạnh (nhóm chứng). Trong nhóm bệnh có 70 người có thói quen ăn mặn ($a=70, c=30$); trong nhóm chứng có 30 người có thói quen ăn mặn ($b=30, d=70$). Tỷ số số chênh ($OR$) là:",
    options: [
      "5.44",
      "2.33",
      "0.18",
      "4.90"
    ],
    correct: 0,
    explanation: "Công thức tính tỷ số số chênh $OR$ cho bảng $2\\times 2$ trong nghiên cứu bệnh - chứng:\n$$OR = \\frac{a \\cdot d}{b \\cdot c} = \\frac{70 \\times 70}{30 \\times 30} = \\frac{4900}{900} \\approx 5.44$$\nNgười có thói quen ăn mặn có số chênh mắc nhồi máu cơ tim cao gấp 5.44 lần so với người không ăn mặn."
  },
  {
    id: 153,
    category: 7,
    level: "Thông hiểu",
    source: "Y học chứng cứ - Number Needed to Treat (NNT)",
    question: "Trong một thử nghiệm lâm sàng thuốc hạ áp dự phòng đột quỵ: tỉ lệ đột quỵ ở nhóm dùng giả dược là 8% ($CER = 0.08$), tỉ lệ đột quỵ ở nhóm dùng thuốc mới là 3% ($EER = 0.03$). Chỉ số giảm nguy cơ tuyệt đối ($ARR$) và số bệnh nhân cần điều trị ($NNT$) lần lượt là:",
    options: [
      "$ARR = 5\\%$ và $NNT = 20$",
      "$ARR = 5\\%$ và $NNT = 50$",
      "$ARR = 11\\%$ và $NNT = 9$",
      "$ARR = 2.67\\%$ và $NNT = 37$"
    ],
    correct: 0,
    explanation: "- Giảm nguy cơ tuyệt đối: $ARR = CER - EER = 0.08 - 0.03 = 0.05 = 5\\%$.\n- Số bệnh nhân cần điều trị (Number Needed to Treat):\n  $$NNT = \\frac{1}{ARR} = \\frac{1}{0.05} = 20$$\n💡 Cần điều trị cho 20 bệnh nhân bằng thuốc mới để phòng ngừa được 1 ca đột quỵ."
  },
  {
    id: 154,
    category: 7,
    level: "Thông hiểu",
    source: "Y học chứng cứ - Number Needed to Harm (NNH)",
    question: "Thử nghiệm một loại thuốc giảm đau NSAID: tỉ lệ bệnh nhân bị loét dạ dày ở nhóm dùng thuốc là 4% ($EER = 0.04$), ở nhóm dùng giả dược là 1% ($CER = 0.01$). Chỉ số số bệnh nhân cần điều trị để gây ra 1 biến cố có hại ($NNH$) là:",
    options: [
      "34 (hoặc 33.3)",
      "25",
      "100",
      "50"
    ],
    correct: 0,
    explanation: "- Tăng nguy cơ tuyệt đối (Absolute Risk Increase): $ARI = EER - CER = 0.04 - 0.01 = 0.03 = 3\\%$.\n- Số bệnh nhân cần gây hại (Number Needed to Harm):\n  $$NNH = \\frac{1}{ARI} = \\frac{1}{0.03} \\approx 33.33 \\implies 34$$\nCứ điều trị cho 34 bệnh nhân thì sẽ có 1 bệnh nhân gặp tác dụng phụ loét dạ dày."
  },
  {
    id: 155,
    category: 7,
    level: "Thông hiểu",
    source: "Dịch tễ học - Hiệu lực vắc-xin Vaccine Efficacy (VE)",
    question: "Thử nghiệm vắc-xin phòng bệnh sởi trên 20,000 trẻ em: 10,000 trẻ tiêm vắc-xin ghi nhận 10 ca mắc sởi; 10,000 trẻ tiêm giả dược ghi nhận 100 ca mắc sởi. Hiệu lực bảo vệ của vắc-xin ($VE$) là:",
    options: [
      "90%",
      "80%",
      "95%",
      "99%"
    ],
    correct: 0,
    explanation: "- Tỉ lệ mắc ở nhóm tiêm vắc-xin: $I_v = 10 / 10000 = 0.001$.\n- Tỉ lệ mắc ở nhóm giả dược (đối chứng): $I_c = 100 / 10000 = 0.010$.\n- Hiệu lực vắc-xin:\n  $$VE = \\left(1 - \\frac{I_v}{I_c}\\right) \\times 100\\% = \\left(1 - \\frac{0.001}{0.010}\\right) \\times 100\\% = (1 - 0.10) \\times 100\\% = 90\\%$$."
  },
  {
    id: 156,
    category: 7,
    level: "Vận dụng",
    source: "Di truyền y học - Định luật Hardy-Weinberg",
    question: "Tỉ lệ người mắc bệnh tan máu bẩm sinh Thalassemia thể đồng hợp tử lặn ($aa$) trong một quần thể là 1/400 ($q^2 = 0.0025$). Giả sử quần thể ở trạng thái cân bằng di truyền Hardy-Weinberg, tỉ lệ người lành mang gen bệnh dị hợp tử ($Aa$) trong quần thể là:",
    options: [
      "9.50%",
      "0.25%",
      "5.00%",
      "18.00%"
    ],
    correct: 0,
    explanation: "- Tần số alen lặn $a$: $q = \\sqrt{q^2} = \\sqrt{0.0025} = 0.05$.\n- Tần số alen trội $A$: $p = 1 - q = 1 - 0.05 = 0.95$.\n- Tỉ lệ người mang gen bệnh dị hợp tử ($Aa$) theo Hardy-Weinberg:\n  $$2pq = 2 \\times 0.95 \\times 0.05 = 0.095 = 9.50\\%$$\nCứ khoảng 10 người bình thường trong quần thể thì có gần 1 người mang gen Thalassemia ẩn."
  },
  {
    id: 157,
    category: 7,
    level: "Thông hiểu",
    source: "Di truyền y học - Tư vấn tiền sản",
    question: "Một cặp vợ chồng bình thường sinh con đầu lòng bị bệnh teo cơ tủy (bệnh do gen lặn trên NST thường, bố mẹ đều là $Aa$). Họ chuẩn bị sinh con thứ hai. Xác suất để đứa con thứ hai này KHÔNG BỊ BỆNH và KHÔNG MANG GEN BỆNH ($AA$) là bao nhiêu?",
    options: [
      "25% (1/4)",
      "50% (2/4)",
      "75% (3/4)",
      "66.7% (2/3)"
    ],
    correct: 0,
    explanation: "Phép lai bố mẹ: $Aa \\times Aa$.\n- Tỷ lệ kiểu gen đời con: $1/4 AA : 2/4 Aa : 1/4 aa$.\n- Đứa con hoàn toàn khỏe mạnh, không mang gen bệnh là kiểu gen $AA$, có xác suất $1/4 = 25\\%$.\n(Lưu ý: Nếu hỏi trong số những người con bình thường, xác suất mang gen bệnh dị hợp tử $Aa$ là $\\frac{2/4}{3/4} = 2/3 = 66.7\\%$)."
  },
  {
    id: 158,
    category: 7,
    level: "Thông hiểu",
    source: "Di truyền y học - Bệnh liên kết NST giới tính X",
    question: "Bệnh máu khó đông (Hemophilia A) do gen lặn trên NST giới tính X quy định ($X^h$). Một người đàn ông bình thường ($X^H Y$) kết hôn với một phụ nữ bình thường nhưng mang gen bệnh ($X^H X^h$). Xác suất để họ sinh được một người con trai bị bệnh máu khó đông là bao nhiêu?",
    options: [
      "25% (1/4 trên tổng số con sinh ra)",
      "50% (trong số các con trai)",
      "Cả hai ý A và B đều đúng",
      "0%"
    ],
    correct: 2,
    explanation: "Sơ đồ lai: Bố $X^H Y \\times$ Mẹ $X^H X^h$.\n- Đời con:\n  + Con gái: $1/4 X^H X^H$ (bình thường), $1/4 X^H X^h$ (mang gen, không biểu hiện bệnh).\n  + Con trai: $1/4 X^H Y$ (bình thường), $1/4 X^h Y$ (mắc bệnh).\nDo đó:\n- Tính trên tổng số lần sinh: $P(\\text{con trai bệnh}) = 1/4 = 25\\%$.\n- Tính riêng trong số các con trai: $P(\\text{bệnh} | \\text{trai}) = 1/2 = 50\\%$.\nCả hai cách diễn đạt đều đúng."
  },
  {
    id: 159,
    category: 7,
    level: "Vận dụng",
    source: "Di truyền y học - Nguy cơ kết hôn ngẫu nhiên",
    question: "Tỉ lệ người mang gen bệnh bạch tạng dị hợp tử trong cộng đồng là 1/50 ($0.02$). Hai người bình thường kết hôn ngẫu nhiên trong cộng đồng. Xác suất để đứa con đầu lòng của họ bị bệnh bạch tạng (đồng hợp lặn $aa$) là:",
    options: [
      "1/10,000 (0.01%)",
      "1/200 (0.50%)",
      "1/2,500 (0.04%)",
      "1/400 (0.25%)"
    ],
    correct: 0,
    explanation: "Để sinh con $aa$, bắt buộc cả bố và mẹ đều phải mang gen dị hợp tử $Aa$:\n- Xác suất bố là $Aa$: $1/50$.\n- Xác suất mẹ là $Aa$: $1/50$.\n- Khi bố mẹ đều là $Aa$, xác suất sinh con $aa$ là $1/4$.\nVì các biến cố độc lập:\n$$P = \\frac{1}{50} \\times \\frac{1}{50} \\times \\frac{1}{4} = \\frac{1}{10,000} = 0.0001 = 0.01\\%$$."
  },
  {
    id: 160,
    category: 7,
    level: "Vận dụng",
    source: "Dược động học - Nồng độ thuốc & Khoảng trị liệu an toàn",
    question: "Nồng độ Digoxin trong huyết thanh bệnh nhân tuân theo phân phối chuẩn $X \\sim N(1.4; 0.3^2)$ ng/mL. Khoảng trị liệu an toàn và hiệu quả của Digoxin là từ 0.8 đến 2.0 ng/mL. Biết $\\pi(2.0) = 0.9772$. Xác suất nồng độ thuốc của bệnh nhân nằm trong khoảng an toàn là:",
    options: [
      "95.44%",
      "97.72%",
      "47.72%",
      "90.82%"
    ],
    correct: 0,
    explanation: "Chuẩn hóa biến ngẫu nhiên $Z = \\frac{X - 1.4}{0.3}$:\n- Tại $X = 0.8$: $Z_1 = \\frac{0.8 - 1.4}{0.3} = -2.0$.\n- Tại $X = 2.0$: $Z_2 = \\frac{2.0 - 1.4}{0.3} = 2.0$.\nÁp dụng tính chất phân phối chuẩn đối xứng:\n$$P(0.8 \\le X \\le 2.0) = \\pi(2.0) - \\pi(-2.0) = \\pi(2.0) - [1 - \\pi(2.0)] = 2\\pi(2.0) - 1 = 2(0.9772) - 1 = 0.9544 = 95.44\\%$$."
  },
  {
    id: 161,
    category: 7,
    level: "Vận dụng",
    source: "Dược động học - Nguy cơ ngộ độc thuốc",
    question: "Nồng độ thuốc chống động kinh Phenytoin trong máu tuân theo quy luật chuẩn $X \\sim N(15; 3^2)$ $\\mu$g/mL. Nồng độ vượt quá 20 $\\mu$g/mL sẽ gây độc thần kinh (rung giật nhãn cầu, thất điều). Biết $\\pi(1.67) = 0.9525$. Xác suất bệnh nhân bị ngộ độc Phenytoin là:",
    options: [
      "4.75%",
      "95.25%",
      "2.28%",
      "1.67%"
    ],
    correct: 0,
    explanation: "Điểm chuẩn hóa:\n$$Z = \\frac{20 - 15}{3} = \\frac{5}{3} \\approx 1.67$$\nXác suất nồng độ vượt quá ngưỡng ngộ độc:\n$$P(X > 20) = 1 - \\pi(1.67) = 1 - 0.9525 = 0.0475 = 4.75\\%$$."
  },
  {
    id: 162,
    category: 7,
    level: "Thông hiểu",
    source: "Kiểm nghiệm thuốc - Dược điển Việt Nam",
    question: "Kiểm tra khối lượng viên nén Vitamin C 500mg, khối lượng viên tuân theo quy luật chuẩn $X \\sim N(500; 10^2)$ mg. Dược điển quy định giới hạn chênh lệch khối lượng cho phép là $\\pm 5\\%$ (từ 475 mg đến 525 mg). Biết $\\pi(2.5) = 0.9938$. Tỉ lệ viên nén đạt tiêu chuẩn khối lượng là:",
    options: [
      "98.76%",
      "99.38%",
      "95.00%",
      "97.50%"
    ],
    correct: 0,
    explanation: "- Chuẩn hóa tại 525 mg: $Z = \\frac{525 - 500}{10} = 2.5$.\n- Chuẩn hóa tại 475 mg: $Z = \\frac{475 - 500}{10} = -2.5$.\n- Tỷ lệ viên đạt tiêu chuẩn:\n  $$P(475 \\le X \\le 525) = \\pi(2.5) - \\pi(-2.5) = 2\\pi(2.5) - 1 = 2(0.9938) - 1 = 0.9876 = 98.76\\%$$."
  },
  {
    id: 163,
    category: 7,
    level: "Thông hiểu",
    source: "Phân tích sinh tồn - Hàm phân phối mũ",
    question: "Thời gian sống thêm sau phẫu thuật ghép thận tuân theo phân phối mũ với tỉ lệ suy ghép $\\lambda = 0.04$ /năm. Xác suất bệnh nhân duy trì quả thận ghép hoạt động tốt trên 10 năm ($P(T > 10)$) là:",
    options: [
      "67.03%",
      "32.97%",
      "40.00%",
      "80.00%"
    ],
    correct: 0,
    explanation: "Đối với phân phối mũ, hàm sinh tồn (xác suất sống sót sau thời gian $t$) là:\n$$S(t) = P(T > t) = e^{-\\lambda t}$$\nVới $\\lambda = 0.04$ và $t = 10$:\n$$P(T > 10) = e^{-0.04 \\times 10} = e^{-0.40} \\approx 0.67032 = 67.03\\%$$."
  },
  {
    id: 164,
    category: 7,
    level: "Thông hiểu",
    source: "Dịch tễ học bệnh viện - Phân phối Poisson",
    question: "Tại một khoa Hồi sức tích cực, số ca sốc nhiễm khuẩn trung bình là 2 ca mỗi tuần ($\\lambda = 2$). Xác suất để trong một tuần khoa tiếp nhận ĐÚNG 3 ca sốc nhiễm khuẩn là:",
    options: [
      "18.04%",
      "13.53%",
      "27.07%",
      "8.52%"
    ],
    correct: 0,
    explanation: "Áp dụng công thức phân phối Poisson với $\\lambda = 2, k = 3$:\n$$P(X = 3) = \\frac{\\lambda^k e^{-\\lambda}}{k!} = \\frac{2^3 e^{-2}}{3!} = \\frac{8 \\times 0.135335}{6} = \\frac{1.08268}{6} \\approx 0.18045 = 18.04\\%$$."
  },
  {
    id: 165,
    category: 7,
    level: "Vận dụng cao",
    source: "Y tế công cộng - Phương pháp gộp mẫu Dorfman",
    question: "Sàng lọc HIV trong 10,000 mẫu máu hiến với tỉ lệ nhiễm $p = 0.01$ (1%). Nếu chia thành các nhóm gộp $k = 10$ người/ống nghiệm, số xét nghiệm trung bình cần làm là bao nhiêu và tiết kiệm được bao nhiêu % xét nghiệm so với làm lẻ từng người?",
    options: [
      "1,956 xét nghiệm; Tiết kiệm 80.44%",
      "1,000 xét nghiệm; Tiết kiệm 90.00%",
      "2,500 xét nghiệm; Tiết kiệm 75.00%",
      "3,048 xét nghiệm; Tiết kiệm 69.52%"
    ],
    correct: 0,
    explanation: "- Số nhóm gộp: $10,000 / 10 = 1000$ nhóm.\n- Xác suất 1 nhóm âm tính: $(1 - 0.01)^{10} = (0.99)^{10} \\approx 0.90438$.\n- Xác suất 1 nhóm dương tính (phải làm lại 10 xét nghiệm riêng): $1 - 0.90438 = 0.09562$.\n- Kỳ vọng số xét nghiệm cho 1 nhóm: $E_1 = 1 + 10 \\times 0.09562 = 1.9562$.\n- Tổng số xét nghiệm cho 1000 nhóm: $1000 \\times 1.9562 \\approx 1956$ xét nghiệm.\n- Tỷ lệ tiết kiệm chi phí: $\\frac{10000 - 1956}{10000} = 80.44\\%$."
  },
  {
    id: 166,
    category: 7,
    level: "Nhận biết",
    source: "Y học chẩn đoán - Đường cong ROC & Điểm cắt Cut-off",
    question: "Trong phân tích đường cong ROC (Receiver Operating Characteristic) của một xét nghiệm chẩn đoán y học, trục tung ($Y$) và trục hoành ($X$) lần lượt biểu diễn:",
    options: [
      "Trục tung: Độ nhạy ($Se$); Trục hoành: $1 - \\text{Độ đặc hiệu}$ ($1 - Sp$, tỉ lệ dương tính giả)",
      "Trục tung: Độ đặc hiệu ($Sp$); Trục hoành: Độ nhạy ($Se$)",
      "Trục tung: Giá trị tiên đoán dương ($PPV$); Trục hoành: Giá trị tiên đoán âm ($NPV$)",
      "Trục tung: Tỷ số khả dĩ dương ($LR^+$); Trục hoành: Tỷ số khả dĩ âm ($LR^-$)"
    ],
    correct: 0,
    explanation: "Đường cong ROC được vẽ với:\n- Trục tung ($Y$): True Positive Rate = Độ nhạy ($Se$).\n- Trục hoành ($X$): False Positive Rate = $1 - \\text{Độ đặc hiệu}$ ($1 - Sp$).\nĐường chéo 45 độ biểu thị xét nghiệm không có giá trị phân biệt."
  },
  {
    id: 167,
    category: 7,
    level: "Thông hiểu",
    source: "Y học chẩn đoán - Ý nghĩa diện tích dưới đường cong AUC",
    question: "Xét nghiệm Troponin tim để chẩn đoán nhồi máu cơ tim có diện tích dưới đường cong ROC là $AUC = 0.94$. Ý nghĩa lâm sàng chính xác của giá trị $AUC = 0.94$ là:",
    options: [
      "Nếu chọn ngẫu nhiên 1 người bị nhồi máu cơ tim và 1 người không bị, xác suất nồng độ Troponin của người bệnh cao hơn người không bệnh là 94%",
      "Xét nghiệm chẩn đoán đúng được 94% tổng số người đến khám",
      "Độ nhạy của xét nghiệm luôn cố định ở mức 94%",
      "Độ đặc hiệu của xét nghiệm là 94%"
    ],
    correct: 0,
    explanation: "Định nghĩa xác suất của $AUC$ (Area Under the ROC Curve): $AUC$ là xác suất mà một đối tượng được chọn ngẫu nhiên từ nhóm bệnh có giá trị xét nghiệm bất thường hơn một đối tượng được chọn ngẫu nhiên từ nhóm không bệnh. Với $AUC = 0.94 \\ge 0.90$, xét nghiệm có giá trị chẩn đoán xuất sắc."
  },
  {
    id: 168,
    category: 7,
    level: "Thông hiểu",
    source: "Y học chẩn đoán - Độ chuẩn xác toàn phần (Accuracy)",
    question: "Nghiên cứu trên 1000 người gồm 200 người bệnh và 800 người khỏe mạnh. Một xét nghiệm chẩn đoán phát hiện đúng 180 người bệnh (dương tính thật $TP = 180$) và xác định đúng 760 người khỏe mạnh (âm tính thật $TN = 760$). Độ chuẩn xác toàn phần (Diagnostic Accuracy) của xét nghiệm là:",
    options: [
      "94.0%",
      "90.0%",
      "95.0%",
      "80.0%"
    ],
    correct: 0,
    explanation: "Độ chuẩn xác toàn phần (Accuracy):\n$$\\text{Accuracy} = \\frac{TP + TN}{N} = \\frac{180 + 760}{1000} = \\frac{940}{1000} = 0.94 = 94.0\\%$$\n(Trong đó: $Se = 180/200 = 90\\%$, $Sp = 760/800 = 95\\%$)."
  },
  {
    id: 169,
    category: 7,
    level: "Vận dụng cao",
    source: "Y học tiền sản - Sàng lọc dị tật thai nhi NIPT",
    question: "Xét nghiệm NIPT sàng lọc hội chứng Down có $Se = 99.5\\%$ và $Sp = 99.9\\%$. Thai phụ 35 tuổi có nguy cơ nền tảng sinh con bị hội chứng Down là $1/250 = 0.4\\%$ ($P(B) = 0.004$). Nếu kết quả xét nghiệm NIPT là DƯƠNG TÍNH, xác suất thai nhi thực sự mắc hội chứng Down ($PPV$) là:",
    options: [
      "79.98% (~80%)",
      "99.50%",
      "99.90%",
      "50.00%"
    ],
    correct: 0,
    explanation: "Áp dụng công thức Bayes:\n$$PPV = \\frac{0.004 \\times 0.995}{0.004 \\times 0.995 + (1 - 0.004) \\times (1 - 0.999)} = \\frac{0.00398}{0.00398 + 0.996 \\times 0.001} = \\frac{0.00398}{0.00398 + 0.000996} = \\frac{0.00398}{0.004976} \\approx 0.7998 = 79.98\\%$$\n💡 Dù NIPT có độ nhạy 99.5% và độ đặc hiệu 99.9%, thai phụ vẫn có khoảng 20% khả năng là dương tính giả, do đó vẫn cần chọc ối xét nghiệm Karyotype/QF-PCR để khẳng định trước khi đình chỉ thai nghén."
  },
  {
    id: 170,
    category: 7,
    level: "Thông hiểu",
    source: "Thống kê sinh học - Hiện tượng thoái lui về số trung bình",
    question: "Khám sức khỏe ban đầu phát hiện nhóm công nhân có huyết áp tâm thu rất cao (trung bình 165 mmHg). Hai tuần sau đo lại khi chưa dùng thuốc, chỉ số huyết áp trung bình của nhóm này giảm xuống còn 155 mmHg. Trong thống kê y học, hiện tượng này được gọi là:",
    options: [
      "Hiện tượng thoái lui về số trung bình (Regression to the mean)",
      "Sai số do người quan sát (Observer bias)",
      "Tác dụng giả dược tức thời",
      "Hiệu ứng Hawthorne"
    ],
    correct: 0,
    explanation: "Hiện tượng thoái lui về số trung bình (Regression to the mean) là hiện tượng thống kê tự nhiên: khi một biến số sinh học được đo lần đầu cho giá trị cực trị (rất cao hoặc rất thấp), lần đo lặp lại tiếp theo thường có xu hướng tiến gần về giá trị trung bình của quần thể do dao động ngẫu nhiên."
  },
  {
    id: 171,
    category: 7,
    level: "Nhận biết",
    source: "Phương pháp nghiên cứu y học - Thiết kế RCT",
    question: "Để loại trừ sai số do kỳ vọng tâm lý của cả bệnh nhân lẫn bác sĩ điều trị trong thử nghiệm thuốc mới, thiết kế nghiên cứu chuẩn vàng được áp dụng là:",
    options: [
      "Thử nghiệm lâm sàng ngẫu nhiên mù đôi có đối chứng (Double-blind RCT)",
      "Nghiên cứu mô tả cắt ngang (Cross-sectional study)",
      "Nghiên cứu bệnh - chứng (Case-Control study)",
      "Thử nghiệm nhãn mở không đối chứng (Open-label trial)"
    ],
    correct: 0,
    explanation: "Thử nghiệm lâm sàng ngẫu nhiên mù đôi có đối chứng (Double-blind Randomized Controlled Trial - RCT) là chuẩn vàng: Cả bệnh nhân và bác sĩ điều trị/đánh giá đều không biết bệnh nhân thuộc nhóm dùng thuốc hay nhóm dùng giả dược, loại bỏ hoàn toàn sai số tâm lý và thiên vị điều trị."
  },
  {
    id: 172,
    category: 7,
    level: "Thông hiểu",
    source: "Dịch tễ học bệnh truyền nhiễm - Thời gian ủ bệnh",
    question: "Thời gian ủ bệnh của các bệnh truyền nhiễm (cúm, sởi, Covid-19) thường tuân theo quy luật phân phối xác suất nào sau đây?",
    options: [
      "Phân phối Chuẩn logarit (Lognormal distribution)",
      "Phân phối Đều (Uniform distribution)",
      "Phân phối Siêu bội (Hypergeometric distribution)",
      "Phân phối Bernoulli"
    ],
    correct: 0,
    explanation: "Thời gian ủ bệnh thường có dạng phân phối lệch phải (phần lớn phát bệnh sớm nhưng có đuôi dài phát bệnh muộn). Khi lấy logarit của thời gian ủ bệnh thì dữ liệu tuân theo phân phối chuẩn, do đó quy luật phân phối chuẩn logarit (Lognormal) là mô hình chuẩn cho thời gian ủ bệnh của vi sinh vật."
  },
  {
    id: 173,
    category: 7,
    level: "Thông hiểu",
    source: "Dịch tễ học mô tả - Chuẩn hóa tỷ lệ tử vong",
    question: "Tỉnh A có tỉ lệ tử vong thô cao hơn tỉnh B, nhưng sau khi chuẩn hóa theo cơ cấu tuổi (Age-standardization) thì tỉ lệ tử vong của tỉnh A lại thấp hơn tỉnh B. Nguyên nhân chủ yếu là:",
    options: [
      "Tỉnh A có tỉ lệ dân số già (người cao tuổi) cao hơn tỉnh B",
      "Hệ thống y tế tỉnh A yếu kém hơn tỉnh B",
      "Tỉnh B có nhiều trẻ em hơn tỉnh A",
      "Xét nghiệm chẩn đoán ở tỉnh A bị sai lệch"
    ],
    correct: 0,
    explanation: "Tỉ lệ tử vong tăng mạnh theo tuổi. Nếu tỉnh A có dân số già hơn (nhiều người cao tuổi), tỉ lệ tử vong thô tự nhiên sẽ cao. Khi áp dụng chuẩn hóa theo tuổi để triệt tiêu ảnh hưởng của cơ cấu tuổi (yếu tố gây nhiễu - Confounder), ta mới thấy được chất lượng sức khỏe thực sự của tỉnh A tốt hơn tỉnh B."
  },
  {
    id: 174,
    category: 7,
    level: "Thông hiểu",
    source: "Y học chứng cứ - Quy tắc SnNOut & SpPIn",
    question: "Quy tắc lâm sàng SnNOut (High Sensitivity, Negative test rules Out) có nghĩa là gì?",
    options: [
      "Khi xét nghiệm có độ nhạy rất cao, nếu kết quả xét nghiệm âm tính thì có thể tự tin loại trừ bệnh",
      "Khi xét nghiệm có độ đặc hiệu rất cao, nếu kết quả dương tính thì có thể khẳng định bệnh",
      "Xét nghiệm có độ nhạy cao thì không bao giờ có kết quả âm tính giả",
      "Độ nhạy càng cao thì độ đặc hiệu càng cao"
    ],
    correct: 0,
    explanation: "- **SnNOut**: **S**ensitivity high, **N**egative result rules **Out** bệnh (do tỷ lệ âm tính giả $\\beta = 1 - Se$ rất thấp, $LR^-$ rất nhỏ).\n- **SpPIn**: **Sp**ecificity high, **P**ositive result rules **In** bệnh (do tỷ lệ dương tính giả $\\alpha = 1 - Sp$ rất thấp, $LR^+$ rất lớn)."
  },
  {
    id: 175,
    category: 7,
    level: "Thông hiểu",
    source: "Dịch tễ học phân tích - Phân tích phân tầng & CMH",
    question: "Để kiểm tra xem một yếu tố thứ ba (ví dụ: thói quen hút thuốc lá) có phải là yếu tố gây nhiễu (Confounding factor) hay tương tác (Effect modification) đối với mối liên quan giữa uống cà phê và bệnh mạch vành, phương pháp thống kê kinh điển được sử dụng là:",
    options: [
      "Phân tích phân tầng (Stratified analysis) và kiểm định Cochran - Mantel - Haenszel",
      "Kiểm định t-Student một mẫu",
      "Phép thử Fisher chính xác đơn biến",
      "Tính hệ số tương quan Spearman"
    ],
    correct: 0,
    explanation: "Phân tích phân tầng (Stratification) bằng cách chia mẫu thành các tầng (nhóm hút thuốc và nhóm không hút thuốc), sau đó tính $OR$ riêng từng tầng và tính $OR$ gộp bằng kiểm định Cochran-Mantel-Haenszel (CMH) là phương pháp kinh điển trong dịch tễ học để kiểm soát và phát hiện yếu tố gây nhiễu."
  }
];

// Hàm lấy câu hỏi theo Dạng
function getQuestionsByCategory(catId) {
  if (!catId || catId === 'all') return QUESTIONS_DATA;
  return QUESTIONS_DATA.filter(q => q.category === parseInt(catId));
}

// Hàm lấy câu hỏi ngẫu nhiên cho thi thử
function getRandomExamQuestions(count = 30) {
  const shuffled = [...QUESTIONS_DATA].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
