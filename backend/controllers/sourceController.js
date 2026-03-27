const sourceService = require('../services/sourceService');

async function getAll(req, res) {
  try {
    const list = await sourceService.getAllSources();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function addSource(req, res) {
  try {
    const source = await sourceService.addSource(req.body.name, req.body.url);
    res.status(201).json(source);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function updateSource(req, res) {
  try {
    const id = req.params.id;
    const source = await sourceService.updateSource(id, req.body.name, req.body.url);
    res.json(source);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteSource(req, res) {
  try {
    const id = req.params.id;
    await sourceService.deleteSource(id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  getAll,
  addSource,
  updateSource,
  deleteSource
};
