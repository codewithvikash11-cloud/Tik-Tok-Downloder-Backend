const path = require('path');
const {
  fetchMetadata,
  downloadVideoFile,
  downloadAudioFile,
} = require('../services/ytDlpService');
const validateTikTokUrl = require('../utils/validateTikTokUrl');
const { scheduleTempFileDeletion } = require('../utils/deleteTempFiles');

const tempPath = path.join(__dirname, '..', 'temp');

const getInfo = async (req, res, next) => {
  try {
    const { url } = req.body;

    if (!url || !validateTikTokUrl(url)) {
      res.status(400);
      throw new Error('A valid TikTok URL is required.');
    }

    const metadata = await fetchMetadata(url);

    res.json({
      success: true,
      data: {
        title: metadata.title || metadata.display_id || 'Unknown title',
        thumbnail: metadata.thumbnail || null,
        duration: metadata.duration || 0,
        author: metadata.uploader || metadata.creator || 'Unknown author',
        view_count: metadata.view_count || 0,
        download_url: '/api/download',
      },
    });
  } catch (error) {
    next(error);
  }
};

const downloadVideo = async (req, res, next) => {
  try {
    const { url } = req.body;

    if (!url || !validateTikTokUrl(url)) {
      res.status(400);
      throw new Error('A valid TikTok URL is required.');
    }

    const metadata = await fetchMetadata(url);
    const filePath = await downloadVideoFile(url, tempPath);
    scheduleTempFileDeletion(filePath, 5 * 60 * 1000);

    const downloadUrl = `${req.protocol}://${req.get('host')}/temp/${path.basename(filePath)}`;

    res.json({
      success: true,
      data: {
        title: metadata.title || metadata.display_id || 'TikTok Video',
        thumbnail: metadata.thumbnail || null,
        duration: metadata.duration || 0,
        author: metadata.uploader || metadata.creator || 'Unknown author',
        view_count: metadata.view_count || 0,
        download_url: downloadUrl,
      },
    });
  } catch (error) {
    next(error);
  }
};

const downloadAudio = async (req, res, next) => {
  try {
    const { url } = req.body;

    if (!url || !validateTikTokUrl(url)) {
      res.status(400);
      throw new Error('A valid TikTok URL is required.');
    }

    const metadata = await fetchMetadata(url);
    const filePath = await downloadAudioFile(url, tempPath);
    scheduleTempFileDeletion(filePath, 5 * 60 * 1000);

    const audioUrl = `${req.protocol}://${req.get('host')}/temp/${path.basename(filePath)}`;

    res.json({
      success: true,
      data: {
        title: metadata.title || metadata.display_id || 'TikTok Audio',
        audio_url: audioUrl,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getInfo,
  downloadVideo,
  downloadAudio,
};

