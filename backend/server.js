require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

// Cấu hình Middleware
app.use(cors());
app.use(express.json());

// Load routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

const apiRoutes = require('./routes');
app.use('/api', apiRoutes);

const { startScheduler } = require('./services/schedulerService');
startScheduler();

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
