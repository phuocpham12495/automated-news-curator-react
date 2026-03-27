const { queryAll, queryGet, queryRun } = require('../database');

// Hàm bổ trợ check URL schema
function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (err) {
    return false;
  }
}

async function getAllSources() {
  return queryAll('SELECT * FROM sources ORDER BY createdAt DESC');
}

async function addSource(name, urlStr) {
  if (!urlStr || urlStr.trim() === '') {
    throw new Error('URL cannot be empty');
  }
  const cleanUrl = urlStr.trim();
  if (!isValidUrl(cleanUrl)) {
    throw new Error('Invalid URL format');
  }

  const existing = await queryGet('SELECT * FROM sources WHERE LOWER(url) = LOWER(?)', [cleanUrl]);
  if (existing) {
    throw new Error('News source already exists');
  }

  const sourceName = name ? name.trim() : 'Unnamed Source';
  const result = await queryRun('INSERT INTO sources (name, url) VALUES (?, ?)', [sourceName, cleanUrl]);
  return queryGet('SELECT * FROM sources WHERE id = ?', [result.lastID]);
}

async function updateSource(id, name, urlStr) {
  if (!urlStr || urlStr.trim() === '') {
    throw new Error('URL cannot be empty');
  }
  const cleanUrl = urlStr.trim();
  if (!isValidUrl(cleanUrl)) {
    throw new Error('Invalid URL format');
  }
  
  const sourceName = name ? name.trim() : 'Unnamed Source';
  await queryRun('UPDATE sources SET name = ?, url = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?', [sourceName, cleanUrl, id]);
  return queryGet('SELECT * FROM sources WHERE id = ?', [id]);
}

async function deleteSource(id) {
  await queryRun('DELETE FROM sources WHERE id = ?', [id]);
  // Spec không nhắc ràng buộc xoá article theo source, giữ nguyên article nhưng xoá khóa ngoại có thể bị null nếu có ON DELETE set null, nhưng SQLite cơ bản không crash
  return { success: true };
}

async function updateSourceLastScanned(id) {
  await queryRun('UPDATE sources SET lastScanned = CURRENT_TIMESTAMP WHERE id = ?', [id]);
}

module.exports = {
  isValidUrl,
  getAllSources,
  addSource,
  updateSource,
  deleteSource, // added
  updateSourceLastScanned
};
