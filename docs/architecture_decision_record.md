# Bản Ghi Quyết Định Kiến Trúc (ADR)
Dự án: Automated News Curator

## 1. Mẫu Thiết Kế (Design Pattern)
- **Frontend**: Component-Based Architecture sử dụng ReactJS, phù hợp cho việc chia nhỏ giao diện (Components: Dashboard, Keywords, Sources, Articles). Xử lý State qua React Hooks (useState, useEffect).
- **Backend**: MVC (Model-View-Controller) kết hợp Service Layer pattern (Controller điều phối HTTP Request/Response, Service chứa business logic, Data Access tương tác với SQLite).

## 2. Dependencies Sử Dụng & Phiên Bản
**Backend**:
- `express` (^4.x): Xử lý RESTful APIs.
- `sqlite3` (^5.x): Database nhẹ gọn, lưu trữ file-based, không yêu cầu cài đặt DB Server. Phù hợp cho cấu hình và bài báo nhỏ.
- `node-cron` (^3.x): Lập lịch quét dữ liệu tự động.
- `cheerio` (^1.x): Phân tích HTML, trích xuất dữ liệu nhanh gọn mà không cần mở Browser.
- `axios` (^1.x): Fetch dữ liệu HTTP (Scraping và kết nối React client xuống Server).

**Frontend**:
- `react` & `react-dom` (^18.x): Core framework.
- `react-router-dom` (^6.x): Routing single page application.
- `lucide-react` (^0.x): Icon library nhẹ, dễ sử dụng.
- `tailwindcss` (^3.x): Viết style nhanh chóng.
- `react-hot-toast` (^2.x): Hiển thị thông báo (toast) thân thiện và nhất quán thay cho alert mặc định.

## 3. Đánh Đổi (Trade-offs) Xem Xét
- Database: Bỏ qua các CSDL Relational phức tạp (như Postgres/MySQL) hay NoSQL (MongoDB) để chọn SQLite nhằm giảm độ phức tạp deploy và yêu cầu hạ tầng (nhấn mạnh: no-auth). Tuy nhiên, không tối ưu nếu số lượng crawler hoặc worker request ghi đồng thời rất lớn (Locking).
- Scraper: Chọn Cheerio thay vì Puppeteer. Cheerio cực nhẹ nhưng không quét được các trang sinh nội dung sau khi load JavaScript (SPA websites). Điều này đánh đổi độ phủ bài báo lấy hiệu năng siêu tốc. Nếu trang nguồn quá phức tạp sẽ phải nâng cấp sau.
- Authentication: Hệ thống hoàn toàn mở theo spec (No Authentication), đánh đổi bảo mật lấy tốc độ phát triển và sự tiện lợi cho cá nhân. Không phù hợp public ra Internet không che chắn.
- UI/UX: Dùng react-hot-toast giúp giảm thiểu code dư thừa cho các modal thông báo, tăng trải nghiệm người dùng so với native alert.
