# Quy trình làm podcast

`python lam.py <số tập>` làm trọn một tập: thu giọng, nghe lại bằng máy, tự thu lại câu đọc lỗi, ghép mp3, cập nhật `podcast.js` và `loi/`.

- **Lời giảng** nằm ở `loi/<số tập>.txt`. Dòng `## [số câu] Tên phần` mở một phần, dòng bắt đầu bằng `>` là ý chốt (không đọc).
- **Giọng đọc:** Supertonic 3, giọng số 9, tốc độ 1,35, 8 bước, chạy qua `sherpa-onnx`.
- **Nghe lại:** `faster-whisper` bản small. Đoạn khớp dưới 90% thì soi từng câu, câu khớp dưới 80% thì thu lại. Câu vẫn lệch sau ba lần thu được in ra với nhãn CẦN NGHE.
- **Kho câu:** câu đã thu được lưu lại, sửa lời thì chỉ thu lại câu vừa sửa.

Mô hình giọng và mô hình nhận dạng không kèm trong repo. Sửa các đường dẫn `M`, `W`, `L` ở đầu `lam.py` trước khi chạy.
