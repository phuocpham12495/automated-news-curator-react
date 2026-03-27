const articleService = require('../services/articleService');

async function getPaginated(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const result = await articleService.getArticlesPaginated(page, limit);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getDailySummary(req, res) {
  try {
    const result = await articleService.getDailySummary();
    res.json({ summary: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteArticle(req, res) {
  try {
    const id = req.params.id;
    await articleService.deleteArticle(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getPaginated,
  getDailySummary,
  deleteArticle
};
