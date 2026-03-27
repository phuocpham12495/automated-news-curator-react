const keywordService = require('../services/keywordService');

async function getAll(req, res) {
  try {
    const list = await keywordService.getAllKeywords();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function addKeyword(req, res) {
  try {
    const keyword = await keywordService.addKeyword(req.body.keyword);
    res.status(201).json(keyword);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function updateKeyword(req, res) {
  try {
    const id = req.params.id;
    const keyword = await keywordService.updateKeyword(id, req.body.keyword);
    res.json(keyword);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteKeyword(req, res) {
  try {
    const id = req.params.id;
    await keywordService.deleteKeyword(id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  getAll,
  addKeyword,
  updateKeyword,
  deleteKeyword
};
