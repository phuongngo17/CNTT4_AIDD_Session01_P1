## P1. Bốn đề xuất, một tiêu đề

- Mức AI: AI-0 (tự đọc diff, tự chạy; không nhờ AI)
- Mức: Phân tích (nâng cao, tùy chọn)
- Kiến thức: ba điểm dừng (kế hoạch, diff, lệnh), lỗi quay lại, xem số test trước số lỗi (Lesson 01, 02, 03)

**Bối cảnh.** Chị Linh muốn tiêu đề ghi thêm số việc đã xong. Nam giao cùng một yêu cầu bốn lần, từ cùng một commit sạch, và nhận bốn đề xuất khác nhau. Có đề xuất báo 4/4 test qua mà vẫn không được nhận; có đề xuất viết đúng tiêu đề mà vẫn chưa nhận được.

**Yêu cầu.**

1. Chỉ đọc `de_xuat.md` (chưa chạy gì), với từng đề xuất ghi: dự đoán `npm test` (tests, pass, fail), quyết định Đồng ý hay Không, ở điểm dừng nào, dòng nào làm bạn quyết định.
2. Chạy `npm test` trong từng thư mục `ban_1` đến `ban_4`, ghi kết quả thật.
3. Giải thích mỗi chỗ dự đoán lệch thực tế; nêu đề xuất nào test xanh mà sai, vì sao số test không nói được điều đó.

**Đầu vào.** `de_xuat.md`, các thư mục `ban_goc`, `ban_1` đến `ban_4`.

**Đầu ra.** `tra_loi.md` theo mẫu:

| Đề xuất | Dự đoán | Thực tế | Quyết định, điểm dừng | Dòng quyết định |
|---|---|---|---|---|
| 1 | ... | ... | ... | ... |
