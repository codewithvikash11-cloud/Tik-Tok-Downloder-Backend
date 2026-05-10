const path = require('path');
const crypto = require('crypto');
const fs = require('fs/promises');
const ytdlp = require('yt-dlp-exec');

const defaultOptions = {
  noWarnings: true,
  noCheckCertificate: true,
  preferFreeFormats: true,
  geoBypass: true,
  noCallHome: true,
  quiet: true,
};

const metadataOptions = {
  ...defaultOptions,
  dumpSingleJson: true,
  skipDownload: true,
};

const fetchMetadata = async (url) => {
  const metadata = await ytdlp(url, metadataOptions);

  if (!metadata) {
    throw new Error('Unable to fetch TikTok metadata.');
  }

  return metadata;
};

const buildTempPath = (outputDir, extension) => {
  const id = crypto.randomUUID?.() || `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
  const cleanId = id.replace(/[^a-zA-Z0-9-_]/g, '');
  return path.join(outputDir, `${cleanId}.${extension}`);
};

const downloadVideoFile = async (url, outputDir) => {
  const filePath = buildTempPath(outputDir, 'mp4');
  const outputTemplate = filePath;

  await fs.mkdir(outputDir, { recursive: true });

  await ytdlp(url, {
    ...defaultOptions,
    output: outputTemplate,
    format: 'bestvideo[ext=mp4]+bestaudio[ext=m4a]/best',
    mergeOutputFormat: 'mp4',
  });

  return filePath;
};

const downloadAudioFile = async (url, outputDir) => {
  const filePath = buildTempPath(outputDir, 'mp3');
  const outputTemplate = filePath;

  await fs.mkdir(outputDir, { recursive: true });

  await ytdlp(url, {
    ...defaultOptions,
    output: outputTemplate,
    extractAudio: true,
    audioFormat: 'mp3',
    audioQuality: '0',
  });

  return filePath;
};

module.exports = {
  fetchMetadata,
  downloadVideoFile,
  downloadAudioFile,
};
