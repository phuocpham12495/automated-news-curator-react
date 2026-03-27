const cron = require('node-cron');
const { queryGet, queryRun } = require('../database');
const { runScraper } = require('./scraperService');

let currentTask = null;

async function startScheduler() {
  await reloadSchedule();
}

async function reloadSchedule() {
  if (currentTask) {
    currentTask.stop();
  }

  try {
    const configRow = await queryGet("SELECT value FROM config WHERE key = 'scan_schedule'");
    if (configRow) {
      const scheduleConfig = JSON.parse(configRow.value);
      const cronExpr = scheduleConfig.cron || "0 8 * * *"; // Default 8:00 AM

      if (cron.validate(cronExpr)) {
        currentTask = cron.schedule(cronExpr, async () => {
          console.log(`[Scheduler] Kích hoạt cào tin tức tự động theo lịch (${cronExpr})...`);
          
          if (!scheduleConfig.sources || scheduleConfig.sources.length === 0 || !scheduleConfig.keywords || scheduleConfig.keywords.length === 0) {
            console.log('[Scheduler] Bỏ qua cào tin tức tự động vì chưa cấu hình đủ nguồn và từ khóa.');
            return;
          }
          
          await runScraper(scheduleConfig.sources, scheduleConfig.keywords, true);
        });
        console.log(`[Scheduler] Đã thiết lập lịch quét tự động: ${cronExpr}`);
      } else {
        console.error('[Scheduler] Cron expression không hợp lệ:', cronExpr);
      }
    }
  } catch (err) {
    console.error('[Scheduler] Lỗi tải lịch trình lên:', err);
  }
}

async function getSchedule() {
  const configRow = await queryGet("SELECT value FROM config WHERE key = 'scan_schedule'");
  if (configRow) {
    return JSON.parse(configRow.value);
  }
  return { type: 'daily', time: '08:00', cron: '0 8 * * *' };
}

async function updateSchedule(newConfigStr) {
  // Config là JSON string: e.g. '{"type": "daily", "time": "09:00", "cron": "0 9 * * *"}'
  await queryRun("UPDATE config SET value = ? WHERE key = 'scan_schedule'", [newConfigStr]);
  await reloadSchedule(); // Áp dụng ngay
}

module.exports = {
  startScheduler,
  getSchedule,
  updateSchedule
};
