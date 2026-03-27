const axios = require('axios');
const cheerio = require('cheerio');
const sourceService = require('./sourceService');
const keywordService = require('./keywordService');
const articleService = require('./articleService');
const { queryRun } = require('../database');

let isScanning = false;

function getScanStatus() {
  return { isScanning };
}

async function runScraper(selectedSourceIds = [], selectedKeywordStrs = [], isAuto = false) {
  if (isScanning) {
    console.log('Scraper đang chạy, bỏ qua request gọi mới.');
    return { success: false, message: 'Already scanning' };
  }
  isScanning = true;
  console.log('--- Bắt đầu tiến trình Scraper ---');
  let newArticlesFound = 0;
  let blockedSources = []; // Initialize blockedSources array
  try {
    let sources = await sourceService.getAllSources();
    let keywordsInfo = await keywordService.getAllKeywords();
    
    // Áp dụng bộ lọc bắt buộc: Phải chọn ít nhất 1 nguồn và 1 từ khóa
    if (!selectedSourceIds || selectedSourceIds.length === 0) {
      isScanning = false;
      return { success: false, message: 'Phải chọn ít nhất 1 nguồn báo để cào dữ liệu.' };
    }
    if (!selectedKeywordStrs || selectedKeywordStrs.length === 0) {
      isScanning = false;
      return { success: false, message: 'Phải chọn ít nhất 1 từ khóa để cào dữ liệu.' };
    }
    
    sources = sources.filter(s => selectedSourceIds.includes(s.id));
    keywordsInfo = keywordsInfo.filter(k => selectedKeywordStrs.includes(k.keyword));
    
    if (sources.length === 0 || keywordsInfo.length === 0) {
      console.log('Bỏ qua quét: Không có nguồn hoặc từ khóa được cấu hình.');
      return { success: true, newArticlesCount: 0, message: 'No sources or keywords' };
    }

    const keywordList = keywordsInfo.map(k => k.keyword.toLowerCase());

    for (const source of sources) {
      try {
        console.log(`Đang cào dữ liệu từ: ${source.url}`);
        const response = await axios.get(source.url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
          },
          timeout: 10000
        });

        const $ = cheerio.load(response.data);
        const articlePromises = [];

        // Quét tất cả thẻ 'a'
        $('a').each((i, el) => {
          const title = $(el).text().trim().replace(/\\s+/g, ' ');
          let href = $(el).attr('href');

          if (title && href && title.length > 10) { // Loại bỏ các title quá ngắn
            // Chuyển đổi link tương đối
            if (href.startsWith('/')) {
              try {
                const urlObj = new URL(source.url);
                href = urlObj.origin + href;
              } catch (e) {}
            }

            if (href.startsWith('http')) {
              const lowerTitle = title.toLowerCase();
              const matchedKeyword = keywordList.find(kw => lowerTitle.includes(kw));

              if (matchedKeyword) {
                // Thêm snippet (thử lấy p tag kế cận nếu có, nếu không để trống)
                let snippet = $(el).parent().find('p').first().text().trim().substring(0, 200);
                
                // Clean HTML tags inside title if Cheerio extracted script/style text incorrectly
                let cleanTitle = title.replace(/<[^>]+>/g, '').substring(0, 250);

                const p = articleService.addArticle(cleanTitle, href, source.id, snippet, matchedKeyword)
                  .then(res => {
                    if (res && res.changes > 0) newArticlesFound++;
                  })
                  .catch(err => {
                    // Bỏ qua lỗi duplicate UNIQUE constraint của SQLite
                  });
                articlePromises.push(p);
              }
            }
          }
        });

        // Đợi tất cả Promise insert của source hiện tại hoàn tất
        await Promise.all(articlePromises);
        
        // Cập nhật timestamp lastScanned
        await sourceService.updateSourceLastScanned(source.id);
        console.log(`Hoàn thành cào thẻ từ ${source.url}`);

      } catch (sourceErr) {
        console.error(`Lỗi khi cào ${source.url}:`, sourceErr.message);
        blockedSources.push(source.name); // Add source name to blockedSources
      }
    }
    
    console.log(`--- Kết thúc Scraper! Thêm mới: ${newArticlesFound} ---`);
    isScanning = false;
    
    const logData = { 
      time: new Date().toISOString(), 
      type: isAuto ? 'auto' : 'manual', 
      newArticles: newArticlesFound,
      blockedSources: blockedSources,
      scannedSources: sources.map(s => s.name),
      scannedKeywords: keywordsInfo.map(k => k.keyword)
    };
    await queryRun(`INSERT OR REPLACE INTO config (key, value) VALUES ('last_scan_result', ?)`, [JSON.stringify(logData)]);

    return { success: true, newArticlesCount: newArticlesFound };

  } catch (err) {
    console.error('Lỗi nghiêm trọng trong Scraper:', err);
    isScanning = false;
    
    const errorLogData = { time: new Date().toISOString(), type: isAuto ? 'auto' : 'manual', error: err.message };
    try {
      await queryRun(`INSERT OR REPLACE INTO config (key, value) VALUES ('last_scan_result', ?)`, [JSON.stringify(errorLogData)]);
    } catch(e) {}
    
    return { success: false, error: err.message };
  }
}

module.exports = {
  runScraper,
  getScanStatus
};
