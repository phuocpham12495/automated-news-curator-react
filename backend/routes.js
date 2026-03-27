const express = require('express');
const router = express.Router();

const keywordController = require('./controllers/keywordController');
const sourceController = require('./controllers/sourceController');
const articleController = require('./controllers/articleController');
const scanController = require('./controllers/scanController');

// Keywords
router.get('/keywords', keywordController.getAll);
router.post('/keywords', keywordController.addKeyword);
router.put('/keywords/:id', keywordController.updateKeyword);
router.delete('/keywords/:id', keywordController.deleteKeyword);

// Sources
router.get('/sources', sourceController.getAll);
router.post('/sources', sourceController.addSource);
router.put('/sources/:id', sourceController.updateSource);
router.delete('/sources/:id', sourceController.deleteSource);

// Articles
router.get('/articles', articleController.getPaginated);
router.get('/articles/summary/daily', articleController.getDailySummary);
router.delete('/articles/:id', articleController.deleteArticle);

// Scan & Scheduling
router.post('/scan/trigger', scanController.triggerScan);
router.get('/scan/status', scanController.getScanStatus);
router.get('/scan/last-result', scanController.getLastResult);
router.get('/scan/schedule', scanController.getSchedule);
router.put('/scan/schedule', scanController.updateSchedule);

module.exports = router;
