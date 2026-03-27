# Kế hoạch Kiểm thử QA
Dự án: Automated News Curator

## 1. Chiến Lược Kiểm Thử
Sử dụng phương pháp kiểm thử hộp đen dựa trên các Test Cases đã được định nghĩa trong \`test-cases.md\`. Các kiểm thử sẽ tập trung vào chức năng (Functional), tính bền vững dữ liệu (Persistence), và cơ chế tự động hoá (Automation).

## 2. Mẫu Unit Test cho Module (Định Công Thức)
Các dịch vụ sau ở Backend cần Unit Tests:
- \`keywordService.js\`: Xử lý thêm, xóa, cập nhật từ khóa (Xác nhận logic duplicate / empty errors).
- \`scraperService.js\`: Hàm \`parseArticle(html, keywords)\` xác định chính xác bài báo có keyword hay không.
- \`schedulerService.js\`: Xử lý cron format parse và reload configs.

Ví dụ Mẫu cho \`keywordService\`:
\`\`\`javascript
describe('Keyword Service', () => {
    it('Nên thêm mới keyword hợp lệ thành công');
    it('Nên từ chối thêm keyword bị trùng (kể cả khác case)');
    it('Nên báo lỗi nếu thêm keyword rỗng');
});
\`\`\`

## 3. Kịch Bản Integration Test
- API & DB: Gửi HTTP POST tới \`/api/keywords\`, kiểm tra ngay sau đó trong SQLite bảng \`keywords\` nếu text có tồn tại.
- API & Scraper: Gửi lệnh Trigger manual qua API, quan sát xem có request nào bắn ngang nội bộ tới axios / node-fetch và response thành công ghi nhận các \`articles\` hay không.

## 4. Kiểm Thử Giao Diện Đầu Cuối (E2E Test Flow)
- **Flow Quản Trị Hệ Thống:**
  1. Người dùng vào trang Home -> Trống (Chưa cấu hình)
  2. Tới URL \`/keywords\`, nhập "AI", nhấn Thêm. Xác nhận có trong List.
  3. Tới URL \`/sources\`, thêm URL "https://news.ycombinator.com/". Xác nhận List.
- **Flow Quét và Đọc:**
  4. Người dùng tại trang \`/settings\`, bấm Manual Scan.
  5. Đợi Progress loader kết thúc.
  6. Đi qua \`/articles\`, xác nhận có bài báo về AI.
  7. Lên trang Dashboard (\`/\`), kiểm tra nhóm bài viết theo ngày hiện tại.

## 5. Pipeline CI/CD (Đề xuất tương lai)
- **CI**: Github Actions chạy `npm test` cho React (Jest) và Node.js, `eslint` cho phong cách code chuẩn hóa.
- **CD**: Tự động Build thư mục React (`vite build`) và ném vào web server / pm2 start `server.js` tự quản của NodeJS trên server nhà.
