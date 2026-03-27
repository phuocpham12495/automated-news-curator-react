const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.resolve(__dirname, 'backend', 'database.sqlite');

const db = new sqlite3.Database(dbPath);
db.run("ALTER TABLE articles ADD COLUMN matchedKeyword TEXT", (err) => {
  if (err && !err.message.includes('duplicate column')) {
    console.error('Error adding column:', err.message);
  } else {
    console.log('Column matchedKeyword added or already exists.');
  }
  db.close();
});
