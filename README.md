# 🎓 XSTK PRO - VUTM | Nền Tảng Luyện Tập Toàn Diện Xác Suất Thống Kê Y Dược

Ứng dụng web chuyên biệt dành cho sinh viên Đại học và khối ngành Y Dược (VUTM, Y Hà Nội, Dược Hà Nội...) để ôn luyện và làm chủ 100% các dạng bài tập trong chương trình Xác Suất Thống Kê.

---

## 🚀 Cách Mở Ứng Dụng

- **Cách 1**: Nhấp đúp chuột vào file `START_APP.bat`.
- **Cách 2**: Nhấp đúp trực tiếp vào file `index.html` để mở trên bất kỳ trình duyệt nào (Google Chrome, Microsoft Edge, Cốc Cốc, Firefox...).
- Không cần cài đặt Node.js hay môi trường phức tạp! Ứng dụng chạy trực tiếp và tự động lưu tiến độ vào trình duyệt (`localStorage`).

---

## 🌟 Các Tính Năng Nổi Bật

### 1. 📚 Chế độ Luyện Theo Dạng Bài (Practice Mode)
- Phân loại toàn bộ hơn 140 câu hỏi thành **6 Dạng cốt lõi**:
  - **Dạng 1: Xác suất cơ bản & Công thức tính**: Không gian mẫu, biến cố xung khắc, độc lập, phép thử Bernoulli, công thức Bayes & xác suất đầy đủ trong chẩn đoán y tế.
  - **Dạng 2: Biến ngẫu nhiên & Luật phân phối**: Phân phối Nhị thức $B(n, p)$, Mốt $r = [(n+1)p]$, phân phối Poisson $P(\lambda)$, phân phối Chuẩn $N(\mu, \sigma^2)$, Chuẩn tắc $\pi(x)$, hàm mật độ xác suất và tính kỳ vọng $E(X)$.
  - **Dạng 3: Thống kê mô tả & Đặc trưng mẫu**: Trung bình mẫu $\bar{x}$, phương sai $s^2$, phương sai hiệu chỉnh $\hat{s}^2$, độ lệch chuẩn, Mốt (Mode), Trung vị (Median), Tứ phân vị $Q_1, Q_2, Q_3$, khoảng phân vị $IQR$, hình dạng phân bố đối xứng hay lệch.
  - **Dạng 4: Bài toán Ước lượng tham số**: Khoảng tin cậy cho kỳ vọng $\mu$ (biết và chưa biết phương sai), khoảng tin cậy cho tỷ lệ $p$, độ chính xác $\epsilon$, bài toán xác định cỡ mẫu $n$ cần điều tra thêm.
  - **Dạng 5: Bài toán Kiểm định giả thiết**: Khái niệm giả thiết $H_0, H_1$, sai lầm loại I ($\alpha$) và loại II ($\beta$), kiểm định tỷ lệ theo giá trị tới hạn $S_1, S_2$, kiểm định 1 trung bình, kiểm định so sánh 2 trung bình độc lập / cặp ghép, kiểm định Khi bình phương ($\chi^2$) và bảng liên hệ $2\times 2$.
  - **Dạng 6: Hồi quy tuyến tính & Tương quan**: Tìm hàm hồi quy mẫu $\hat{y} = ax + b$, hệ số tương quan Pearson $r_{XY}$, ý nghĩa mức độ và chiều hướng tương quan.
- **Lời giải chi tiết từng bước**: Mỗi câu hỏi đều có phân tích lý thuyết, công thức áp dụng, thay số cụ thể và mẹo bấm máy tính Casio.
- **Hỗ trợ KaTeX**: Toàn bộ công thức toán học hiển thị sắc nét, đẹp mắt chuẩn học thuật.

### 2. ⏱️ Chế độ Thi Thử Bấm Giờ (Exam Mode)
- Lựa chọn đề thi linh hoạt:
  - **15 câu (15 phút)**: Khởi động phản xạ nhanh.
  - **30 câu (30 phút)**: Chuẩn cấu trúc đề thi kết thúc học phần VUTM.
  - **45 câu (45 phút)**: Thử thách toàn diện quét sạch các bẫy đề thi.
- Đồng hồ đếm ngược thông minh (chuyển đỏ và nhấp nháy khi còn dưới 5 phút).
- Bảng ma trận số câu hỏi (Grid navigator) để di chuyển nhanh giữa các câu, đổi màu theo trạng thái (đã làm, chưa làm, đặt cờ xem lại).
- Chấm điểm ngay khi nộp bài: Phân tích điểm số theo thang 10 & 100, thời gian làm bài, bảng biểu phân tích điểm mạnh/yếu theo từng dạng bài, xem lại toàn bộ bài làm kèm lời giải chi tiết.

### 3. ❌ Sổ Tay Câu Sai (Mistakes Notebook)
- Tự động lưu trữ tất cả các câu hỏi bạn từng làm sai.
- Hỗ trợ nút "Làm lại câu này" để bạn ôn luyện cho đến khi trả lời đúng 100%.

### 4. ⭐ Câu Đã Đánh Dấu (Bookmarks)
- Đánh dấu các câu hỏi khó, câu hay gặp bẫy chỉ bằng 1 cú click để xem lại trước ngày thi.

### 5. 📖 Sổ Tay Công Thức & Bảng Tra (Cheat Sheet)
- Bảng tóm tắt toàn bộ công thức cốt lõi của 6 chương.
- Bảng tra nhanh các giá trị tới hạn chuẩn tắc $z_{\alpha}$, Student $t(df; \alpha)$, Khi bình phương $\chi^2(df; \alpha)$.

### 6. 🧮 Máy Tính Thống Kê Thông Minh (Statistical Calculator)
- **1-Var Stats**: Nhập chuỗi số liệu mẫu $\to$ tự động tính $n, \bar{x}, s^2, \hat{s}^2, s, \hat{s}$, Min, Max, Median, Mode, $Q_1, Q_3, IQR$.
- **Normal Prob Calc**: Nhập $\mu, \sigma, x \to$ tính điểm $Z$, $\pi(Z) = P(X \le x)$, $P(X > x)$.
- **Chi-Square 2x2 Calc**: Nhập 4 ô bảng liên hệ $2\times 2 \to$ tính thống kê $Q$, so sánh với $\chi^2 = 3.841$ và đưa ra kết luận chấp nhận/bác bỏ $H_0$.

### 7. 🎨 Trải Nghiệm Người Dùng Đỉnh Cao
- Hỗ trợ giao diện Sáng / Tối (Dark / Light mode).
- Hiệu ứng âm thanh sinh động (Web Audio API) khi chọn đúng/sai/hoàn thành bài thi.
- Hiệu ứng pháo hoa Confetti khi đạt điểm xuất sắc.
- Phím tắt tiện lợi: Bấm `1`, `2`, `3`, `4` để chọn đáp án A, B, C, D; bấm `←` và `→` để chuyển câu.

---
*Chúc bạn ôn luyện thật tốt và đạt điểm A+ trong kỳ thi Xác Suất Thống Kê!*
