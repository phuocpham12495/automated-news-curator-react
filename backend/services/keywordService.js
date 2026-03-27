const { queryAll, queryGet, queryRun } = require('../database');

async function getAllKeywords() {
  return queryAll('SELECT * FROM keywords ORDER BY createdAt DESC');
}

async function addKeyword(keywordStr) {
  if (!keywordStr || keywordStr.trim() === '') {
    throw new Error('Keyword cannot be empty');
  }
  const cleanKeyword = keywordStr.trim();
  
  // Kiểm tra trùng lặp (không phân biệt hoa thường theo spec)
  const existing = await queryGet('SELECT * FROM keywords WHERE LOWER(keyword) = LOWER(?)', [cleanKeyword]);
  if (existing) {
    throw new Error('Keyword already exists');
  }

  const result = await queryRun('INSERT INTO keywords (keyword) VALUES (?)', [cleanKeyword]);
  return queryGet('SELECT * FROM keywords WHERE id = ?', [result.lastID]);
}

async function updateKeyword(id, keywordStr) {
  if (!keywordStr || keywordStr.trim() === '') {
    throw new Error('Keyword cannot be empty');
  }
  const cleanKeyword = keywordStr.trim();
  await queryRun('UPDATE keywords SET keyword = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?', [cleanKeyword, id]);
  return queryGet('SELECT * FROM keywords WHERE id = ?', [id]);
}

async function deleteKeyword(id) {
  await queryRun('DELETE FROM keywords WHERE id = ?', [id]);
  return { success: true };
}

module.exports = {
  getAllKeywords,
  addKeyword,
  updateKeyword,
  deleteKeyword
};
