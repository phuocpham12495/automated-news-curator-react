# Tham Khảo API (API Reference)
Dự án: Automated News Curator

## 1. Keywords API
- \`GET /api/keywords\`: Danh sách mọi từ khoá. (Array objects)
- \`POST /api/keywords\`: Body \`{ keyword: "new string" }\`. Trả về Object vừa tạo. Mảng lỗi nếu bị trùng hoặt rỗng.
- \`PUT /api/keywords/:id\`: Body \`{ keyword: "updated string" }\`. Trả về thành công 200.
- \`DELETE /api/keywords/:id\`: Xóa theo ID. 200 Success.

## 2. Source API
- Tương tự như Keywords nhưng Schema là \`{ name: "Tên báo", url: "https://url.com" }\`.
- Các Endpoint: \`GET /api/sources\`, \`POST\`, \`PUT\`, \`DELETE\`.
- \`lastScanned\` tự động cập nhật bên hệ thống khi cào về nên frontend chỉ gửi \`name\` và \`url\`.

## 3. Articles API
- \`GET /api/articles?page=1&limit=20\`: Danh sách bài báo xếp từ mới đến cũ. Trả về cấu trúc phân trang: \`{ data: [...], page: 1, total: 242 }\`.
- \`GET /api/articles/summary/daily\`: Gom nhóm. Trả về cấu trúc:
\`\`\`json
{
  "summary": {
    "2023-11-01": [ { article_object } ... ],
    "2023-10-31": [ ... ]
  }
}
\`\`\`

## 4. Scan API
- \`POST /api/scan/trigger\`: Kích hoạt cào ngay lập tức. Tính đồng bộ/bất đồng bộ phụ thuộc backend. Phản hồi xác nhận "Đã kích hoạt".
- \`GET /api/scan/status\`: Trạng thái quét hiện tại. Trả về cấu trúc: \`{ "isScanning": true | false }\`.
- \`GET /api/scan/schedule\`: Xem lịch hiện tại (Ví dụ: `{"cron": "0 8 * * *", "description": "8:00 AM Daily"}`).
- \`PUT /api/scan/schedule\`: Cập nhật cron. Body \`{"cron": "0 * * * *"}\`.
