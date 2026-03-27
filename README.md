# Automated News Curator

Hệ thống lọc, tổng hợp tin tức tự động dựa vào bộ từ khoá mong muốn từ các nguồn báo chỉ định. Đây không có xác thực (No Authentication) nhằm chạy ở localhost bảo mật và dễ dàng nhất.

## 1. Yêu Cầu Tiên Quyết
- Node.js version 18+ (Đề xuất 20+)
- NPM version 9+
- Thiết lập \`.env\` tại folder \`backend\`: 
  \`PORT=4000\`

## 2. Cài Đặt và Khởi Chạy
Trừ khi bạn có công cụ như Docker/PM2, chạy cục bộ cần hai terminals:

**Bước 1: Chạy Server Node**
\`\`\`bash
cd backend
npm install
npm run dev
# Database sẽ tự tạo file database.sqlite khi start
\`\`\`

**Bước 2: Giao diện React Frontend**
\`\`\`bash
cd frontend
npm install
npm run dev
# Mở localhost:5173
\`\`\`

## 3. Quản Lý Tính Năng
- Cài đặt danh sách từ khóa trong cài đặt (Ví dụ "AI, Machine Learning").
- Cấu hình trang nguồn: VD \`https://news.ycombinator.com\`.
- Bảng tin (Dashboard) sẽ cập nhật bài báo liên quan theo ngày.
