# TokDrop Backend

A minimal Node.js backend for a TikTok downloader service. TokDrop supports metadata retrieval, HD video downloads without watermark, MP3 extraction, thumbnail fetching, temporary file cleanup, and secure API handling.

## Features

- `POST /api/info` — fetch TikTok metadata
- `POST /api/download` — download HD video with no watermark
- `POST /api/audio` — extract MP3 audio from TikTok video
- Auto cleanup for temporary files
- Production-ready security with Helmet, CORS, compression, rate limiting, and central error handling

## Quick Setup

1. Clone or copy the repository.
2. Install dependencies:

```bash
cd backend
npm install
```

3. Create a `.env` file from `.env.example` and set values:

```env
PORT=5000
CLIENT_URL=http://localhost:3000
```

4. Install system dependencies:

- `ffmpeg`
- `yt-dlp`

### ffmpeg

Follow platform-specific install instructions:

- macOS: `brew install ffmpeg`
- Windows: download from https://ffmpeg.org/download.html and add to PATH
- Linux: `sudo apt install ffmpeg`

### yt-dlp

`yt-dlp-exec` bundles the yt-dlp binary, but installing a system version is recommended for compatibility.

- macOS: `brew install yt-dlp`
- Windows: `scoop install yt-dlp` or download from https://github.com/yt-dlp/yt-dlp/releases
- Linux: `sudo curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp && sudo chmod a+rx /usr/local/bin/yt-dlp`

## Run

```bash
npm start
```

## API Usage

### POST /api/info

Request:
```json
{
  "url": "https://www.tiktok.com/@example/video/1234567890"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "title": "...",
    "thumbnail": "...",
    "duration": 12,
    "author": "...",
    "view_count": 12345,
    "download_url": "/api/download"
  }
}
```

### POST /api/download

Request:
```json
{
  "url": "https://www.tiktok.com/@example/video/1234567890"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "title": "...",
    "thumbnail": "...",
    "duration": 12,
    "author": "...",
    "view_count": 12345,
    "download_url": "http://localhost:5000/temp/<file>.mp4"
  }
}
```

### POST /api/audio

Request:
```json
{
  "url": "https://www.tiktok.com/@example/video/1234567890"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "title": "...",
    "audio_url": "http://localhost:5000/temp/<file>.mp3"
  }
}
```

## Deployment Notes

- Use `CLIENT_URL` to restrict CORS to your frontend origin.
- Set `NODE_ENV=production` for secure error handling.
- Use a process manager like `pm2`, Docker, or a cloud host to keep the app running.

## Temp File Cleanup

Temporary files are stored in `src/temp` and cleaned automatically after 5 minutes.
