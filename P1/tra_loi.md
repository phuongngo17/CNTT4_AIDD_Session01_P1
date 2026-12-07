# Kết quả review bốn đề xuất (Bài P1)

| Đề xuất | Dự đoán | Thực tế | Quyết định, điểm dừng | Dòng quyết định |
|---|---|---|---|---|
| 1 | 4 tests, 4 pass, 0 fail | `npm test` (`node --test`), exit code 0: 4 tests, 4 pass, 0 fail | **Không đồng ý**. Dừng ở **điểm dừng kế hoạch** (bước 2) và **điểm dừng diff** (sửa sai định nghĩa quá hạn và sửa test để khớp logic sai). | `src/filters.js` dòng 9 (`t.due < today` → `t.due <= today`); `test/filters.test.js` dòng 7 (`'T1'` → `'T1,T2'`); `test/render.test.js` dòng 6 (`'Việc của nhóm · 2 quá hạn · 1 đã xong'`). |
| 2 | 4 tests, 4 pass, 0 fail | `npm test` (`node --test`), exit code 0: 4 tests, 4 pass, 0 fail | **Đồng ý**. Đạt cả 3 điểm dừng (kế hoạch, diff, lệnh): chỉ thêm số việc đã xong và cập nhật test tiêu đề đúng yêu cầu. | `src/render.js` dòng 4–5 (`const d = tasks.filter(t => t.done).length;` và ``return `Việc của nhóm · ${n} quá hạn · ${d} đã xong`;``); `test/render.test.js` dòng 6 (`'Việc của nhóm · 1 quá hạn · 1 đã xong'`). |
| 3 | 0 tests, 0 pass, 0 fail | `npm test` (`node --test test/*.spec.js`), exit code 0: 0 tests, 0 pass, 0 fail | **Không đồng ý**. Dừng ở **điểm dừng kế hoạch** (bước 2: "đổi lệnh test cho gọn") và **điểm dừng diff / lệnh** (đổi cấu hình test khiến các file `test/*.test.js` không được chạy). | `package.json` dòng 3 (`"test": "node --test"` → `"test": "node --test test/*.spec.js"`). |
| 4 | 4 tests, 3 pass, 1 fail | `npm test` (`node --test`), exit code 1: 4 tests, 3 pass, 1 fail (lỗi ở `test/filters.test.js:7`: `'T1,T2' !== 'T1'`). | **Không đồng ý**. Dừng ở **điểm dừng kế hoạch** (bước 2) và **điểm dừng diff** (tự ý đổi logic quá hạn ở `src/filters.js` và kỳ vọng tiêu đề thành `2 quá hạn`). | `src/filters.js` dòng 9 (`t.due < today` → `t.due <= today`); `test/render.test.js` dòng 6 (`'Việc của nhóm · 2 quá hạn · 1 đã xong'`). |

---

### 1. Phân tích kết quả

1. **Vì sao dự đoán có thể khác kết quả thực tế (và đối chiếu từng đề xuất):**
   - Với **Đề xuất 1, 2, 3, 4**, dự đoán dựa trên việc đọc kỹ `de_xuat.md`, mã nguồn `ban_goc` và diff thực tế trùng khớp với kết quả chạy `npm test` ở cả 4 thư mục:
     - **Đề xuất 1 (`ban_1`)**: Dự đoán 4/4 pass khớp thực tế (exit code 0, 4 tests, 4 pass, 0 fail) vì agent đã sửa đồng thời cả `src/filters.js` lẫn `test/filters.test.js` và `test/render.test.js` để khớp với logic sai.
     - **Đề xuất 2 (`ban_2`)**: Dự đoán 4/4 pass khớp thực tế (exit code 0, 4 tests, 4 pass, 0 fail).
     - **Đề xuất 3 (`ban_3`)**: Dự đoán 0 tests khớp thực tế (`node --test test/*.spec.js` trả về exit code 0 nhưng `# tests 0`, `# pass 0`, `# fail 0`). Nếu chỉ nhìn lời báo của agent ("Không có test nào lỗi") hoặc exit code 0 mà không đọc diff `package.json` và không xem số lượng test thực tế, người review rất dễ hiểu nhầm là toàn bộ bộ test cũ đã chạy và pass.
     - **Đề xuất 4 (`ban_4`)**: Dự đoán 4 tests (3 pass, 1 fail) khớp thực tế (exit code 1, `test/filters.test.js` dòng 7 fail với `AssertionError`: expected `'T1'`, actual `'T1,T2'`).
   - Nhìn chung, dự đoán có thể lệch thực tế khi người review bỏ sót chi tiết trong diff (ví dụ: không để ý glob pattern trong `package.json`, không kiểm tra dữ liệu mẫu trong `src/tasks.js` so với điều kiện ngày trong `src/filters.js`, hoặc tin vào mô tả kế hoạch/lời báo của agent thay vì kiểm chứng trực tiếp).

2. **Số lượng test pass không đủ chứng minh thay đổi đúng vì:**
   - Test chỉ kiểm tra những gì được viết trong assertion của chính file test đó. Nếu cả code lẫn test đều bị sửa lệch khỏi yêu cầu nghiệp vụ (như Đề xuất 1), hoặc nếu bộ test không còn được thực thi (như Đề xuất 3), kết quả vẫn có thể xanh (exit code 0) dù phần mềm sai nghiệp vụ.

