const express = require('express');
const router = express.Router();
const rateLimiter = require('../middlewares/rateLimiter');
const {
  getInfo,
  downloadVideo,
  downloadAudio,
} = require('../controllers/downloadController');

router.use(rateLimiter);
router.post('/info', getInfo);
router.post('/download', downloadVideo);
router.post('/audio', downloadAudio);

module.exports = router;
