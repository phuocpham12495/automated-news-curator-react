# Kế hoạch Triển Khai: Automated News Curator

Dự án được phân rã thành các giai đoạn chính nhằm ưu tiên rủi ro cao và nền tảng cốt lõi (Scraper và Backend) rồi mới hoàn thiện UI (Frontend).

## 1. Phân Tích Tính Năng & Ưu Tiên

| Feature | Description | Priority |
| :--- | :--- | :--- |
| **Backend Core** | SQLite setup, Cấu trúc API, CRUD Services | **P0** |
| **Scraper Agent**| Lõi hệ thống tải và cào content HTML bằng axios+cheerio | **P0** |
| **Scheduler** | Khởi chạy quét tự động (Cron job node-cron) | **P1** |
| **Frontend Setup**| Khung giao diện, React Router cơ bản | **P1** |
| **Manage Sources/KW**| API & UI để cài đặt đối tượng quét mong muốn | **P1** |
| **Articles Viewer** | Liệt kê bài báo, chia group summary Dashboard | **P2** |
| **Manual Trigger** | Xử lý Manual Button bấm tay bên Frontend | **P2** |
| **Tài liệu dự án** | Documentation tiếng Việt hoàn chỉnh ở `/docs` | **P2** |

## 2. Lịch Trình (Sprint Nhỏ)
**Sprint 1: Nền tảng và API**
- Thiết lập NodeJS, SQLite
- Làm API của Manage Keywords, Manage Sources.
- Kiểm tra tính bền vững dữ liệu.

**Sprint 2: Trái Tim Tự Động (Scraper & Scheduler)**
- Xây dựng Regex/Cheerio logic xử lý các HTML sites cơ bản.
- Lưu lại Article matching điều kiện Keyword.
- Gắn Node-cron lên tự chạy ngầm.

**Sprint 3: Xây Dựng Component Giao Diện React**
- Làm Header/Navbar, hệ thống router.
- Các trang quản lý cấu hình.

**Sprint 4: Hiển Thị Báo Cáo, Test & Deploy**
- Các trang Articles List (Full) và Timeline Daily Summary (Dashboard).
- Nút tính năng cấu hình Scheduler/Manual Trigger.
- Bổ sung Validate chặt chẽ dữ liệu đầu vào (Source/Keyword cần chọn trước khi Scan).
- Tích hợp Toast Notifications nâng cao UX.
- Tính năng xóa tin đã lưu.
- Testing, kiểm toán mã nguồn và bổ sung Docs CLAUDE.

## 3. Rủi ro & Giảm Thiểu
- Rủi ro Quét (Scrape Blocked): Target Website chặn requests liên tục.
   - *Giảm thiểu:* Hạn chế Cron quá mau (Mặc định hàng giờ hoặc hàng ngày), chèn UA (User-Agent header).
- Rủi ro Giao Diện phức tạp (SPA source): Source là NextJS SPA hoặc tải API nên Cheerio không nhìn thấy trong gốc HTML.
   - *Giảm thiểu:* Đề xuất sử dụng trang thân thiện Server Render hoặc trang báo tĩnh thông thường (mục spec ban đầu).
