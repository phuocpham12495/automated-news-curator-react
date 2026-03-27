# Hướng Dẫn Kỹ Thuật (Code Walkthrough)
Dự án: Automated News Curator

## 1. Backend (Node.js & Express)
Tập tin khởi chạy chính là \`server.js\`. Đây là nơi đăng ký cấu hình Cors, Parse JSON của Express Router, và gọi DB.
Các Request đi vào hệ thống qua Root URL: \`/api/*\`. Từng route trỏ đến controller (`controllers/xxx.js`), tiếp rẽ logic vào Service (\`services/\`). Việc chẻ nhỏ Service File đem lại khả năng tái sử dụng độc lập (Ví dụ: Scheduler tự gọi sang Scraper Service mà không phải qua Controller).

## 2. Frontend (ReactJS/Vite)
Điểm vào chính: \`src/main.jsx\`. Các App routes được định nghĩa qua React Router Dom V6 trong \`src/App.jsx\`. 
Hệ thống State được phân bổ dựa theo Layout Context (Nếu cần dùng config global) hoặc giữ nội bộ component với các danh sách bài đọc (Vì mỗi trang đều Tự load khi mount / useEffect call Axios).
Dữ liệu sẽ được cache nhẹ.
