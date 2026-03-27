const schedulerService = require('../services/schedulerService');
const scraperService = require('../services/scraperService');

async function triggerScan(req, res) {
  try {
    if (!req.body.sources || req.body.sources.length === 0 || !req.body.keywords || req.body.keywords.length === 0) {
      return res.status(400).json({ error: 'Phải chọn ít nhất 1 nguồn báo và 1 từ khóa để quét' });
    }
    // Để request trả về ngay lập tức, ta không await
    // Mở rộng tương lai: dùng WebSocket hoặc Job Queue
    scraperService.runScraper(req.body.sources, req.body.keywords)
      .then(result => console.log('Báo cáo trigger scan:', result))
      .catch(err => console.error('Lỗi trigger scan:', err));

    res.json({ success: true, message: 'Scan initiated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getSchedule(req, res) {
  try {
    const cfg = await schedulerService.getSchedule();
    res.json(cfg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateSchedule(req, res) {
  try {
    if (!req.body.sources || req.body.sources.length === 0 || !req.body.keywords || req.body.keywords.length === 0) {
      return res.status(400).json({ error: 'Phải chọn ít nhất 1 nguồn báo và 1 từ khóa để lưu lịch trình' });
    }
    // Body: { type: "daily", time: "10:00", cron: "0 10 * * *" }
    const configStr = JSON.stringify(req.body);
    await schedulerService.updateSchedule(configStr);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getScanStatus(req, res) {
  try {
    const status = scraperService.getScanStatus();
    res.json(status);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

const { queryGet } = require('../database');

async function getLastResult(req, res) {
  try {
    const row = await queryGet("SELECT value FROM config WHERE key = 'last_scan_result'");
    if (row) {
      res.json(JSON.parse(row.value));
    } else {
      res.json(null);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  triggerScan,
  getSchedule,
  updateSchedule,
  getScanStatus,
  getLastResult
};
