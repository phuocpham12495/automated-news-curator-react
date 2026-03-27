const { queryAll, queryGet, queryRun } = require('../database');

async function getArticlesPaginated(page = 1, limit = 20) {
  const offset = (page - 1) * limit;
  
  // Đếm tổng số article
  const countRow = await queryGet('SELECT COUNT(*) as total FROM articles');
  const total = countRow ? countRow.total : 0;
  
  const articles = await queryAll(`
    SELECT a.*, s.name as sourceName 
    FROM articles a 
    LEFT JOIN sources s ON a.source_id = s.id 
    ORDER BY a.scrapedAt DESC, a.id DESC 
    LIMIT ? OFFSET ?
  `, [limit, offset]);
  
  return {
    data: articles,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
}

async function getDailySummary() {
  // SQLite DATE function
  const articles = await queryAll(`
    SELECT a.*, s.name as sourceName, date(a.scrapedAt) as dayGroup
    FROM articles a
    LEFT JOIN sources s ON a.source_id = s.id
    ORDER BY a.scrapedAt DESC
  `);
  
  const summary = {};
  for (const article of articles) {
    const day = article.dayGroup || 'Unknown Date';
    if (!summary[day]) summary[day] = [];
    summary[day].push(article);
  }
  
  // Trả về một object theo format { "YYYY-MM-DD": [ ...articles ] }
  return summary;
}

// Nội bộ phục vụ Scraper
async function addArticle(title, url, source_id, snippet, matchedKeyword) {
  return queryRun(`
    INSERT OR IGNORE INTO articles (title, url, source_id, snippet, scrapedAt, matchedKeyword)
    VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, ?)
  `, [title, url, source_id, snippet, matchedKeyword]);
}

async function deleteArticle(id) {
  await queryRun('DELETE FROM articles WHERE id = ?', [id]);
  return { success: true };
}

module.exports = {
  getArticlesPaginated,
  getDailySummary,
  addArticle,
  deleteArticle
};
