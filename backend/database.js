const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Lỗi khi mở database SQLite', err.message);
  } else {
    console.log('Đã kết nối vào cơ sở dữ liệu SQLite.');
    initDatabase();
  }
});

function initDatabase() {
  db.serialize(() => {
    // Bảng keywords
    db.run(`CREATE TABLE IF NOT EXISTS keywords (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      keyword TEXT UNIQUE NOT NULL,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
    )`);

    // Bảng sources
    db.run(`CREATE TABLE IF NOT EXISTS sources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      url TEXT UNIQUE NOT NULL,
      lastScanned TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
    )`);

    // Bảng articles
    db.run(`CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      url TEXT UNIQUE NOT NULL,
      source_id INTEGER,
      snippet TEXT,
      publishedDate TEXT,
      scrapedAt TEXT DEFAULT CURRENT_TIMESTAMP,
      matchedKeyword TEXT,
      FOREIGN KEY (source_id) REFERENCES sources (id)
    )`);

    // Bảng configuration lưu schedule
    db.run(`CREATE TABLE IF NOT EXISTS config (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )`);

    // Thêm giá trị default config cho scan_schedule (Chạy lúc 8:00 hằng ngày)
    // Dùng INSERT OR IGNORE để không đè nếu đã có
    db.run(`INSERT OR IGNORE INTO config (key, value) VALUES ('scan_schedule', '{"type": "daily", "time": "08:00", "cron": "0 8 * * *"}')`);
  });
}

// Bọc dưới dạng Promise cho các query
function queryAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      resolve(rows);
    });
  });
}

function queryGet(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      resolve(row);
    });
  });
}

function queryRun(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      resolve(this); // { lastID, changes }
    });
  });
}

module.exports = {
  db,
  queryAll,
  queryGet,
  queryRun
};