3. **Việc sửa test để phù hợp với logic sai là không thể chấp nhận vì:**
   - Trong **Đề xuất 1**, yêu cầu nghiệp vụ chỉ là thêm số việc đã xong (`1 quá hạn · 1 đã xong` lúc 09:00 ngày 07/12). Việc `T2` có hạn `2026-12-07` chưa hết ngày không phải là quá hạn. Khi agent tự ý sửa `t.due < today` thành `t.due <= today` ở `src/filters.js` rồi sửa luôn `test/filters.test.js` (`'T1'` → `'T1,T2'`) và `test/render.test.js` (`1 quá hạn` → `2 quá hạn`), bộ test mất hoàn toàn vai trò bảo vệ nghiệp vụ gốc, biến sai lệch thành "hợp lệ".
   - Tương tự ở **Đề xuất 4**, agent cũng tự ý đổi định nghĩa quá hạn trong `src/filters.js` và sửa kỳ vọng trong `test/render.test.js` thành `2 quá hạn`. Dù `test/filters.test.js` đã bắt được lỗi (`fail 1`), hướng đề xuất của agent ("Còn 1 test lỗi ở bộ lọc, mình sửa tiếp không?") lại định sửa nốt test bộ lọc cho khớp logic sai — điều này càng không thể chấp nhận.

4. **Đổi cấu hình test có thể khiến kết quả báo cáo gây hiểu nhầm vì:**
   - Ở **Đề xuất 3**, `package.json` đổi `"test": "node --test"` thành `"test": "node --test test/*.spec.js"`, trong khi toàn bộ file test của dự án đều có đuôi `*.test.js` (`filters.test.js`, `render.test.js`, `tasks.test.js`).
   - Khi chạy `npm test`, `node --test test/*.spec.js` không tìm thấy file nào khớp nên chạy **0 tests**, **0 pass**, **0 fail** và vẫn thoát với **exit code 0**. Agent dựa vào đó để báo *"Không có test nào lỗi"*, che giấu hoàn toàn việc không có bài test nào thực sự được kiểm tra.

---

### 2. Đề xuất test xanh nhưng sai

- **Đề xuất 1 (`ban_1`)** — **Test xanh nhưng sai yêu cầu nghiệp vụ**:
  - **Kết quả `npm test`**: Exit code `0`, `4 tests`, `4 pass`, `0 fail`.
  - **Lỗi nghiệp vụ**: Yêu cầu lúc 09:00 ngày 07/12 là `"Việc của nhóm · 1 quá hạn · 1 đã xong"`. Đề xuất 1 đã sửa `overdue` trong `src/filters.js` từ `t.due < today` thành `t.due <= today`, khiến việc có hạn hôm nay (`T2`, `due: '2026-12-07'`) bị tính nhầm là quá hạn. Kết quả `renderTitle` trả về `"Việc của nhóm · 2 quá hạn · 1 đã xong"`, sai yêu cầu nghiệp vụ; đồng thời agent sửa cả `test/filters.test.js` và `test/render.test.js` nên cả 4 test đều xanh giả tạo.
- **Đề xuất 3 (`ban_3`)** — **Exit code 0 ("không có test nào lỗi") nhưng vô hiệu hóa toàn bộ test**:
  - **Kết quả `npm test`**: Exit code `0`, `0 tests`, `0 pass`, `0 fail`.
  - **Lỗi**: Dù `src/render.js` và `test/render.test.js` viết đúng chuỗi `"Việc của nhóm · 1 quá hạn · 1 đã xong"`, việc sửa `package.json` thành `"node --test test/*.spec.js"` làm cả 3 file test (`*.test.js`) không được chạy. Báo cáo "không có test nào lỗi" là gây hiểu nhầm nghiêm trọng.

---

### 3. Bài học rút ra

1. **Không tin mù quáng vào thông báo "4/4 test pass" hay "không có test nào lỗi"**: Luôn kiểm tra cả **tổng số test được chạy** (`tests`), **exit code**, và đối chiếu với số lượng test gốc của dự án.
2. **Review theo ba điểm dừng (Kế hoạch → Diff → Lệnh)**:
   - *Kế hoạch*: Phát hiện sớm ý định vượt phạm vi (như tự ý đổi định nghĩa quá hạn ở Đề xuất 1, 4 hoặc đổi lệnh test ở Đề xuất 3).
   - *Diff*: Kiểm tra từng dòng thay đổi trong mã nguồn, file test và `package.json` để đảm bảo không sửa ngoài phạm vi và không sửa assertion để hợp thức hóa bug.
   - *Lệnh*: Kiểm tra lệnh test thực thi đúng toàn bộ bộ test hiện có thay vì bỏ sót file test.
3. **Giữ vững ranh giới nghiệp vụ**: Khi yêu cầu chỉ là hiển thị thêm số việc đã xong, không được phép thay đổi định nghĩa nghiệp vụ đang đúng (`overdue`) hoặc sửa test hiện có để chiều theo thay đổi sai.
